import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = path => readFileSync(new URL("../src/" + path, import.meta.url), "utf8");
const render = source("render/objects.js");
const { q0, L0 } = runInNewContext(render.slice(render.indexOf("function q0()")) + "\n({ q0, L0 })");
const adaptive = q0();
const sample = (ms, count) => {
  for (let i = 0; i < count; i++) adaptive.sample(ms, true);
};
sample(10000, 1);
assert.equal(adaptive.level, 0);
sample(400, 17);
assert.equal(adaptive.level, 3);
for (const [w, h] of [[740, 360], [1920, 1080]]) {
  for (let level = 1; level <= 3; level++) {
    const scale = n => L0(2, n, w, h, 2);
    assert.ok(scale(level) > 0 && scale(level) < scale(level - 1));
  }
}
sample(16, 280);
assert.equal(adaptive.level, 2);
adaptive.sample(16, false);
assert.equal(adaptive.level, 0);

const state = source("core/state.js");
const pending = new Set();
let writes = 0;
const saves = runInNewContext(
  state.slice(state.indexOf("let saveTimer"), state.indexOf("function rp()")) +
    "\n({ scheduleWorldSave, an })",
  {
    ou: true, pr: false,
    setTimeout(fn) {
      const timer = { fn };
      pending.add(timer);
      return timer;
    },
    clearTimeout: timer => pending.delete(timer),
    Je: { world: { snapshot: () => ({}) } },
    et: { snapshot: () => ({}) },
    Qe: { save: () => ({}) },
    A: {}, _n: null, ho: [], $n: [["camp"]], Ii: 0, dr: 10, A1: 0,
    Ap: () => { writes++; return true; },
  }
);
for (let i = 0; i < 60; i++) saves.scheduleWorldSave();
assert.equal(pending.size, 1);
assert.equal(writes, 0);
[...pending][0].fn();
assert.equal(writes, 1);
saves.scheduleWorldSave();
saves.an();
assert.equal(pending.size, 0);
assert.equal(writes, 2);
