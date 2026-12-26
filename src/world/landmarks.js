var { abs: ti, hypot: pm, max: B1, min: H1 } = Math,
  j1 = [0, 1, 2].map((i) => {
    let e = [
      [0, -8, 0],
      [-8, 0, 1],
      [8, 0, -1],
    ];
    return i !== 0 && e.push([i === 1 ? -6 : 6, 7, 2]), e;
  }),
  Hl = (i) => j1[i];
function zu(i, e) {
  let t = Sa(i, e);
  if (!t) return !1;
  let n = ti(i - t.x),
    r = ti(e - t.z);
  return t.kind >= 2 ? n < 9 && r < 17 : pm(n, r) < 14;
}
function Ua(i, e) {
  let t = pn(i, e);
  if (!t) return !1;
  let n = i - t.x,
    r = e - t.z;
  return t.kind >= 2
    ? ti(n) < 4 && ti(r) < 13
    : t.kind === 0
      ? Hl(t.variant).some(([s, o]) => ti(s - n) < 2.6 && ti(o - r) < 2.6)
      : !1;
}
function jl(i, e, t) {
  let n = pn(i, e);
  if (!n) return !1;
  let r = i - n.x,
    s = e - n.z;
  if (n.kind >= 2) {
    if (ti(s) > 13 + t) return !1;
    let o = n.kind === 3 ? Yu(ti(s)) : 2.7;
    return ti(r) > o - t - 0.16 && ti(r) < 7.1 + t;
  }
  if (n.kind === 0 && ti(r) < 13 && ti(s) < 13)
    for (let [o, a, c] of Hl(n.variant)) {
      let h = r - o,
        l = s - a,
        u = ti(c % 2 ? l : h),
        f = c % 2 ? h * c : c === 2 ? -l : l;
      if (u > 2.53 + t || ti(f) > 2.53 + t) continue;
      let d = c % 2 ? -l * c : c === 2 ? -h : h;
      if (
        (d < -1.17 + t && Math.abs(f + 0.48) < 1.04 + t) ||
        (d > 1.42 - t && Math.abs(f + 0.83) < 0.86 + t) ||
        u > 2.16 - t ||
        f < -2.16 + t ||
        (f > 2.16 - t && u > 0.97 - t)
      )
        return !0;
    }
  return !1;
}
var Yu = (i) => 2.45 + H1(1, B1(0, (6 - i) / 2)) * 1.45;
function mm(i) {
  let e = [],
    t = (r, s, o, a = 1, c = 0, h = null, l = 1) =>
      e.push({ t: r, u: s, v: o, s: a, a: c, loot: h, amount: l }),
    n = i.variant;
  if (i.kind === 0) {
    t("Fire", 0, 0),
      t("Bench", -3, 2, 1, 0.4),
      t("Tent", 5, -6, 0.96, -0.8),
      t("Chest", 0, -9, 1, 0, "planks", 6 + n);
    for (let r of [-1, 1])
      t("Log", r * 2, 0, 1, Math.PI / 2),
        t("Berry", r * 4, -4),
        t("Berry", r * 4, -3),
        t("Maple", r * 10, -7, 1.1);
    t("Bench", -9.36, 0, 1, Math.PI / 2),
      t("Chest", 9.34, 0, 1, -Math.PI / 2, "meal", 2);
  } else if (i.kind === 1) {
    for (let r of [-1, 1])
      for (let s = 0; s < 5; s++)
        (s + r + n) % 4 !== 0 &&
          t("Pillar", r * 4, 4 * s - 8, 0.55 + cn(i.x + s, i.z + r, 91) * 0.8);
    t("Chest", 0, -5, 1.2, 0, n === 0 ? "sword" : "ore", n === 0 ? 1 : 5),
      t("Vein", -2, -7),
      t("Stone", -3, 6, 0.68),
      t("Stone", 3, -2, 0.85);
  } else if (i.kind === 2) {
    for (let r = -2; r <= 2; r++)
      t((r + n) % 2 ? "Vein" : "Ore", r % 2 ? -1.67 : 1.67, r * 3.5, 0.82, r);
    t("Chest", -1.1, 1, 1, 0, "pick");
  } else {
    for (let r of [-1, 1]) {
      for (let s of [-1, 1])
        t("Pillar", r * 2.76, s * 3.4, 0.82),
          t("Pillar", r * 3.8, s * 14.3, 1.02);
      t("Vein", r * 3.1, 0, 0.81);
    }
    t("Chest", 0, 0, 1.2, 0, "ore", 3 + n);
  }
  if (i.kind === 1) for (let r of [-1, 1]) t("Keep", r * 7, -5, 1);
  if (i.kind === 2) for (let r of [-9, -3, 3, 9]) t("MineArch", 0, r, 1);
  return e;
}
function Sr(i, e) {
  let t = e.x - i.x,
    n = e.z - i.z,
    r = Math.ceil(pm(t, n) / 0.16);
  for (let s = 1; s < r; s++)
    if (jl(i.x + (t * s) / r, i.z + (n * s) / r, 0.02)) return !1;
  return !0;
}
