import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = (file) =>
  readFileSync(new URL("../src/" + file + ".js", import.meta.url), "utf8");
const p = { day: 1, hour: 12, x: 0, z: 0, life: 100 };
const ctx = {
  A: p,
  Ne: () => -4,
  Ye: -1.45,
  Mn: 1,
  cn: () => 0.9,
  tu: false,
  english: () => true,
  be: () => {},
  fn: (x, a, b) => Math.max(a, Math.min(x, b)),
};
const { climate, expedition, snowFloor } = runInNewContext(
  read("world/seasons") + "\n({climate,expedition,snowFloor})",
  ctx,
);
for (const [day, season] of [
  [1, 0],
  [4, 0],
  [5, 1],
  [9, 2],
  [13, 3],
  [16, 3],
  [17, 0],
]) {
  p.day = day;
  climate(p);
  assert.equal(p.season, season);
  assert.equal(snowFloor(0, 0), season === 3 ? ctx.Ye : -4);
}
const s = { temp: 36.6, gold: 0 };
const garden = {
  type: "Plot",
  data: { crop: "wheat", planted: 4, irrigated: true },
};
const cabin = { type: "Cabin", data: { cistern: true, reserve: 0 } };
const args = {
  v: { gear: { can: 1 } },
  p,
  s,
  game: { world: { builds: [garden, cabin] }, mobs: [], fires: [] },
  inv: {},
  near: () => true,
  plus: () => {},
  earn: () => {},
  clock: () => 12,
  sound: () => {},
  distance: () => 0,
};
const sim = expedition(args),
  log = args.v.expedition;
assert.equal(args.v.gear.can, 1);
assert.equal(log.water, 100);
sim.tick(1, 1);
sim.tick(1, 2);
assert.equal(garden.data.planted, 2);
assert.equal(cabin.data.reserve, 1);
assert.ok(log.water < 100);
const rows = new Map();
const menu = () =>
  sim.menu(
    (name, detail, label, use, enabled) => rows.set(label, { use, enabled }),
    () => {},
  );
menu();
rows.get("Drink").use();
assert.equal(log.flasks, 1);
assert.equal(log.water, 100);
const restored = JSON.parse(JSON.stringify(args.v));
expedition({ ...args, v: restored });
assert.deepEqual(restored.expedition, JSON.parse(JSON.stringify(log)));
p.day = 16;
climate(p);
s.temp = 33;
sim.tick(41, 43);
assert.ok(log.sick);
s.temp = 36.5;
p.warm = true;
sim.tick(21, 64);
assert.equal(log.sick, false);
log.coat = true;
log.rations = 2;
menu();
assert.equal(rows.get("Deliver").enabled, true);
rows.get("Deliver").use();
menu();
assert.equal(rows.get("Deliver").enabled, false);
assert.equal(s.gold, 30);
ctx.tu = true;
const water = log.water;
sim.tick(60, 124);
assert.equal(log.water, water);

const source = read("ui/photo");
const cache = { Mn: 1, Mt: (x, z) => x - z + cache.Mn };
const sample = runInNewContext(
  source.slice(
    source.indexOf("const heightSamples"),
    source.indexOf("function Ne("),
  ) + "\nlatticeHeight",
  cache,
);
for (const seed of [1, 2]) {
  cache.Mn = seed;
  for (const x of [-1, 127, 255, -1, 0, 128, 0])
    assert.equal(sample(x, 1), cache.Mt(x, 1));
}
const combat = read("player/combat");
const query = runInNewContext(
  combat.slice(combat.indexOf("const collisionGrid")) + "\ncollisionCandidates",
);
const tree = { x: -1, z: -1 },
  fox = { mob: true, x: 22, z: 22 };
const world = { local: [tree, fox], localVersion: 1, revision: 0 };
assert.ok(query(world, 1, 1).includes(tree));
assert.ok(!query(world, 1, 1).includes(fox));
fox.x = fox.z = 1;
assert.ok(query(world, 1, 1).includes(fox));
tree.x = 40;
world.revision++;
assert.ok(query(world, 42, -1).includes(tree));

const scene = read("render/scene");
for (const rate of [15, 30, 60, 120]) {
  let sound = 0,
    chips = 0;
  const fall = runInNewContext(
    scene.slice(scene.indexOf("function fallingTrunk")) + "\nfallingTrunk",
    { snowFloor: () => 0, fn: ctx.fn, Pt: () => sound++ },
  );
  const tree = { fall: 1, direction: 0, s: 1, x: 2, z: 0, y: 0 };
  const obj = { position: { y: 0 }, rotation: { set() {} } };
  for (let i = 0; tree.fall > 0 && i < 2 * rate; i++)
    fall(tree, obj, 1 / rate, { x: 0, z: 0, yaw: 0 }, () => chips++);
  assert.equal(tree.fall, 0);
  assert.equal(sound, 1);
  assert.equal(chips, 1);
  assert.ok(Math.abs(tree.stopAngle - Math.PI / 2) < 1e-6);
}

// Both trade windows can be active at noon without spawning camp figures.
const farm = runInNewContext(read("world/farming") + "\nDp", {
  ...ctx, Eu: ["wheat"], De: { wheat: "Wheat" }, jp: {},
});
const camp = {
  ...args,
  p: { ...p, hour: 12, day: 8 },
  v: { gear: {}, expedition: { roll: 8, visitor: { x: -2, z: 0 } } },
  game: { fires: [{ x: 0, z: 0 }], mobs: [], world: { builds: [] } },
  inv: { berry: 3 },
  near: type => type === "Fire",
};
const market = farm(camp);
const offers = expedition(camp);
const models = [];
for (const system of [market, offers]) {
  system.tick(0.02, 1);
  system.draw(type => models.push(type), 1);
}
assert.ok(!models.includes("Trader"));
assert.equal(camp.v.expedition.campOffer.x, 0);
const actions = [];
const collect = (name, label) => actions.push(label);
market.menu(() => {}, collect);
offers.menu((name, hint, label) => actions.push(label), collect);
assert.ok(actions.includes("Нанять") && actions.includes("Trade"));
