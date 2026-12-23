"use strict";
/* Progress store. Saves on this device first, then syncs through Firestore's
   REST API under progress/<code>, field sraj_ntpc_v1. The code is the only key,
   so it is long (50 random bits). Two devices never overwrite each other:
   every push reads the cloud copy, merges, then writes. */
var Store = (function () {
  var KEY = "sraj_ntpc_v1", CODE = "sraj_code_v1", FIELD = "sraj_ntpc_v1", ALPHA = "ABCDEFGHJKMNPQRSTVWXYZ0123456789".slice(0, 32);
  var cfg = window.SYNC_CONFIG, timer = 0, busy = false, again = false, listeners = [], status = { ok: null, at: 0 };
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function empty() { return { v: 1, attempts: {}, miss: {} }; }
  function parse(s) { try { var o = JSON.parse(s); return o && o.attempts ? { v: 1, attempts: o.attempts, miss: o.miss || {} } : empty(); } catch (e) { return empty(); } }
  function newCode() { var b = new Uint8Array(10), s = ""; crypto.getRandomValues(b); b.forEach(function (x) { s += ALPHA[x % ALPHA.length]; }); return "RAIL-" + s.slice(0, 5) + "-" + s.slice(5); }
  function clean(c) { c = String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^RAIL/, ""); return /^[A-Z0-9]{10}$/.test(c) ? "RAIL-" + c.slice(0, 5) + "-" + c.slice(5) : null; }
  var state = parse(get(KEY)), code = clean(get(CODE)); if (!code) { code = newCode(); set(CODE, code); }
  function stamp(m) { return Math.max(m.at || 0, m.ok || 0); }
  function merge(a, b) { var o = empty(), k; [a, b].forEach(function (s) { for (k in s.attempts) o.attempts[k] = s.attempts[k]; for (k in s.miss) if (!o.miss[k] || stamp(s.miss[k]) > stamp(o.miss[k])) o.miss[k] = s.miss[k]; }); return o; }
  function url(c) { return "https://firestore.googleapis.com/v1/projects/" + cfg.projectId + "/databases/(default)/documents/progress/" + c + "?key=" + cfg.apiKey; }
  function pull(c) { return fetch(url(c), { cache: "no-store" }).then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error("HTTP " + r.status); return r.json().then(function (d) { var f = d.fields && d.fields[FIELD]; return f ? parse(f.stringValue) : null; }); }); }
  function push(c, s) { var b = { fields: {} }; b.fields[FIELD] = { stringValue: JSON.stringify(s) }; return fetch(url(c) + "&updateMask.fieldPaths=" + FIELD, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); }); }
  function tell() { listeners.forEach(function (f) { f(); }); }
  function has(s) { return Object.keys(s.attempts).length > 0; }
  function sync() {
    if (!cfg) return Promise.resolve(); if (busy) { again = true; return Promise.resolve(); } busy = true; var c = code;
    return pull(c).then(function (r) { if (c !== code) return; if (r) { state = merge(r, state); set(KEY, JSON.stringify(state)); } var now = JSON.stringify(state); if (has(state) && (!r || JSON.stringify(merge(r, r)) !== JSON.stringify(merge(r, state)))) return push(c, JSON.parse(now)); })
      .then(function () { status = { ok: true, at: Date.now() }; }, function () { status = { ok: false, at: Date.now() }; })
      .then(function () { busy = false; tell(); if (again) { again = false; return sync(); } });
  }
  function save() { var ok = set(KEY, JSON.stringify(state)); status.local = ok; clearTimeout(timer); timer = setTimeout(sync, 800); return ok; }
  window.addEventListener("online", sync); document.addEventListener("visibilitychange", function () { if (!document.hidden) sync(); });
  return {
    get state() { return state; }, get code() { return code; }, get status() { return status; }, save: save, sync: sync, pull: pull, clean: clean, on: function (f) { listeners.push(f); },
    use: function (c) { c = clean(c); if (!c) return Promise.reject(new Error("format")); return pull(c).then(function (r) { if (!r) throw new Error("none"); code = c; set(CODE, c); state = merge(r, state); set(KEY, JSON.stringify(state)); return sync(); }); },
    live: function (v) { if (v === undefined) { try { return JSON.parse(get(KEY + "_live")); } catch (e) { return null; } } if (v === null) { try { localStorage.removeItem(KEY + "_live"); } catch (e) {} } else set(KEY + "_live", JSON.stringify(v)); }
  };
})();
