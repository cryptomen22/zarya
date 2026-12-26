import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";

const read = (path) =>
  readFileSync(new URL("../src/" + path + ".js", import.meta.url), "utf8");
const sites = ["maples", "snow", "lighthouse"].map((id, k) => ({
  id,
  x: 100 + k * 100,
  y: 0,
  z: 0,
  name: id,
}));
const tr = (ru, en) => en;
function setup(water = false) {
  const p = {
    x: 30,
    y: water ? -1 : 0,
    z: 0,
    yaw: 0,
    hour: 22,
    life: 100,
    energy: 100,
    swim: water,
  };
  const world = {
    hunts: [],
    shots: [],
    frost: [],
    local: [
      { drop: "wood", x: 32, z: 2 },
      { type: "Ore", x: 35, z: 2 },
    ],
    localVersion: 0,
    revision: 0,
  };
  const game = { world, mobs: [], nodes: world.local };
  const v = {},
    s = { gold: 0, temp: 36.6 },
    calls = [];
  const distance = (m) => Math.hypot(p.x - m.x, p.z - m.z);
  const ctx = {
    fieldText: tr,
    tu: false,
    tn: sites,
    Ye: 0,
    Ne: () => (water ? -4 : 1),
    snowFloor: () => 0,
    Sr: () => true,
    Ua: () => false,
    kn: () => 4,
    pn: () => ({ kind: 3, x: 30, z: 0 }),
    jl: () => false,
    jn: { Chest: ["Chest"], Fir: ["Fir"], Stone: ["Stone"] },
    be: () => {},
    A: p,
    Je: game,
    tt: Math.abs,
    pe: Math.sin,
    Ue: Math.cos,
    E1: () => false,
    gn: () => false,
  };
  const combat = read("player/combat");
  const { createHunts, huntKinds } = runInNewContext(
    combat.slice(combat.indexOf("function ms(")) +
      "\n" +
      read("world/hunts") +
      "\n({createHunts,huntKinds})",
    ctx,
  );
  const api = createHunts({
    p,
    game,
    v,
    s,
    earn: () => {},
    near: () => false,
    distance,
    sound: (name) => calls.push(name),
  });
  const advance = (seconds) => {
    for (let i = 0; i < Math.round(seconds * 50); i++) api.tick(0.02);
  };
  function track(kind) {
    const rows = [];
    api.menu((...row) => rows.push(row));
    const entry = rows.find((row) =>
      row[0].startsWith(huntKinds[kind].title[1]),
    );
    assert.equal(entry[2], "Track", kind);
    entry[3]();
    return world.hunts[0];
  }
  return {
    world,
    p,
    v,
    s,
    api,
    advance,
    track,
    calls,
    distance,
    game,
    huntKinds,
  };
}
const kinds = setup().huntKinds;
assert.equal(Object.keys(kinds).length, 11);
assert.equal(new Set(Object.values(kinds).map((x) => x.loot[0])).size, 11);
for (const [key, spec] of Object.entries(kinds)) {
  for (const name of spec.sounds.slice(0, 2))
    assert.ok(
      existsSync(
        new URL("../assets/sounds/" + name + ".mulaw", import.meta.url),
      ),
    );
  if (spec.site) continue;
  const { p, world, advance, track, distance, api, v } = setup(
    key === "drowned",
  );
  const m = track(key);
  assert.equal(m.type, key);
  if (spec.mask) {
    assert.equal(m.awake, false);
    m.z = -2;
    m.x = p.x;
    advance(0.04);
    assert.equal(m.awake, true);
  }
  const d = distance(m);
  if (key === "watcher") {
    advance(0.4);
    assert.equal(distance(m), d);
    p.yaw = Math.PI;
    advance(0.4);
    assert.ok(distance(m) < d);
  } else if (key === "wendigo") {
    p.lit = true;
    m.z = -5;
    advance(0.5);
    assert.ok(distance(m) > 5);
  } else if (key === "archer" || key === "yeti") {
    advance(1.6);
    assert.equal(world.shots.length, 1);
    p.x += 4;
    advance(2);
    assert.equal(p.life, 100);
  } else {
    advance(2.6);
    assert.ok(p.life < 100, key);
    if (key === "drowned") {
      assert.ok(p.dive);
      p.swim = false;
      advance(0.06);
      assert.ok(!p.dive);
    }
    if (key === "basalt") assert.ok(p.snared);
  }
  m.dead = true;
  api.kill(m);
  advance(0.1);
  assert.equal(v.huntBook.kills[key], 1);
  assert.equal(world.hunts.length, 0);
}
{
  const { p, advance, world, api, v, s } = setup();
  p.x = 300;
  advance(0.1);
  assert.ok(!world.hunts.some((m) => m.boss));
  p.x = 100;
  advance(4.5);
  const titan = world.hunts.find((m) => m.boss);
  assert.equal(titan.type, "titan");
  assert.equal(world.hunts.filter((m) => m.summon).length, 2);
  titan.dead = true;
  api.kill(titan);
  advance(0.3);
  p.x = 200;
  advance(4);
  const dragon = world.hunts.find((m) => m.boss);
  assert.equal(dragon.type, "dragon");
  assert.ok(world.frost.length);
  assert.ok(p.frozen);
  dragon.dead = true;
  api.kill(dragon);
  advance(0.3);
  p.x = 300;
  advance(1.5);
  const final = world.hunts.find((m) => m.boss);
  assert.equal(final.type, "eclipse");
  assert.equal(final.phase, 1);
  final.hp = 70;
  advance(0.1);
  assert.equal(final.phase, 2);
  final.hp = 32;
  advance(0.1);
  assert.equal(final.phase, 3);
  final.dead = true;
  api.kill(final);
  advance(8);
  assert.equal(s.gold, 100);
  assert.equal(v.huntBook.kills.eclipse, 1);
  assert.ok(!world.hunts.some((m) => m.boss));
  assert.equal(world.frost.length, 0);
}
