"use strict";
{
const P = PACKS.ntpc, T = Bank.topics, $ = id => document.getElementById(id), app = $("app"), top_ = $("top"), nav = $("nav"), dlg = $("dlg");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = "ABCD", num = x => (Math.round(x * 100) / 100).toString().replace("-", "\u2212");
const clock = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const day = d => { d = d ? new Date(d) : new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const nice = d => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const daysLeft = () => Math.round((new Date(P.date + "T00:00") - new Date(day() + "T00:00")) / 864e5);
const seed = () => Math.floor(Math.random() * 1e6) + 100;
let run = null, tick = 0, follow = null, err = "";

/* ---------- what the answers say ---------- */
/* rough number of questions a topic gets in the real paper, used only to rank topics */
const WEIGHT = { hist: 5, polity: 5, geo: 5, sci: 6, eco: 3, cult: 5, comp: 2, env: 2, cur: 7 };
const attempts = st => Object.values(st.attempts).sort((a, b) => a.t - b.t);
function stats(st) {
  const o = {}; Object.keys(T).forEach(k => o[k] = { k, n: 0, right: 0, wrong: 0, skip: 0, secs: 0, all: 0 });
  const seen = {}; attempts(st).reverse().forEach(a => a.per.slice().reverse().forEach(p => { const s = o[p[0]]; if (!s) return; s.all++; seen[p[3]] = 1; if (s.n >= 15) return; s.n++; if (p[1] === 1) s.right++; else if (p[1] === -1) s.wrong++; else s.skip++; s.secs += p[2]; }));
  Object.values(o).forEach(s => {
    s.acc = s.n ? s.right / s.n : 0; s.avg = s.n ? s.secs / s.n : 0;
    s.level = !s.n ? "new" : s.n < 4 ? (s.right === s.n ? "earlyok" : "early") : s.acc < .6 ? "weak" : s.avg > T[s.k].sec * 1.5 ? "slow" : s.acc < .8 ? "mid" : "strong";
    const w = T[s.k].s === "ga" ? WEIGHT[s.k] || 3 : T[s.k].s === "ma" ? 2.3 : 1.6;
    s.gain = s.n ? w * (1 - (s.right + 1) / (s.n + 2)) * (s.level === "strong" ? .3 : s.level === "slow" ? 1.2 : 1) + (s.level === "weak" || s.level === "early" ? .8 : 0) : 0;
  });
  o._seen = seen; return o;
}
const LEVEL = { new: ["Not tried", ""], early: ["Early sign of trouble", "t-no"], earlyok: ["Good start", "t-ok"], weak: ["Needs work", "t-no"], slow: ["Right but slow", "t-no"], mid: ["Getting there", ""], strong: ["Strong", "t-ok"] };
const areas = s => Object.values(s).filter(x => x.k && x.n && !["strong", "earlyok"].includes(x.level)).sort((a, b) => b.gain - a.gain);
const why = s => `${s.right} of ${s.n} right${s.skip ? ` (${s.skip} skipped)` : ""}, ${Math.round(s.avg)} s each (aim for ${T[s.k].sec} s)`;
const openMiss = st => Object.entries(st.miss).filter(e => !e[1].ok && e[1].q);
function streak(st) { const d = new Set(attempts(st).map(a => day(a.t))); let n = 0, t = new Date(); if (!d.has(day(t))) t.setDate(t.getDate() - 1); while (d.has(day(t))) { n++; t.setDate(t.getDate() - 1); } return n; }
const hasDiag = st => attempts(st).some(a => a.kind === "diag");

/* ---------- screens ---------- */
function chrome(tab, board) { top_.innerHTML = board || ""; nav.innerHTML = [["home", "Today"], ["areas", "Opportunity areas"], ["drills", "Drills"], ["more", "Sync"]].map(n => `<button data-go="${n[0]}"${tab === n[0] ? ' aria-current="page"' : ""}>${n[1]}</button>`).join(""); }
const topicRow = s => { const lv = LEVEL[s.level], pc = Math.round(s.acc * 100); return `<li><button data-topic="${s.k}"><span>${esc(T[s.k].n)}</span><small>${s.n ? `<span class="tag ${lv[1]}">${lv[0]}</span> ${why(s)}` : "Not tried yet"}</small><span class="v">${s.n ? pc + "%" : ""}</span>${s.n ? `<span class="meter"><i class="${pc < 60 ? "lo" : pc < 80 ? "mid" : ""}" style="width:${Math.max(pc, 3)}%"></i></span>` : ""}</button></li>`; };

function home() {
  const st = Store.state, s = stats(st), n = daysLeft(), diag = hasDiag(st), ar = areas(s), ms = openMiss(st).length, live = Store.live();
  let task, btn;
  if (live) { task = `${live.title} is still open.`; btn = `<button class="go full" data-do="resume">Carry on</button>`; }
  else if (!diag) { task = "Start with the diagnostic: 30 questions in 27 minutes. It shows where the marks are leaking, and your drills follow from it."; btn = `<button class="go full" data-do="diag">Start the diagnostic</button>`; }
  else if (day() >= "2026-12-27" && n > 0 && !did("mock1")) { task = "Today is for the first full mock: 100 questions in 90 minutes."; btn = `<button class="go full" data-do="mock1">Start mock 1</button>`; }
  else if (day() >= "2026-12-28" && n > 0 && !did("mock2")) { task = "Take the second mock in the morning, then keep the rest of the day light."; btn = `<button class="go full" data-do="mock2">Start mock 2</button>`; }
  else if (ar.length) { task = `Work on ${T[ar[0].k].n.toLowerCase()} next. ${why(ar[0])}.`; btn = `<button class="go full" data-topic="${ar[0].k}">Open ${esc(T[ar[0].k].n.toLowerCase())}</button>`; }
  else { task = "No weak area is showing yet. Do a mixed drill to test more topics."; btn = `<button class="go full" data-do="mix">Start a mixed drill</button>`; }
  chrome("home");
  const today = attempts(st).filter(a => day(a.t) === day()), done = today.reduce((x, a) => x + a.per.length, 0), sk = streak(st);
  const drillsOn = d => attempts(st).filter(a => day(a.t) === d && a.kind === "drill").length;
  const plan = [["2026-12-24", "Take the diagnostic", diag], ["2026-12-25", "Four drills on your top opportunity areas. Download the admit card", drillsOn("2026-12-25") >= 4], ["2026-12-26", "Four more drills, then retry your mistakes", drillsOn("2026-12-26") >= 4], ["2026-12-27", "Full 90-minute mock, then review every mistake", attempts(st).some(a => a.kind === "mock1")], ["2026-12-28", "Second mock in the morning, light revision, early night", attempts(st).some(a => a.kind === "mock2")], ["2026-12-29", "Exam day. Carry the admit card and original Aadhaar", false]];
  app.innerHTML = `<div class="board"><div><div class="frame"><div class="flex"><span class="n">${n > 0 ? n : n === 0 ? "0" : "\u2013"}</span><h1>${n > 1 ? "days to your exam" : n === 1 ? "day to your exam" : n === 0 ? "Exam today" : "Exam date passed"}</h1></div><p>RRB NTPC CBT 1, 29 December 2026</p></div><p style="margin-top:14px">${esc(task)}</p>${btn}</div></div>
  <div class="wrap"><div class="stats"><div><b>${done}</b><span>questions today</span></div><div><b>${sk}</b><span>day streak</span></div><div><b>${ms}</b><span>mistakes to fix</span></div></div>
  ${diag ? `<div class="row" style="margin-top:14px">${ar.length ? `<button class="yel" data-do="weak">Mixed drill on weak areas</button>` : ""}${ms ? `<button class="alt" data-do="miss">Retry mistakes</button>` : ""}</div>` : ""}
  <h2>Plan to exam day</h2><ul class="list">${plan.map(p => `<li style="padding:12px 0;display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:8px"><b>${nice(p[0] + "T00:00")}</b><span>${p[1]}</span><span class="t-ok tag">${p[2] ? "Done" : ""}</span></li>`).join("")}</ul>
  <h2>Guessing and negative marks</h2><p>Each wrong answer costs a third of a mark. A blind guess gains nothing on average. If you can rule out even one option, guessing pays.</p></div>`;
}

function report(st, own) {
  const s = stats(st), at = attempts(st), ar = areas(s); if (!at.length) return `<p>No answers yet. ${own ? "Take the diagnostic and this page fills in." : "This fills in after the first test."}</p>${own ? `<button class="go" data-do="diag" style="margin-top:14px">Start the diagnostic</button>` : ""}`;
  const few = Object.values(s).filter(x => x.k && x.n).every(x => x.n < 4);
  const sec = Object.keys(P.sections).map(k => { const r = Object.values(s).filter(x => x.k && T[x.k].s === k && x.n), n = r.reduce((a, x) => a + x.n, 0), ok = r.reduce((a, x) => a + x.right, 0), pc = n ? Math.round(ok / n * 100) : 0; return `<li style="padding:12px 0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px"><span>${P.sections[k]}</span><b>${n ? `${ok} of ${n}` : "Not tried"}</b><span class="meter"><i class="${pc < 60 ? "lo" : pc < 80 ? "mid" : ""}" style="width:${pc}%"></i></span></li>`; }).join("");
  const total = at.reduce((a, x) => a + x.per.length, 0), last = at[at.length - 1], tests = at.filter(a => a.kind !== "drill");
  return `${own ? "" : `<div class="stats" style="margin-bottom:8px"><div><b>${total}</b><span>questions done</span></div><div><b>${streak(st)}</b><span>day streak</span></div><div><b>${openMiss(st).length}</b><span>mistakes open</span></div></div><p class="dim">Last practised ${nice(last.t)}, ${new Date(last.t).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</p>`}
  <h2>Work on these first</h2>${few ? `<p class="dim">Only a few answers per topic so far, so treat this as a first hint. Drills will sharpen it.</p>` : ""}
  ${ar.length ? `<ul class="list">${ar.slice(0, 6).map(topicRow).join("")}</ul>` : `<p>Nothing weak is showing. Try topics that have not been tested.</p>`}
  <h2>By section</h2><ul class="list">${sec}</ul>
  ${tests.length ? `<h2>Tests</h2><ul class="list">${tests.slice().reverse().map(a => `<li><button data-attempt="${a.id}"><span>${esc(a.title)}</span><small>${nice(a.t)}, ${a.right} right, ${a.wrong} wrong, ${a.skip} skipped</small><span class="v">${num(a.marks)} / ${a.per.length}</span></button></li>`).join("")}</ul>` : ""}
  <h2>Every topic</h2>${Object.keys(P.sections).map(k => `<details><summary>${P.sections[k]}</summary><ul class="list">${Object.values(s).filter(x => x.k && T[x.k].s === k).sort((a, b) => (b.n ? 1 : 0) - (a.n ? 1 : 0) || a.acc - b.acc).map(topicRow).join("")}</ul></details>`).join("")}`;
}
function areasView() { chrome("areas"); app.innerHTML = `<div class="wrap"><h1>Opportunity areas</h1>${report(Store.state, true)}</div>`; }
function drills() {
  chrome("drills"); const st = Store.state, s = stats(st), ms = openMiss(st).length;
  app.innerHTML = `<div class="wrap"><h1>Drills</h1><p class="dim">Ten questions. You see the worked solution after each answer.</p><div class="row" style="margin-top:14px"><button class="yel" data-do="mix">Mixed drill</button>${ms ? `<button class="alt" data-do="miss">Retry ${ms} mistake${ms > 1 ? "s" : ""}</button>` : ""}<button class="alt" data-do="diag">${hasDiag(st) ? "New diagnostic" : "Diagnostic"}</button></div>
  <h2>Full mocks</h2><p class="dim">100 questions in 90 minutes, set out like the real paper. Best kept for 27 and 28 December.</p><div class="row" style="margin-top:12px">${["mock1", "mock2"].map((k, i) => `<button class="${did(k) ? "alt" : "yel"}" data-do="${k}">Mock ${i + 1}${did(k) ? " (done, take again)" : ""}</button>`).join("")}</div>
  ${Object.keys(P.sections).map(k => `<h2>${P.sections[k]}</h2><ul class="list">${Object.values(s).filter(x => x.k && T[x.k].s === k).map(topicRow).join("")}</ul>`).join("")}</div>`;
}
function topic(k) {
  chrome("drills"); const s = stats(Store.state)[k], ex = Bank.take(k, 1, seed())[0], ms = openMiss(Store.state).filter(e => e[1].q.t === k).length;
  app.innerHTML = `<div class="wrap"><button data-go="drills" style="padding-left:0">\u2190 All drills</button><h1>${esc(T[k].n)}</h1><p class="dim">${s.n ? `${LEVEL[s.level][0]}. ${why(s)}.` : `Not tried yet. Aim for ${T[k].sec} seconds a question.`}</p>
  <h2>How to do it</h2><p style="white-space:pre-line">${esc(TIPS[k] || "")}</p>
  <h2>One worked example</h2><p class="q">${esc(ex.q)}</p><details><summary>Show the solution</summary><p><b>${esc(ex.o[ex.a])}</b></p><p style="white-space:pre-line">${esc(ex.x)}</p></details>
  <h2>Practise</h2><div class="row"><button class="go" data-drill="${k}" data-n="5">Warm up: 5 questions</button><button class="yel" data-drill="${k}" data-n="10" data-timed="1">Against the clock: 10</button></div>${ms ? `<button class="alt full" style="margin-top:10px" data-missof="${k}">Retry ${ms} mistake${ms > 1 ? "s" : ""} on this topic</button>` : ""}
  <p class="dim" style="margin-top:10px">Warm-up has no limit. Against the clock gives ${clock(T[k].sec * 10)} for ten, the pace the exam needs.</p></div>`; app.scrollTop = 0;
}
const base = () => location.origin + location.pathname;
function more() {
  chrome("more"); const x = Store.status, link = base() + "#follow-" + Store.code;
  app.innerHTML = `<div class="wrap"><h1>Sync and sharing</h1><p>${x.ok ? `Saved and synced at ${new Date(x.at).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}.` : x.ok === false ? "Saved on this phone. Sync did not get through and will retry when you are online." : "Checking sync..."}</p>
  <h2>Let someone follow your progress</h2><p>They see scores and opportunity areas and cannot change anything from that page.</p><p><button class="yel" data-copy="${esc(link)}">Copy follow link</button></p>
  <h2>Practise on another device</h2><p>Enter this code there:</p><p><code>${Store.code}</code></p><p><button class="alt" data-copy="${Store.code}">Copy code</button></p>
  <h2>Bring in progress from another device</h2><label for="code">Code from the other device</label><input type="text" id="code" autocomplete="off" autocapitalize="characters" placeholder="RAIL-XXXXX-XXXXX"><p><button class="go" data-do="usecode">Link this device</button></p><p id="codemsg" class="t-no" role="status"></p>
  <p class="dim" style="margin-top:20px">Anyone with the code or link can open this progress, so share it only with people you trust. It holds scores and no personal details.</p></div>`;
}
function followView(code) {
  nav.innerHTML = ""; top_.innerHTML = ""; const head = `<div class="board"><div><div class="frame"><h1>Practice progress</h1><p>${Math.max(0, daysLeft())} days to the exam on 29 December</p></div></div></div>`;
  app.innerHTML = head + `<div class="wrap"><p>${follow ? "" : err || "Loading..."}</p>${follow ? report(follow, false) + `<p style="margin-top:20px"><button class="alt" data-do="refollow">Refresh</button></p>` : ""}</div>`;
  if (!follow && !err) Store.pull(code).then(r => { if (r) follow = r; else err = "No progress is saved under this link yet. It appears after the first test is finished with internet on."; route(); }, () => { err = "Could not reach the server. Check your internet and reload."; route(); });
}

/* ---------- running a test or drill ---------- */
function begin(o) { run = Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), i: 0, ans: {}, mark: {}, seen: {}, secs: {}, t0: Date.now(), end: o.mins ? Date.now() + o.mins * 6e4 : 0 }, o); run.seen[0] = 1; keep(); play(); }
const keep = () => run && Store.live(run);
function spend() { if (!run || run.shown) return; const n = Date.now(), d = Math.min(300, (n - (run.at || n)) / 1000); run.secs[run.i] = (run.secs[run.i] || 0) + d; run.at = n; }
function play() { nav.innerHTML = ""; run.at = Date.now(); if (location.hash !== "#test") history.pushState(null, "", "#test"); clearInterval(tick); tick = setInterval(beat, 1000); draw(); }
function beat() { if (!run) return clearInterval(tick); const c = $("clk"); if (run.end) { const left = (run.end - Date.now()) / 1000; if (left <= 0) return finish(); if (c) { c.textContent = clock(left); c.className = left < 60 ? "late" : ""; } } else if (c && !run.shown) c.textContent = clock((run.secs[run.i] || 0) + (Date.now() - run.at) / 1000); }
function draw() {
  const q = run.qs[run.i], a = run.ans[run.i], sh = run.shown, test = run.mode === "test", last = run.i === run.qs.length - 1;
  top_.innerHTML = `<div class="bar"><button data-do="${test ? "palette" : "quit"}">${test ? "All questions" : "Stop"}</button><b id="clk" aria-label="Time"></b>${test ? `<button data-do="submit">Submit</button>` : `<span>${run.i + 1} of ${run.qs.length}</span>`}</div>`;
  app.innerHTML = `<div class="test"><div class="wrap"><p class="dim">Question ${run.i + 1} of ${run.qs.length}, ${esc(test ? P.sections[q.s] : T[q.t].n)}${run.mark[run.i] ? ", marked for review" : ""}</p><p class="q">${esc(q.q)}</p>
  ${q.o.map((o, i) => `<button class="opt${sh ? i === q.a ? " ok" : i === a ? " no" : "" : ""}" data-opt="${i}" aria-pressed="${a === i}"${sh ? " disabled" : ""}><i>${L[i]}</i><span>${esc(o)}</span></button>`).join("")}
  ${sh ? `<div class="sol" role="status"><b class="${a === q.a ? "t-ok" : "t-no"}">${a === q.a ? "Right" : a == null ? "Skipped" : "Not this one"}, ${Math.round(run.secs[run.i] || 0)} s</b>\n${esc(q.x)}</div>` : ""}</div>
  <div class="foot">${test ? `<button class="alt" data-do="mark">${run.mark[run.i] ? "Unmark" : "Mark"}</button><button class="alt" data-do="clear"${a == null ? " disabled" : ""}>Clear</button><button class="go" data-do="next">${last ? "Finish" : "Next"}</button>` : sh ? `<button class="go" data-do="next">${last ? "See result" : "Next question"}</button>` : `<button class="alt" data-do="skip">Skip and show answer</button>`}</div></div>`;
  app.scrollTop = 0; beat();
}
function move(i) { spend(); run.i = i; run.seen[i] = 1; run.shown = false; run.at = Date.now(); keep(); draw(); }
function palette() {
  spend(); const g = {}; run.qs.forEach((q, i) => (g[q.s] = g[q.s] || []).push(i)); const n = Object.keys(run.ans).length;
  dlg.innerHTML = `<h2>${n} answered, ${run.qs.length - n} left</h2>${Object.keys(g).map(k => `<h3>${P.sections[k]}</h3><div class="pal">${g[k].map(i => `<button data-jump="${i}" class="${run.mark[i] ? "mk" : run.ans[i] != null ? "done" : run.seen[i] ? "seen" : ""}${i === run.i ? " cur" : ""}">${i + 1}</button>`).join("")}</div>`).join("")}<p class="dim">Green is answered, purple is marked, red outline is seen but not answered.</p><div class="row" style="margin-top:12px"><button class="alt" data-do="close">Back</button><button class="alt" data-do="leave">Leave, clock keeps running</button></div>`; dlg.showModal();
}
function ask(h, p, yes, act) { dlg.innerHTML = `<h2>${h}</h2><p>${p}</p><div class="row" style="margin-top:16px"><button class="alt" data-do="close">Go back</button><button class="go" data-do="${act}">${yes}</button></div>`; dlg.showModal(); }
function finish() {
  clearInterval(tick); if (dlg.open) dlg.close(); spend(); const st = Store.state, now = Date.now(), upto = run.mode === "drill" ? run.qs.filter((q, i) => run.done && run.done[i]).length : run.qs.length;
  const qs = run.qs.slice(0, upto), a = { id: run.id, t: now, kind: run.kind, title: run.title, per: [], right: 0, wrong: 0, skip: 0 };
  qs.forEach((q, i) => { const r = run.ans[i] == null ? 0 : run.ans[i] === q.a ? 1 : -1; a[r === 1 ? "right" : r ? "wrong" : "skip"]++; a.per.push([q.t, r, Math.round(run.secs[i] || 0), q.id]); if (r === 1) { if (st.miss[q.id]) st.miss[q.id] = { at: st.miss[q.id].at, ok: now }; } else st.miss[q.id] = { at: now, pick: run.ans[i] == null ? null : run.ans[i], q: q }; });
  a.marks = Math.round((a.right - a.wrong * P.neg) * 100) / 100; const done = run; run = null; Store.live(null);
  if (!a.per.length) return go("home"); st.attempts[a.id] = a; const saved = Store.save(); result(a, done, saved);
}
function result(a, r, saved) {
  clearInterval(tick); chrome(""); history.replaceState(null, "", "#result"); const by = {}; a.per.forEach(p => { const b = by[p[0]] = by[p[0]] || { k: p[0], n: 0, right: 0, secs: 0 }; b.n++; b.secs += p[2]; if (p[1] === 1) b.right++; });
  const lost = a.wrong * P.neg, tot = a.per.reduce((x, p) => x + p[2], 0), test = a.kind !== "drill", ar = areas(stats(Store.state)), k1 = test ? ar[0] : null, one = Object.keys(by).length === 1 ? Object.keys(by)[0] : null;
  const secs = Object.keys(P.sections).map(s => { const p = a.per.filter(p => T[p[0]].s === s), ok = p.filter(p => p[1] === 1).length; return p.length ? `<li style="padding:12px 0;display:flex;justify-content:space-between"><span>${P.sections[s]}</span><b>${ok} of ${p.length}</b></li>` : ""; }).join("");
  app.innerHTML = `<div class="board"><div><div class="frame"><div class="flex"><span class="n">${test ? num(a.marks) : a.right}</span><h1>${test ? "marks" : "right"} out of ${a.per.length}</h1></div><p>${a.right} right, ${a.wrong} wrong, ${a.skip} skipped, ${clock(tot)} taken</p></div></div></div><div class="wrap">
  ${saved === false ? `<p class="t-no">This browser is blocking storage, so this result cannot be saved on the phone.</p>` : ""}
  <p>${test && a.wrong ? `Wrong answers cost you ${num(lost)} marks.` : ""} ${one ? (a.right / a.per.length >= .8 ? "That is exam standard. Move to the next area." : "Read the solutions below, then run it again.") : k1 ? `Biggest opportunity now: ${esc(T[k1.k].n.toLowerCase())}.` : ""}</p>
  <div class="row" style="margin-top:14px">${one ? `<button class="go" data-topic="${one}">Practise this again</button>` : k1 ? `<button class="go" data-topic="${k1.k}">Work on ${esc(T[k1.k].n.toLowerCase())}</button>` : ""}<button class="alt" data-go="areas">See opportunity areas</button></div>
  ${test ? `<h2>By section</h2><ul class="list">${secs}</ul>` : ""}
  <h2>Every question</h2>${r ? r.qs.slice(0, a.per.length).map((q, i) => { const g = r.ans[i], ok = g === q.a; return `<details><summary><span class="${ok ? "t-ok" : "t-no"}">${ok ? "Right" : g == null ? "Skipped" : "Wrong"}</span> ${i + 1}. ${esc(T[q.t].n)}, ${a.per[i][2]} s</summary><p class="q">${esc(q.q)}</p>${g != null && !ok ? `<p class="t-no">You chose: ${esc(q.o[g])}</p>` : ""}<p class="t-ok">Answer: ${esc(q.o[q.a])}</p><div class="sol">${esc(q.x)}</div></details>`; }).join("") : ""}</div>`; app.scrollTop = 0;
}
function past(id) { const st = follow || Store.state, a = st.attempts[id]; if (!a) return; const by = {}; a.per.forEach(p => { const b = by[p[0]] = by[p[0]] || [0, 0]; b[1]++; if (p[1] === 1) b[0]++; }); dlg.innerHTML = `<h2>${esc(a.title)}, ${nice(a.t)}</h2><p>${num(a.marks)} marks of ${a.per.length}. ${a.right} right, ${a.wrong} wrong, ${a.skip} skipped.</p><ul class="list">${Object.keys(by).filter(k => T[k]).map(k => `<li style="padding:10px 0;display:flex;justify-content:space-between"><span>${esc(T[k].n)}</span><b class="${by[k][0] === by[k][1] ? "t-ok" : "t-no"}">${by[k][0]} of ${by[k][1]}</b></li>`).join("")}</ul><button class="alt full" data-do="close" style="margin-top:14px">Close</button>`; dlg.showModal(); }

/* ---------- starting things ---------- */
const seenIds = () => stats(Store.state)._seen;
function diag() { const again = hasDiag(Store.state), s0 = again ? seed() : 2912, sn = seenIds(), used = {}, qs = []; P.diagnostic.pick.forEach((p, i) => T[p[0]] && Bank.take(p[0], p[1], s0 + i * 37, sn).forEach(q => { if (!used[q.id]) { used[q.id] = 1; qs.push(q); } })); begin({ kind: "diag", mode: "test", title: "Diagnostic", mins: P.diagnostic.mins, qs }); }
const did = k => attempts(Store.state).some(a => a.kind === k);
function mock(k) { begin({ kind: k, mode: "test", title: k === "mock1" ? "Mock 1" : "Mock 2", mins: P.mock.mins, qs: Bank.mock(P.mock, k, seenIds()) }); }
function askMock(k) { ask("Start " + (k === "mock1" ? "mock 1" : "mock 2") + "?", "100 questions in 90 minutes, with a third of a mark off for each wrong answer. The clock keeps running once you start, so keep the full 90 minutes free.", "Start", k + "go"); }
function drill(k, n, timed) { begin({ kind: "drill", mode: "drill", title: T[k].n, qs: Bank.take(k, n, seed(), seenIds()), mins: timed ? T[k].sec * n / 60 : 0 }); }
function mixed(ks, title) { const sn = seenIds(), qs = []; for (let i = 0; qs.length < 10 && i < 60; i++) { const q = Bank.take(ks[i % ks.length], 3, seed(), sn).find(q => !qs.some(z => z.id === q.id)); if (q) qs.push(q); } begin({ kind: "drill", mode: "drill", title, qs }); }
function missed(k) { const m = openMiss(Store.state).filter(e => !k || e[1].q.t === k).sort((a, b) => a[1].at - b[1].at).slice(0, 10).map(e => e[1].q); if (m.length) begin({ kind: "drill", mode: "drill", title: "Mistakes retry", qs: m }); }
const go = h => { if (location.hash === "#" + h) route(); else location.hash = h; };
function route() {
  const h = location.hash.slice(1); if (run) { if (h === "test") return; spend(); keep(); run = null; clearInterval(tick); if (dlg.open) dlg.close(); }
  if (h.startsWith("follow-")) return followView(h.slice(7)); if (h === "areas") areasView(); else if (h === "drills") drills(); else if (h === "more") more(); else if (h.startsWith("topic-") && T[h.slice(6)]) topic(h.slice(6)); else home();
  if (!h.startsWith("topic-")) app.scrollTop = 0;
}
const acts = {
  mock1() { askMock("mock1"); }, mock2() { askMock("mock2"); }, mock1go() { dlg.close(); mock("mock1"); }, mock2go() { dlg.close(); mock("mock2"); },
  diag, resume() { const v = Store.live(); if (!v) return home(); run = v; if (run.end && run.end < Date.now()) return finish(); play(); }, weak() { mixed(areas(stats(Store.state)).slice(0, 5).map(x => x.k), "Weak areas mix"); }, mix() { mixed(Bank.shuffle(Object.keys(T), Math.random).slice(0, 10), "Mixed drill"); }, miss() { missed(); },
  palette, close() { dlg.close(); if (run) run.at = Date.now(); }, leave() { dlg.close(); spend(); keep(); go("home"); },
  mark() { run.mark[run.i] = !run.mark[run.i]; keep(); draw(); }, clear() { delete run.ans[run.i]; keep(); draw(); }, skip() { spend(); run.shown = true; (run.done = run.done || {})[run.i] = 1; keep(); draw(); },
  next() { if (run.i < run.qs.length - 1) return move(run.i + 1); if (run.mode === "drill") finish(); else acts.submit(); },
  submit() { spend(); const n = run.qs.length - Object.keys(run.ans).length; ask("Submit the test?", n ? `${n} question${n > 1 ? "s are" : " is"} still unanswered.` : "Every question is answered.", "Submit", "end"); }, end() { finish(); },
  quit() { if (!(run.done && Object.keys(run.done).length)) { run = null; Store.live(null); clearInterval(tick); return go("home"); } ask("Stop this drill?", "The questions you have answered will count.", "Stop", "end"); },
  refollow() { follow = null; err = ""; route(); },
  usecode() { const m = $("codemsg"), v = $("code").value; m.textContent = "Checking..."; Store.use(v).then(() => { more(); $("codemsg").textContent = "Linked. Progress from both devices is now combined."; }, e => { m.textContent = e.message === "format" ? "That code does not look right. It has 10 letters and digits after RAIL." : e.message === "none" ? "No progress is saved under that code." : "Could not reach the server. Check your internet."; }); }
};
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.go) go(d.go); else if (d.topic) { if (follow || location.hash.startsWith("#follow-")) return; go("topic-" + d.topic); } else if (d.drill) drill(d.drill, +d.n, d.timed); else if (d.missof) missed(d.missof); else if (d.attempt) past(d.attempt); else if (d.jump) { dlg.close(); move(+d.jump); }
  else if (d.opt && run) { run.ans[run.i] = +d.opt; if (run.mode === "drill") { spend(); run.shown = true; (run.done = run.done || {})[run.i] = 1; keep(); draw(); } else { keep(); app.querySelectorAll(".opt").forEach(x => x.setAttribute("aria-pressed", x === b)); const c = app.querySelector("[data-do=clear]"); if (c) c.disabled = false; } }
  else if (d.copy) navigator.clipboard.writeText(d.copy).then(() => { b.textContent = "Copied"; }, () => { dlg.innerHTML = `<h2>Copy this</h2><p><code>${esc(d.copy)}</code></p><button class="alt full" data-do="close">Close</button>`; dlg.showModal(); });
  else if (d.do && acts[d.do]) acts[d.do]();
});
window.addEventListener("hashchange", route); window.addEventListener("popstate", () => { if (run) route(); });
document.addEventListener("visibilitychange", () => { if (run) { if (document.hidden) { spend(); keep(); } else run.at = Date.now(); } });
Store.on(() => { if (!run && ["", "#home", "#areas", "#more"].includes(location.hash) && !dlg.open && document.activeElement !== $("code")) route(); });
if (location.hash === "#test" || location.hash === "#result") history.replaceState(null, "", "#home");
route(); if (!location.hash.startsWith("#follow-")) Store.sync();
}
