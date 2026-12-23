"use strict";
/* Turns the text banks into questions and keeps the exam pack settings. */
var Bank = (function () {
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var ga = [], byTopic = {}, topics = {};
  function load(text) {
    text.trim().split("\n").forEach(function (l) {
      var p = l.split("~"); if (p.length !== 7) throw new Error("bad line: " + l);
      var h = hash(p[1]), o = shuffle([0, 1, 2, 3], rng(parseInt(h, 36) % 4294967295));
      var q = { id: "k." + h, s: "ga", t: p[0], sec: 30, q: p[1], o: o.map(function (i) { return p[2 + i]; }), a: o.indexOf(0), x: p[6] };
      ga.push(q); (byTopic[p[0]] = byTopic[p[0]] || []).push(q);
    });
  }
  load(GA_TEXT); if (typeof CA_TEXT !== "undefined" && CA_TEXT.trim()) load(CA_TEXT);
  Object.keys(GA_TOPICS).forEach(function (k) { if (byTopic[k]) topics[k] = { s: "ga", n: GA_TOPICS[k], sec: 30 }; });
  Object.keys(Gen.TOPICS).forEach(function (k) { var t = Gen.TOPICS[k]; topics[k] = { s: t[0], n: t[1], sec: t[2] }; });

  /* n questions on a topic, unseen ones first. seen = {id: 1} */
  function take(topic, n, seed, seen) {
    seen = seen || {}; var out = [], txt = {}, i;
    if (topics[topic].s === "ga") { var l = shuffle(byTopic[topic], rng(seed)); return l.filter(function (q) { return !seen[q.id]; }).concat(l.filter(function (q) { return seen[q.id]; })).slice(0, n); }
    var f = Gen.forms(topic); for (i = 0; out.length < n && i < n * 20; i++) { var q = Gen.make(topic, seed + i, (seed + i) % f), k = q.q + q.o.slice().sort().join(); if (!txt[k]) { txt[k] = 1; out.push(q); } } return out;
  }
  return { topics: topics, ga: ga, byTopic: byTopic, take: take, rng: rng, shuffle: shuffle };
})();

/* One exam = one pack. Add SSC, banking and so on as further entries. */
var PACKS = {
  ntpc: {
    name: "RRB NTPC Graduate CBT 1", date: "2026-12-29", neg: 1 / 3,
    sections: { ga: "General awareness", ma: "Mathematics", re: "Reasoning" },
    diagnostic: { mins: 27, pick: [
      ["hist", 2], ["polity", 2], ["geo", 1], ["sci", 2], ["eco", 1], ["cult", 1], ["comp", 1],
      ["pct", 1], ["profit", 1], ["interest", 1], ["ratio", 1], ["avg", 1], ["work", 1], ["speed", 1], ["number", 1], ["algebra", 1], ["mensur", 1],
      ["floors", 1], ["circle", 1], ["coding", 1], ["lanalogy", 1], ["nseries", 1], ["syllogism", 1], ["datasuff", 1], ["blood", 1], ["direction", 1], ["symbols", 1]] }
  }
};
if (typeof module !== "undefined") module.exports = { Bank: Bank, PACKS: PACKS };
