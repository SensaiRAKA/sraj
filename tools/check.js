"use strict";
/* Builds a few thousand questions and fails on anything malformed. Run: node tools/check.js */
const fs = require("fs"), vm = require("vm"), path = require("path"), root = path.join(__dirname, "..");
const c = vm.createContext({ console }); ["gen", "ga", "ca", "bank", "tips"].forEach(f => { const p = path.join(root, "js", f + ".js"); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), c, f); });
const { Bank, Gen, TIPS } = vm.runInContext("({Bank,Gen,TIPS})", c); let n = 0, bad = 0;
const chk = q => { n++; if (new Set(q.o).size !== 4 || !(q.a >= 0 && q.a < 4) || !q.x || /NaN|undefined|Infinity|null|\d\.\d{5,}/.test(q.q + q.o + q.x)) { bad++; console.log("BAD", q); } };
for (const t in Gen.TOPICS) for (let s = 1; s <= 60; s++) for (let f = 0; f < Gen.forms(t); f++) chk(Gen.make(t, s, f));
Bank.ga.forEach(chk); if (new Set(Bank.ga.map(q => q.id)).size !== Bank.ga.length) { bad++; console.log("duplicate question"); }
for (const t in Bank.topics) if (!TIPS[t]) { bad++; console.log("no tip for", t); }
console.log(n + " questions checked, " + bad + " bad"); process.exit(bad ? 1 : 0);
