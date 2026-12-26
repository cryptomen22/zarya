function X0(i) {
  // Hunt actors use separate rigs but share local targeting and combat lists.
  const hunts = [],
    shots = [],
    frost = [];
  let localVersion = 0;
  let e = [],
    t = [],
    n = i.gone || [];
  F0(3517933318 ^ Mn);
  function r(C, V, q, L = 1, U = 0, G = !1) {
    let [k, w, E, P, B] = jn[C],
      F = e.length,
      Z = {
        id: F,
        type: C,
        name: k,
        x: V,
        z: q,
        y: Ne(V, q),
        r: w * L,
        s: L,
        a: U,
        hp: E,
        drop: P,
        count: B,
        built: G,
        dead: !G && n.includes(F),
      };
    return (
      e.push(Z),
      ["Hare", "Fox", "Deer", "Boar"].includes(C) &&
        ((Z.mob = !0), (Z.timer = St(1, 4))),
      C === "Fire" && t.push(Z),
      Z
    );
  }
  r("Tent", 4.33, -0.85, 1.07, -0.86),
    r("Fire", 1.01, 1.72, 1),
    r("Fir", 6.38, -2.45, 1.32),
    r("Spruce", 7.9, 0.88, 1.51),
    r("Maple", 9, -4, 1.12),
    r("Fir", -5, 0.65, 1.26),
    r("Oak", -7.3, -3.9, 1.07),
    r("Spruce", -3.9, -5.8, 0.87),
    r("Fir", -5.2, -5, 0.76),
    r("Stone", 4.53, 3.5, 0.62),
    r("Stone", 5.47, 3.2, 0.91),
    r("Berry", 5.9, 2.55, 0.85),
    r("Stone", -0.69, -2, 0.61),
    r("Berry", -1.96, -2, 0.81),
    r("Fir", -7, 6.2, 1),
    r("Stone", -4.42, 6.56, 0.98),
    r("Berry", -9.25, 7.1),
    r("Hare", -8, 4.4, 0.84),
    r("Fox", 9, 9),
    r("Ore", 17, -5, 0.78),
    r("Ore", 19.29, -9, 0.83);
  for (let C = 0; C < 2300; C++) {
    let V = St(-70, 70),
      q = St(-70, 70),
      L = nt(V, q);
    if (
      L < 10 ||
      L > 71 ||
      Mt(V, q) < Ye + 0.64 ||
      (tt(V - 18) < 6 && q > -16 && q < 2) ||
      (q < 0 && q > -15 && tt(V) < 10) ||
      nt(V + 7, q - 10) < 5.7
    )
      continue;
    let U = Xh(),
      G =
        U < 0.33
          ? "Fir"
          : U < 0.48
            ? "Spruce"
            : U < 0.575
              ? "Maple"
              : U < 0.66
                ? "Oak"
                : U < 0.82
                  ? "Stone"
                  : U < 0.93
                    ? "Berry"
                    : U < 0.96
                      ? "Ore"
                      : U < 0.98
                        ? "Hare"
                        : "Fox",
      k = St(0.64, 1.27),
      w = U < 0.66 ? 2.18 : 1.43;
    e.some((E) => nt(E.x - V, E.z - q) < w + E.r) ||
      r(G, V, q, U < 0.48 ? Xt(0.91, k) : k, St(0, hr));
  }
  for (let [C, V, q] of [
    [-12, 4, "Deer"],
    [9, 5, "Deer"],
    [5, 10, "Hare"],
    [-11, 13, "Fox"],
    [-4, 14, "Hare"],
  ])
    Mt(C, V) > Ye &&
      !e.some((L) => nt(L.x - C, L.z - V) < L.r + 0.5) &&
      r(q, C, V);
  for (let C of ["Wolf", "Guardian"]) {
    let V = r(C, 0, 0, 1);
    Object.assign(V, {
      hostile: !0,
      mob: !0,
      hidden: !0,
      maxHP: V.hp,
      timer: 0,
    });
  }
  for (let C of tn.slice(1)) {
    let { x: V, z: q, id: L } = C;
    r("Beacon", V, q).site = C;
    let U = r("Chest", V - 2, q + 1, 1.15, 0.16);
    if (
      ((U.site = C),
      (U.id = "chest:" + L),
      (U.dead = n.includes(U.id)),
      ["pass", "peak", "arch"].includes(L))
    )
      for (let G of [-1, 1])
        for (let k = 0; k < 3; k++)
          r("Pillar", V + G * 4, q + 4 - 4 * k, 1.1 - 0.16 * k + G * 0.1);
    ["snow", "peak"].includes(L) && r("Vein", V + 2.6, q - 2),
      ["lighthouse", "snow", "maples"].includes(L) && r("Fire", V + 2.6, q + 2),
      L === "lighthouse" && r("Tent", V + 4.65, q - 0.9, 1, 0.7);
  }
  Object.assign(r("Bat", 0, 0), {
    hostile: !0,
    mob: !0,
    hidden: !0,
    maxHP: 3,
    timer: 0,
  });
  for (let [C, V] of [
    [-10, 8],
    [12, 6],
    [-14, 12],
  ])
    Ne(C, V) > Ye &&
      !e.some((q) => nt(q.x - C, q.z - V) < q.r + 0.57) &&
      r("Boar", C, V, 0.93, 1.4);
  for (let [C, V, q, L] of [
    ["pass", "Wolf", "Белый Клык", 24],
    ["arch", "Guardian", "Хранитель Врат", 40],
    ["maples", "Spinner", "Королева пауков", 32],
    ["peak", "Wisp", "Северный призрак", 48],
    ["shore", "Cinder", "Панцирник", 38],
  ]) {
    let U = tn.find((k) => k.id === C),
      G = r(V, U.x, U.z - 6, 1.52);
    Object.assign(G, {
      id: "boss:" + C,
      boss: !0,
      hostile: !0,
      mob: !0,
      homeX: G.x,
      homeZ: G.z,
      name: q,
      hp: L,
      maxHP: L,
      dead: n.includes("boss:" + C),
      count: 9,
      timer: 1,
    });
  }
  let s = [],
    o = [],
    a = [],
    c = [],
    h = [],
    l = new Set(n);
  function u(C) {
    if (C.type !== "Ore" && C.type !== "Vein") return;
    let V = Math.round(C.x * 100),
      q = Math.round(C.z * 100),
      L = (C.x === 17 && C.z === -5) || (C.x === 19.29 && C.z === -9),
      U = C.type === "Vein" && typeof C.id == "number",
      G = C.landmark && pn(C.x, C.z)?.kind >= 2;
    if (!(L || U || cn(V, q, 511) < (G ? 0.56 : C.landmark ? 0.32 : 0.16))) {
      let [P, , B, F, Z] = jn.Stone;
      Object.assign(C, { type: "Stone", name: P, hp: B, drop: F, count: Z });
      return;
    }
    let w = cn(V, q, 512),
      E = L
        ? C.x === 17
          ? 0
          : 1
        : U
          ? 0
          : G
            ? w < 0.32
              ? 0
              : w < 0.68
                ? 1
                : w < 0.94
                  ? 2
                  : 3
            : w < 0.63
              ? 0
              : w < 0.94
                ? 1
                : 2;
    (C.hp = [11, 13, 16, 20][E]),
      (C.count = [3, 3, 2, 2][E]),
      (C.mineral = E + 2),
      (C.drop = ["ore", "copper", "iron", "star"][E]),
      (C.name = [
        "Жила бирюзы",
        "Медная жила",
        "Железная жила",
        "Звёздная жила",
      ][E]);
  }
  e.forEach(u);
  let f = e.slice(),
    d = t.length,
    g = 0;
  function y(C, V, q, L, U, G = {}) {
    let k = r(C, V, q, L, U, !0);
    return (
      (k.data = typeof G == "object" && G ? G : {}),
      ["Deck", "Wall", "WindowWall", "Table"].includes(C) &&
        Number.isFinite(k.data.level) &&
        (k.y = k.data.level),
      C === "Cabin" && (k.y = Ea(k).y),
      g++,
      h.push(k),
      o.push(k),
      a.push(k),
      k
    );
  }
  function m(C) {
    g++;
    for (let V of [e, o, a, h, t, c, s]) {
      let q = V.indexOf(C);
      q >= 0 && V.splice(q, 1);
    }
  }
  function p(C, V, q, L = 0, U = 0, G = !1) {
    let k = r(C, V, q, L ? 0.56 : 1);
    return (
      Object.assign(k, {
        pet: !0,
        age: L,
        fed: U,
        stay: G,
        id: "pet",
        dead: !1,
        drop: null,
        name: jn[C][0] + (L ? " \xB7 детёныш" : " \xB7 спутник"),
      }),
      s.push(k),
      o.push(k),
      a.push(k),
      c.push(k),
      k
    );
  }
  for (let C of i.pets || []) p(...C);
  for (let C of i.builds || []) y(...C);
  function S(C, V) {
    return (
      Math.abs(Mt(C + 0.5, V) - Mt(C - 0.5, V)) > 1.16 ||
      Math.abs(Mt(C, V + 0.5) - Mt(C, V - 0.5)) > 1.16
    );
  }
  function I(C, V, q) {
    let L = yo(C, V),
      U = [],
      G = pn(C * q, V * q);
    if (
      G &&
      Math.abs(G.x - C * q - q / 2) < q / 2 + 17 &&
      Math.abs(G.z - V * q - q / 2) < q / 2 + 17
    ) {
      let w = mm(G);
      for (let [
        E,
        { t: P, u: B, v: F, s: Z, a: ee, loot: z, amount: O },
      ] of w.entries()) {
        let j = G.x + B,
          D = G.z + F;
        if (Math.floor(j / q) !== C || Math.floor(D / q) !== V) continue;
        let [ue, se, oe, ge, Ie] = jn[P],
          ce = (P === "Berry" ? "bush:" : "") + G.id + ":" + E;
        U.push({
          x: j,
          z: D,
          y: Ne(j, D),
          type: P,
          s: Z,
          a: ee,
          name: ue,
          r: se * Z,
          hp: oe,
          drop: ge,
          count: Ie,
          id: ce,
          dead: l.has(ce),
          site: z ? { loot: z, amount: O, dungeon: G.kind === 3 } : null,
          landmark: !0,
        });
      }
    }
    let k = !Mn && nt(C * q + q / 2, V * q + q / 2) < Ss + q * 0.71;
    for (let w = 0; w < 28; w++) {
      let E = (C + L()) * q,
        P = (V + L()) * q,
        B = nt(E, P);
      if (
        (tt(E - 144) < 13.8 && tt(P) < 3) ||
        B < 73 ||
        (k && B > Ss) ||
        zu(E, P) ||
        Mt(E, P) < Ye + 0.28
      )
        continue;
      let F = kn(E, P),
        Z = L(),
        ee = 0.86 + L() * 0.4,
        z =
          Z < 0.103
            ? Z < 0.033
              ? "Deer"
              : Z < 0.064
                ? "Fox"
                : "Hare"
            : Z < 0.154
              ? "Berry"
              : F === 3
                ? Z < 0.31
                  ? "Vein"
                  : Z < 0.77
                    ? "Stone"
                    : "Spruce"
                : F === 1
                  ? Z < 0.74
                    ? "Stone"
                    : "Oak"
                  : F === 2
                    ? Z < 0.21
                      ? "Stone"
                      : Z < 0.58
                        ? "Maple"
                        : Z < 0.76
                          ? "Spruce"
                          : "Fir"
                    : Z < 0.31
                      ? "Stone"
                      : Z < 0.54
                        ? "Oak"
                        : Z < 0.72
                          ? "Fir"
                          : null;
      if (
        (F === 4 &&
          (z =
            Z < 0.05
              ? "Hare"
              : Z < 0.09
                ? "Deer"
                : Z < 0.17
                  ? "Vein"
                  : Z < 0.33
                    ? "Stone"
                    : Z < 0.67
                      ? "Frost"
                      : null),
        !k)
      ) {
        let Ie = E - C * q,
          ce = P - V * q;
        if (
          Math.min(Ie, ce, q - Ie, q - ce) < 1.04 ||
          (F === 3 && Z < 0.103 && (z = Z < 0.048 ? "Hare" : "Stone"),
          F === 1 && Z < 0.103 && (z = "Hare"),
          F === 2 && Z < 0.103 && (z = Z < 0.055 ? "Fox" : "Deer"),
          S(E, P))
        )
          continue;
      }
      if (
        !z ||
        Jr(E, P, 8.7) ||
        U.some((Ie) => nt(Ie.x - E, Ie.z - P) < 1.44 + Ie.r)
      )
        continue;
      let [O, j, D, ue, se] = jn[z],
        oe = z + ":" + C + ":" + V + ":" + w,
        ge = {
          x: E,
          z: P,
          type: z,
          name: O,
          hp: D,
          drop: ue,
          count: se,
          r: j * ee,
          s: ee,
          id: oe,
          y: Ne(E, P),
          a: hr * L(),
          dead: l.has(oe),
        };
      (z === "Fox" || z === "Hare" || z === "Deer") &&
        ((ge.mob = !0), (ge.timer = z === "Deer" ? 1.8 : 1 + L() * 3)),
        U.push(ge);
    }
    if (L() < 0.48) {
      let w = (C + 0.1 + 0.8 * L()) * q,
        E = (V + 0.1 + 0.8 * L()) * q,
        P = Ne(w, E);
      if (
        nt(w, E) > 75 &&
        P > Ye + 0.6 &&
        !S(w, E) &&
        !zu(w, E) &&
        !Jr(w, E, 10) &&
        !U.some((B) => nt(B.x - w, B.z - E) < B.r + 0.85)
      ) {
        let B = kn(w, E) === 4 ? "Hare" : "Boar",
          F = B + ":extra:" + C + ":" + V,
          [Z, ee, z, O, j] = jn[B];
        U.push({
          x: w,
          y: P,
          z: E,
          type: B,
          id: F,
          name: Z,
          r: ee,
          hp: z,
          drop: O,
          count: j,
          mob: !0,
          dead: l.has(F),
          s: 0.82 + L() * 0.25,
          a: L() * hr,
          timer: 2,
        });
      }
    }
    if (
      (G?.kind === 1 || G?.kind === 3) &&
      Math.floor(G.x / q) === C &&
      Math.floor(G.z / q) === V
    ) {
      let w = G.kind === 1 ? "Spinner" : "Wraith",
        E = G.id + ":keeper",
        [P, B, F, Z, ee] = jn[w],
        z = G.x,
        O = G.z + 3;
      U.push({
        id: E,
        type: w,
        name: P,
        r: B,
        hp: F,
        maxHP: F,
        drop: Z,
        count: ee,
        mob: !0,
        keeper: !0,
        hostile: !0,
        homeX: z,
        homeZ: O,
        x: z,
        z: O,
        y: Ne(z, O),
        s: 1,
        a: 0,
        dead: l.has(E),
        timer: 1,
      });
    }
    if (
      G &&
      (G.kind === 2 || G.kind === 1) &&
      cn(G.x, G.z, 813) < (G.kind === 2 ? 0.61 : 0.32)
    ) {
      let w = G.x + (G.kind === 1 ? 1.8 : 0),
        E = G.z + (G.kind === 1 ? -8 : 9);
      if (Math.floor(w / q) === C && Math.floor(E / q) === V) {
        let P = G.kind === 2 ? "Cinder" : "Wisp",
          B = G.id + ":" + P,
          [F, Z, ee, z, O] = jn[P];
        U.push({
          type: P,
          id: B,
          name: F,
          r: Z,
          hp: ee,
          maxHP: ee,
          drop: z,
          count: O,
          x: w,
          z: E,
          y: Ne(w, E),
          s: 1,
          a: 0,
          homeX: w,
          homeZ: E,
          timer: 1.2,
          keeper: !0,
          mob: !0,
          hostile: !0,
          dead: l.has(B),
        });
      }
    }
    if (G?.kind === 0 && Math.floor(G.x / q) === C && Math.floor(G.z / q) === V)
      for (let w = 0; w < 9; w++) U.push(Pl(G, w));
    return U.forEach(u), U;
  }
  let x = 1 / 0,
    R = 1 / 0;
  function M(C, V, q) {
    if (q) {
      (o.length = 0), (c.length = 0), o.push(...f, ...h, ...s), (t.length = d);
      for (let L of h) L.type === "Fire" && t.push(L);
      for (let L of q) {
        o.push(...L.objects);
        for (let U of L.objects) U.type === "Fire" && t.push(U);
      }
      for (let L of o) L.mob && c.push(L);
      c.push(...hunts);
    } else if (
      nt(x - C, R - V) < 2 &&
      !c.some(
        (L) =>
          (L.hostile || L.pet) &&
          !L.hidden &&
          nt(L.x - C, L.z - V) < 32 &&
          !a.includes(L),
      )
    )
      return;
    localVersion++;
    a.length = 0;
    for (let L of o)
      Math.abs(L.x - C) < 36 && Math.abs(L.z - V) < 36 && a.push(L);
    a.push(...hunts);
    (x = C), (R = V);
  }
  function T(C, V) {
    (C.dead = !0),
      (!C.hostile || C.boss || C.keeper) && l.add(C.id),
      C.drop === "wood" &&
        ((C.fall = 1),
        (C.direction = Math.atan2(C.x - V.x, C.z - V.z) - Math.PI / 2));
  }
  function v() {
    for (let C of l)
      (typeof C == "string"
        ? C.startsWith("Berry:") || C.startsWith("bush:")
        : f[C]?.type === "Berry") && l.delete(C);
    for (let C of o) C.type === "Berry" && ((C.hp = 1), (C.dead = !1));
  }
  function b() {
    return {
      gone: [...l],
      pets: s.map((C) => [C.type, C.x, C.z, C.age, C.fed, C.stay]),
      builds: h.map((C) => [C.type, C.x, C.z, C.s, C.a, C.data]),
    };
  }
  return {
    get localVersion() {
      return localVersion;
    },
    get revision() {
      return g;
    },
    touch() {
      g++;
    },
    hunts,
    shots,
    frost,
    pets: s,
    companion: p,
    remove: m,
    sites: tn,
    visible: o,
    local: a,
    mobs: c,
    fires: t,
    builds: h,
    populate: I,
    index: M,
    build: y,
    harvest: T,
    restore(C) {
      l.delete(C);
      let V = o.find((q) => q.id === C && q.drop === "wood");
      V && ((V.dead = !1), (V.hp = jn[V.type][2]), (V.fall = 0));
    },
    morning: v,
    snapshot: b,
  };
}
function P0(i, e = !1) {
  let t = i[0].index !== null,
    n = new Set(Object.keys(i[0].attributes)),
    r = new Set(Object.keys(i[0].morphAttributes)),
    s = {},
    o = {},
    a = i[0].morphTargetsRelative,
    c = new Wt(),
    h = 0;
  for (let l = 0; l < i.length; ++l) {
    let u = i[l],
      f = 0;
    if (t !== (u.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            l +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      );
    for (let d in u.attributes) {
      if (!n.has(d))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              l +
              '. All geometries must have compatible attributes; make sure "' +
              d +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      s[d] === void 0 && (s[d] = []), s[d].push(u.attributes[d]), f++;
    }
    if (f !== n.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            l +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      );
    if (a !== u.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            l +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      );
    for (let d in u.morphAttributes) {
      if (!r.has(d))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              l +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        );
      o[d] === void 0 && (o[d] = []), o[d].push(u.morphAttributes[d]);
    }
    if (e) {
      let d;
      if (t) d = u.index.count;
      else if (u.attributes.position !== void 0)
        d = u.attributes.position.count;
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              l +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        );
      c.addGroup(h, d, l), (h += d);
    }
  }
  if (t) {
    let l = 0,
      u = [];
    for (let f = 0; f < i.length; ++f) {
      let d = i[f].index;
      for (let g = 0; g < d.count; ++g) u.push(d.getX(g) + l);
      l += i[f].attributes.position.count;
    }
    c.setIndex(u);
  }
  for (let l in s) {
    let u = Z0(s[l]);
    if (!u)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
            l +
            " attribute.",
        ),
        null
      );
    c.setAttribute(l, u);
  }
  for (let l in o) {
    let u = o[l][0].length;
    if (u === 0) break;
    (c.morphAttributes = c.morphAttributes || {}), (c.morphAttributes[l] = []);
    for (let f = 0; f < u; ++f) {
      let d = [];
      for (let y = 0; y < o[l].length; ++y) d.push(o[l][y][f]);
      let g = Z0(d);
      if (!g)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              l +
              " morphAttribute.",
          ),
          null
        );
      c.morphAttributes[l].push(g);
    }
  }
  return c;
}
function Z0(i) {
  let e,
    t,
    n,
    r = -1,
    s = 0;
  for (let h = 0; h < i.length; ++h) {
    let l = i[h];
    if ((e === void 0 && (e = l.array.constructor), e !== l.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      );
    if ((t === void 0 && (t = l.itemSize), t !== l.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      );
    if ((n === void 0 && (n = l.normalized), n !== l.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      );
    if ((r === -1 && (r = l.gpuType), r !== l.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      );
    s += l.count * t;
  }
  let o = new e(s),
    a = new Ut(o, t, n),
    c = 0;
  for (let h = 0; h < i.length; ++h) {
    let l = i[h];
    if (l.isInterleavedBufferAttribute) {
      let u = c / t;
      for (let f = 0, d = l.count; f < d; f++)
        for (let g = 0; g < t; g++) {
          let y = l.getComponent(f, g);
          a.setComponent(f + u, g, y);
        }
    } else o.set(l.array, c);
    c += l.count * t;
  }
  return r !== void 0 && (a.gpuType = r), a;
}
function ff(i, e) {
  if (e === Od)
    return (
      console.warn(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.",
      ),
      i
    );
  if (e === _o || e === bl) {
    let t = i.getIndex();
    if (t === null) {
      let o = [],
        a = i.getAttribute("position");
      if (a !== void 0) {
        for (let c = 0; c < a.count; c++) o.push(c);
        i.setIndex(o), (t = i.getIndex());
      } else
        return (
          console.error(
            "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.",
          ),
          i
        );
    }
    let n = t.count - 2,
      r = [];
    if (e === _o)
      for (let o = 1; o <= n; o++)
        r.push(t.getX(0)), r.push(t.getX(o)), r.push(t.getX(o + 1));
    else
      for (let o = 0; o < n; o++)
        o % 2 === 0
          ? (r.push(t.getX(o)), r.push(t.getX(o + 1)), r.push(t.getX(o + 2)))
          : (r.push(t.getX(o + 2)), r.push(t.getX(o + 1)), r.push(t.getX(o)));
    r.length / 3 !== n &&
      console.error(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.",
      );
    let s = i.clone();
    return s.setIndex(r), s.clearGroups(), s;
  } else
    return (
      console.error(
        "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",
        e,
      ),
      i
    );
}
var { PI: ro, sin: J0, cos: pf, abs: Bh } = Math;
function vb(i, e) {
  let t = [],
    n = yo(i + 301, e + 15);
  function r(u, f) {
    u.index && (u = u.toNonIndexed()),
      u.deleteAttribute("uv"),
      u.computeVertexNormals();
    let d = new Ae(f),
      g = new Float32Array(u.attributes.position.count * 3);
    for (let y = 0; y < g.length; y += 3) d.toArray(g, y);
    u.setAttribute("color", new Ut(g, 3)), t.push(u);
  }
  function s(u, f, d, g, y, m, p, S = 0) {
    r(new vi(g, y, m).rotateZ(S).translate(u, f, d), p);
  }
  function o(u, f, d, g) {
    let y = new Wt();
    y.setAttribute("position", new At([...u, ...f, ...d], 3)), r(y, g);
  }
  let a = 6371115,
    c = 4533033,
    h = 5592170,
    l = 15182680;
  if (i === 0)
    for (let [u, f, d] of Hl(e)) {
      let g = t.length,
        y = [10565929, 2314586, 10045746][(e + d + 3) % 3],
        m = 14920813,
        p = [11290935, 2647410, 5600316, 7886715][d + 1];
      s(0, 0.033, 0.47, 1.72, 0.018, 2.86, p);
      for (let S of [-1, 1])
        s(0.74 * S, 0.046, 0.47, 0.043, 0.01, 2.81, l),
          s(0, 0.047, 0.47 + S * 1.22, 1.52, 0.01, 0.06, l);
      s(-1.68, 0.24, -0.48, 0.98, 0.45, 2.08, c),
        s(-1.68, 0.52, -0.48, 0.94, 0.15, 2.02, 16767380),
        s(-1.68, 0.63, -0.15, 0.96, 0.12, 1.41, p),
        s(-1.68, 0.64, -1.21, 0.75, 0.17, 0.38, 16771780);
      for (let S of [-1.65, -0.02]) s(1.82, 1, S, 0.71, 2, 0.09, a);
      for (let S of [0.14, 0.77, 1.42, 1.96])
        s(1.82, S, -0.83, 0.72, 0.08, 1.7, c);
      for (let S = 0; S < 6; S++) {
        let I = 0.26 + n() * 0.23;
        s(
          1.76,
          0.81 + I / 2,
          -1.42 + S * 0.21,
          0.44,
          I,
          0.18,
          [l, p, a][S % 3],
        );
      }
      for (let S of [-1.28, -0.53])
        r(new al(0.216).scale(1, 1.19, 1).translate(1.79, 0.42, S), 12148539);
      s(0, 1.78, -2.19, 1.2, 0.78, 0.05, a),
        s(0, 1.78, -2.15, 1.08, 0.66, 0.05, p),
        s(0, 1.78, -2.11, 0.35, 0.35, 0.05, l, ro / 4),
        s(0, 2.96, 0.24, 0.05, 1.24, 0.05, a),
        s(0, 2.33, 0.24, 0.32, 0.36, 0.32, 16763747);
      for (let S of [2.12, 2.54]) s(0, S, 0.24, 0.4, 0.07, 0.4, c);
      for (let S = -4; S <= 4; S++)
        s(0, -0.021, S * 0.49, 4.52, 0.083, 0.485, S % 2 ? 9983285 : 11364674);
      s(0, 1.35, -2.35, 4.8, 2.9, 0.26, m),
        s(0, 2.58, 2.35, 4.9, 0.57, 0.26, m);
      for (let S of [-1, 1]) {
        s(S * 1.7, 1.25, 2.35, 1.47, 2.8, 0.28, m),
          s(S * 2.35, 1.35, 0, 0.25, 2.9, 4.7, m),
          s(S * 2.38, 2.63, 0, 0.28, 0.22, 4.9, a),
          s(S * 2.38, 1.38, 0, 0.29, 2.58, 0.16, a);
        for (let I of [-1, 1]) {
          let x = I * 1.17;
          s(S * 2.49, 1.59, x, 0.12, 1.2, 1.15, c),
            s(S * 2.56, 1.59, x, 0.06, 0.93, 0.88, 16761692),
            s(S * 2.61, 1.59, x, 0.08, 0.96, 0.08, a),
            s(S * 2.61, 1.59, x, 0.08, 0.09, 0.96, a),
            s(S * 2.53, 0.99, x, 0.32, 0.13, 1.38, a);
          for (let R of [-1, 1])
            s(S * 2.52, 1.63, x + R * 0.71, 0.14, 1.04, 0.27, y);
          o(
            [-2.45, 2.7, I * 2.35],
            [2.45, 2.7, I * 2.35],
            [0, 4.85, I * 2.35],
            m,
          ),
            s(S * 2.35, 1.4, I * 2.35, 0.32, 3, 0.32, a),
            s(0, 2.65, I * 2.44, 5.1, 0.24, 0.22, a),
            s(0, 3.61, I * 2.42, 0.88, 0.88, 0.12, c, ro / 4),
            s(0, 3.61, I * 2.5, 0.6, 0.6, 0.08, 16759893, ro / 4);
        }
        s(S * 0.99, 1.16, 2.36, 0.18, 2.49, 0.38, a),
          s(S * 1.71, 1.53, 2.5, 0.87, 1, 0.16, c),
          s(S * 1.71, 1.53, 2.6, 0.68, 0.8, 0.09, 16764778),
          s(S * 1.71, 1.53, 2.67, 0.07, 0.87, 0.06, a),
          s(S * 1.71, 1.53, 2.67, 0.8, 0.07, 0.06, a),
          s(S * 2.38, 0.24, 0, 0.35, 0.53, 4.88, h),
          s(S * 1.46, 3.65, 0, 4.02, 0.21, 6.18, y, -S * 0.735);
        for (let I = 0; I < 6; I++)
          s(
            S * (0.25 + I * 0.51),
            4.9 - I * 0.46,
            0,
            0.18,
            0.16,
            6.25,
            new Ae(y).multiplyScalar(1.25),
            -S * 0.735,
          );
        for (let I of [-3.08, 3.08])
          s(S * 1.46, 3.65, I, 4.12, 0.23, 0.16, a, -S * 0.735);
      }
      s(0, 5.02, 0, 0.32, 0.32, 6.4, c, ro / 4),
        s(0, 2.3, 2.45, 2.24, 0.23, 0.43, a),
        s(1.3, 4.1, -1, 0.6, 2.1, 0.64, h),
        s(1.3, 5.14, -1, 0.77, 0.19, 0.82, c);
      for (let S = g; S < t.length; S++)
        t[S].rotateY((d * ro) / 2).translate(u, 0, f);
    }
  else if (i >= 2) {
    let u = i === 3,
      f;
    for (let d = -13; d <= 13; d++) {
      let S = function (I, x, R, M, T) {
          o(I, x, R, T), o(R, x, M, new Ae(T).multiplyScalar(0.93));
        },
        g = Math.max(0, Math.min(1, (Bh(d) - 5) / 11)),
        y = -(u ? 5 : 2) * (1 - g * g * (3 - 2 * g)),
        m = u ? Yu(Bh(d)) : 2.78,
        p = [];
      for (let I = 0; I <= 12; I++) {
        let x = (I * ro) / 12,
          R = u ? 1 : 0.97 + n() * 0.09;
        p.push([
          pf(x) * m * R,
          y + (I === 0 || I === 12 ? -0.5 : 1.85 + J0(x) * 2.73 * R),
          d,
        ]);
      }
      for (let I = 12; I >= 0; I--) {
        let x = (I * ro) / 12,
          R = 0.88 + n() * 0.19;
        p.push([
          pf(x) * 7 * R,
          I === 0 || I === 12
            ? y - 0.78
            : 1 + J0(x) * R * (7 + e * 0.52 + pf(0.31 * d)),
          d,
        ]);
      }
      for (let I = 0; I < 12; I++) {
        if (f) {
          let x = new Ae(u ? 5261157 : 4276310).multiplyScalar(
            0.68 + n() * 0.45,
          );
          S(f[I], f[I + 1], p[I], p[I + 1], x);
          let R = 13 + I;
          S(
            f[R],
            f[R + 1],
            p[R],
            p[R + 1],
            new Ae(I > 3 && I < 9 ? 7567755 : 6578548).multiplyScalar(
              0.72 + n() * 0.47,
            ),
          );
        }
        Bh(d) === 13 &&
          S(p[I], p[I + 1], p[25 - I], p[24 - I], I % 2 ? 7828358 : 6776184);
      }
      if (u && [0, 7, 12].includes(Bh(d)))
        for (let I = 0; I < 12; I++) {
          let x = p[I],
            R = p[I + 1];
          s(
            (x[0] + R[0]) / 2,
            (x[1] + R[1]) / 2,
            d,
            Math.hypot(R[1] - x[1], R[0] - x[0]) + 0.05,
            0.32,
            0.47,
            I === 5 || I === 6 ? l : h,
            Math.atan2(R[1] - x[1], R[0] - x[0]),
          );
        }
      f = p;
    }
  }
  return P0(t);
}
function B0(i) {
  let e = new Map(),
    t = new Map(),
    n = new ri({ vertexColors: !0, side: zt }),
    r = new un();
  i.add(r);
  let s = "";
  function o(a, c, h) {
    let l = [Math.floor(a / 24), Math.floor(c / 24), h].join();
    if (l === s) return;
    s = l;
    let u = new Set();
    for (let f of ba(a, c, h + 45)) {
      if (f.kind === 1 || (u.add(f.id), t.has(f.id))) continue;
      let d = f.kind * 3 + f.variant;
      e.has(d) || e.set(d, vb(f.kind, f.variant));
      let g = new It(e.get(d), n);
      g.position.set(f.x, f.y, f.z),
        (g.castShadow = g.receiveShadow = !0),
        r.add(g),
        g.updateMatrixWorld(),
        t.set(f.id, g);
    }
    for (let [f, d] of t) u.has(f) || (r.remove(d), t.delete(f));
  }
  return { group: r, update: o };
}
function H0(i) {
  let e = i + 1,
    t = [];
  for (let n = 0; n < i; n += 2)
    for (let r = 0; r < i; r += 2) {
      let s = n * e + r,
        o = s + 2 * e,
        a = o + 2,
        c = s + 2;
      if (r && n && r + 2 < i && n + 2 < i) {
        t.push(s, o, c, c, o, a);
        continue;
      }
      let h = [s];
      r || h.push(s + e),
        h.push(o),
        n + 2 === i && h.push(o + 1),
        h.push(a),
        r + 2 === i && h.push(c + e),
        h.push(c),
        n || h.push(s + 1);
      for (let l = 0; l < h.length; l++)
        t.push(s + e + 1, h[l], h[(l + 1) % h.length]);
    }
  return Uint32Array.from(t);
}
var nv = Math.PI / 180,
  iv = 180 / Math.PI;
function Wn(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function j0(i, e) {
  return ((i % e) + e) % e;
}
function Hh(i, e, t) {
  return (1 - t) * i + t * e;
}
var D0 = "",
  xi = "srgb",
  mf = "srgb-linear",
  gf = "linear",
  jh = "srgb";
var aa = class i {
    constructor(e, t, n, r, s, o, a, c, h) {
      (i.prototype.isMatrix3 = !0),
        (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
        e !== void 0 && this.set(e, t, n, r, s, o, a, c, h);
    }
    set(e, t, n, r, s, o, a, c, h) {
      let l = this.elements;
      return (
        (l[0] = e),
        (l[1] = r),
        (l[2] = a),
        (l[3] = t),
        (l[4] = s),
        (l[5] = c),
        (l[6] = n),
        (l[7] = o),
        (l[8] = h),
        this
      );
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(e) {
      let t = this.elements,
        n = e.elements;
      return (
        (t[0] = n[0]),
        (t[1] = n[1]),
        (t[2] = n[2]),
        (t[3] = n[3]),
        (t[4] = n[4]),
        (t[5] = n[5]),
        (t[6] = n[6]),
        (t[7] = n[7]),
        (t[8] = n[8]),
        this
      );
    }
    extractBasis(e, t, n) {
      return (
        e.setFromMatrix3Column(this, 0),
        t.setFromMatrix3Column(this, 1),
        n.setFromMatrix3Column(this, 2),
        this
      );
    }
    setFromMatrix4(e) {
      let t = e.elements;
      return (
        this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this
      );
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let n = e.elements,
        r = t.elements,
        s = this.elements,
        o = n[0],
        a = n[3],
        c = n[6],
        h = n[1],
        l = n[4],
        u = n[7],
        f = n[2],
        d = n[5],
        g = n[8],
        y = r[0],
        m = r[3],
        p = r[6],
        S = r[1],
        I = r[4],
        x = r[7],
        R = r[2],
        M = r[5],
        T = r[8];
      return (
        (s[0] = o * y + a * S + c * R),
        (s[3] = o * m + a * I + c * M),
        (s[6] = o * p + a * x + c * T),
        (s[1] = h * y + l * S + u * R),
        (s[4] = h * m + l * I + u * M),
        (s[7] = h * p + l * x + u * T),
        (s[2] = f * y + d * S + g * R),
        (s[5] = f * m + d * I + g * M),
        (s[8] = f * p + d * x + g * T),
        this
      );
    }
    multiplyScalar(e) {
      let t = this.elements;
      return (
        (t[0] *= e),
        (t[3] *= e),
        (t[6] *= e),
        (t[1] *= e),
        (t[4] *= e),
        (t[7] *= e),
        (t[2] *= e),
        (t[5] *= e),
        (t[8] *= e),
        this
      );
    }
    determinant() {
      let e = this.elements,
        t = e[0],
        n = e[1],
        r = e[2],
        s = e[3],
        o = e[4],
        a = e[5],
        c = e[6],
        h = e[7],
        l = e[8];
      return (
        t * o * l - t * a * h - n * s * l + n * a * c + r * s * h - r * o * c
      );
    }
    invert() {
      let e = this.elements,
        t = e[0],
        n = e[1],
        r = e[2],
        s = e[3],
        o = e[4],
        a = e[5],
        c = e[6],
        h = e[7],
        l = e[8],
        u = l * o - a * h,
        f = a * c - l * s,
        d = h * s - o * c,
        g = t * u + n * f + r * d;
      if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let y = 1 / g;
      return (
        (e[0] = u * y),
        (e[1] = (r * h - l * n) * y),
        (e[2] = (a * n - r * o) * y),
        (e[3] = f * y),
        (e[4] = (l * t - r * c) * y),
        (e[5] = (r * s - a * t) * y),
        (e[6] = d * y),
        (e[7] = (n * c - h * t) * y),
        (e[8] = (o * t - n * s) * y),
        this
      );
    }
    transpose() {
      let e,
        t = this.elements;
      return (
        (e = t[1]),
        (t[1] = t[3]),
        (t[3] = e),
        (e = t[2]),
        (t[2] = t[6]),
        (t[6] = e),
        (e = t[5]),
        (t[5] = t[7]),
        (t[7] = e),
        this
      );
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      let t = this.elements;
      return (
        (e[0] = t[0]),
        (e[1] = t[3]),
        (e[2] = t[6]),
        (e[3] = t[1]),
        (e[4] = t[4]),
        (e[5] = t[7]),
        (e[6] = t[2]),
        (e[7] = t[5]),
        (e[8] = t[8]),
        this
      );
    }
    setUvTransform(e, t, n, r, s, o, a) {
      let c = Math.cos(s),
        h = Math.sin(s);
      return (
        this.set(
          n * c,
          n * h,
          -n * (c * o + h * a) + o + e,
          -r * h,
          r * c,
          -r * (-h * o + c * a) + a + t,
          0,
          0,
          1,
        ),
        this
      );
    }
    scale(e, t) {
      return this.premultiply(xf.makeScale(e, t)), this;
    }
    rotate(e) {
      return this.premultiply(xf.makeRotation(-e)), this;
    }
    translate(e, t) {
      return this.premultiply(xf.makeTranslation(e, t)), this;
    }
    makeTranslation(e, t) {
      return (
        e.isVector2
          ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1)
          : this.set(1, 0, e, 0, 1, t, 0, 0, 1),
        this
      );
    }
    makeRotation(e) {
      let t = Math.cos(e),
        n = Math.sin(e);
      return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
    }
    makeScale(e, t) {
      return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
    }
    equals(e) {
      let t = this.elements,
        n = e.elements;
      for (let r = 0; r < 9; r++) if (t[r] !== n[r]) return !1;
      return !0;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.elements;
      return (
        (e[t] = n[0]),
        (e[t + 1] = n[1]),
        (e[t + 2] = n[2]),
        (e[t + 3] = n[3]),
        (e[t + 4] = n[4]),
        (e[t + 5] = n[5]),
        (e[t + 6] = n[6]),
        (e[t + 7] = n[7]),
        (e[t + 8] = n[8]),
        e
      );
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  },
  xf = new aa();
var Q0 = new aa().set(
    0.4123908,
    0.3575843,
    0.1804808,
    0.212639,
    0.7151687,
    0.0721923,
    0.0193308,
    0.1191948,
    0.9505322,
  ),
  _0 = new aa().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715,
  );
function Ab() {
  let i = {
      enabled: !0,
      workingColorSpace: mf,
      spaces: {},
      convert: function (r, s, o) {
        return (
          this.enabled === !1 ||
            s === o ||
            !s ||
            !o ||
            (this.spaces[s].transfer === jh &&
              ((r.r = so(r.r)), (r.g = so(r.g)), (r.b = so(r.b))),
            this.spaces[s].primaries !== this.spaces[o].primaries &&
              (r.applyMatrix3(this.spaces[s].toXYZ),
              r.applyMatrix3(this.spaces[o].fromXYZ)),
            this.spaces[o].transfer === jh &&
              ((r.r = oo(r.r)), (r.g = oo(r.g)), (r.b = oo(r.b)))),
          r
        );
      },
      fromWorkingColorSpace: function (r, s) {
        return this.convert(r, this.workingColorSpace, s);
      },
      toWorkingColorSpace: function (r, s) {
        return this.convert(r, s, this.workingColorSpace);
      },
      getPrimaries: function (r) {
        return this.spaces[r].primaries;
      },
      getTransfer: function (r) {
        return r === D0 ? gf : this.spaces[r].transfer;
      },
      getLuminanceCoefficients: function (r, s = this.workingColorSpace) {
        return r.fromArray(this.spaces[s].luminanceCoefficients);
      },
      define: function (r) {
        Object.assign(this.spaces, r);
      },
      _getMatrix: function (r, s, o) {
        return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ);
      },
      _getDrawingBufferColorSpace: function (r) {
        return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (r = this.workingColorSpace) {
        return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
      },
    },
    e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    t = [0.2126, 0.7152, 0.0722],
    n = [0.3127, 0.329];
  return (
    i.define({
      [mf]: {
        primaries: e,
        whitePoint: n,
        transfer: gf,
        toXYZ: Q0,
        fromXYZ: _0,
        luminanceCoefficients: t,
        workingColorSpaceConfig: { unpackColorSpace: xi },
        outputColorSpaceConfig: { drawingBufferColorSpace: xi },
      },
      [xi]: {
        primaries: e,
        whitePoint: n,
        transfer: jh,
        toXYZ: Q0,
        fromXYZ: _0,
        luminanceCoefficients: t,
        outputColorSpaceConfig: { drawingBufferColorSpace: xi },
      },
    }),
    i
  );
}
var Vi = Ab();
function so(i) {
  return i < 0.04045
    ? i * 0.0773993808
    : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function oo(i) {
  return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
var $0 = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  fs = { h: 0, s: 0, l: 0 },
  Dh = { h: 0, s: 0, l: 0 };
function yf(i, e, t) {
  return (
    t < 0 && (t += 1),
    t > 1 && (t -= 1),
    t < 1 / 6
      ? i + (e - i) * 6 * t
      : t < 1 / 2
        ? e
        : t < 2 / 3
          ? i + (e - i) * 6 * (2 / 3 - t)
          : i
  );
}
var si = class {
    constructor(e, t, n) {
      return (
        (this.isColor = !0),
        (this.r = 1),
        (this.g = 1),
        (this.b = 1),
        this.set(e, t, n)
      );
    }
    set(e, t, n) {
      if (t === void 0 && n === void 0) {
        let r = e;
        r && r.isColor
          ? this.copy(r)
          : typeof r == "number"
            ? this.setHex(r)
            : typeof r == "string" && this.setStyle(r);
      } else this.setRGB(e, t, n);
      return this;
    }
    setScalar(e) {
      return (this.r = e), (this.g = e), (this.b = e), this;
    }
    setHex(e, t = xi) {
      return (
        (e = Math.floor(e)),
        (this.r = ((e >> 16) & 255) / 255),
        (this.g = ((e >> 8) & 255) / 255),
        (this.b = (e & 255) / 255),
        Vi.toWorkingColorSpace(this, t),
        this
      );
    }
    setRGB(e, t, n, r = Vi.workingColorSpace) {
      return (
        (this.r = e),
        (this.g = t),
        (this.b = n),
        Vi.toWorkingColorSpace(this, r),
        this
      );
    }
    setHSL(e, t, n, r = Vi.workingColorSpace) {
      if (((e = j0(e, 1)), (t = Wn(t, 0, 1)), (n = Wn(n, 0, 1)), t === 0))
        this.r = this.g = this.b = n;
      else {
        let s = n <= 0.5 ? n * (1 + t) : n + t - n * t,
          o = 2 * n - s;
        (this.r = yf(o, s, e + 1 / 3)),
          (this.g = yf(o, s, e)),
          (this.b = yf(o, s, e - 1 / 3));
      }
      return Vi.toWorkingColorSpace(this, r), this;
    }
    setStyle(e, t = xi) {
      function n(s) {
        s !== void 0 &&
          parseFloat(s) < 1 &&
          console.warn(
            "THREE.Color: Alpha component of " + e + " will be ignored.",
          );
      }
      let r;
      if ((r = /^(\w+)\(([^\)]*)\)/.exec(e))) {
        let s,
          o = r[1],
          a = r[2];
        switch (o) {
          case "rgb":
          case "rgba":
            if (
              (s =
                /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                  a,
                ))
            )
              return (
                n(s[4]),
                this.setRGB(
                  Math.min(255, parseInt(s[1], 10)) / 255,
                  Math.min(255, parseInt(s[2], 10)) / 255,
                  Math.min(255, parseInt(s[3], 10)) / 255,
                  t,
                )
              );
            if (
              (s =
                /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                  a,
                ))
            )
              return (
                n(s[4]),
                this.setRGB(
                  Math.min(100, parseInt(s[1], 10)) / 100,
                  Math.min(100, parseInt(s[2], 10)) / 100,
                  Math.min(100, parseInt(s[3], 10)) / 100,
                  t,
                )
              );
            break;
          case "hsl":
          case "hsla":
            if (
              (s =
                /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                  a,
                ))
            )
              return (
                n(s[4]),
                this.setHSL(
                  parseFloat(s[1]) / 360,
                  parseFloat(s[2]) / 100,
                  parseFloat(s[3]) / 100,
                  t,
                )
              );
            break;
          default:
            console.warn("THREE.Color: Unknown color model " + e);
        }
      } else if ((r = /^\#([A-Fa-f\d]+)$/.exec(e))) {
        let s = r[1],
          o = s.length;
        if (o === 3)
          return this.setRGB(
            parseInt(s.charAt(0), 16) / 15,
            parseInt(s.charAt(1), 16) / 15,
            parseInt(s.charAt(2), 16) / 15,
            t,
          );
        if (o === 6) return this.setHex(parseInt(s, 16), t);
        console.warn("THREE.Color: Invalid hex color " + e);
      } else if (e && e.length > 0) return this.setColorName(e, t);
      return this;
    }
    setColorName(e, t = xi) {
      let n = $0[e.toLowerCase()];
      return (
        n !== void 0
          ? this.setHex(n, t)
          : console.warn("THREE.Color: Unknown color " + e),
        this
      );
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return (this.r = e.r), (this.g = e.g), (this.b = e.b), this;
    }
    copySRGBToLinear(e) {
      return (this.r = so(e.r)), (this.g = so(e.g)), (this.b = so(e.b)), this;
    }
    copyLinearToSRGB(e) {
      return (this.r = oo(e.r)), (this.g = oo(e.g)), (this.b = oo(e.b)), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(e = xi) {
      return (
        Vi.fromWorkingColorSpace(Yn.copy(this), e),
        Math.round(Wn(Yn.r * 255, 0, 255)) * 65536 +
          Math.round(Wn(Yn.g * 255, 0, 255)) * 256 +
          Math.round(Wn(Yn.b * 255, 0, 255))
      );
    }
    getHexString(e = xi) {
      return ("000000" + this.getHex(e).toString(16)).slice(-6);
    }
    getHSL(e, t = Vi.workingColorSpace) {
      Vi.fromWorkingColorSpace(Yn.copy(this), t);
      let n = Yn.r,
        r = Yn.g,
        s = Yn.b,
        o = Math.max(n, r, s),
        a = Math.min(n, r, s),
        c,
        h,
        l = (a + o) / 2;
      if (a === o) (c = 0), (h = 0);
      else {
        let u = o - a;
        switch (((h = l <= 0.5 ? u / (o + a) : u / (2 - o - a)), o)) {
          case n:
            c = (r - s) / u + (r < s ? 6 : 0);
            break;
          case r:
            c = (s - n) / u + 2;
            break;
          case s:
            c = (n - r) / u + 4;
            break;
        }
        c /= 6;
      }
      return (e.h = c), (e.s = h), (e.l = l), e;
    }
    getRGB(e, t = Vi.workingColorSpace) {
      return (
        Vi.fromWorkingColorSpace(Yn.copy(this), t),
        (e.r = Yn.r),
        (e.g = Yn.g),
        (e.b = Yn.b),
        e
      );
    }
    getStyle(e = xi) {
      Vi.fromWorkingColorSpace(Yn.copy(this), e);
      let t = Yn.r,
        n = Yn.g,
        r = Yn.b;
      return e !== xi
        ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`
        : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
    }
    offsetHSL(e, t, n) {
      return this.getHSL(fs), this.setHSL(fs.h + e, fs.s + t, fs.l + n);
    }
    add(e) {
      return (this.r += e.r), (this.g += e.g), (this.b += e.b), this;
    }
    addColors(e, t) {
      return (
        (this.r = e.r + t.r), (this.g = e.g + t.g), (this.b = e.b + t.b), this
      );
    }
    addScalar(e) {
      return (this.r += e), (this.g += e), (this.b += e), this;
    }
    sub(e) {
      return (
        (this.r = Math.max(0, this.r - e.r)),
        (this.g = Math.max(0, this.g - e.g)),
        (this.b = Math.max(0, this.b - e.b)),
        this
      );
    }
    multiply(e) {
      return (this.r *= e.r), (this.g *= e.g), (this.b *= e.b), this;
    }
    multiplyScalar(e) {
      return (this.r *= e), (this.g *= e), (this.b *= e), this;
    }
    lerp(e, t) {
      return (
        (this.r += (e.r - this.r) * t),
        (this.g += (e.g - this.g) * t),
        (this.b += (e.b - this.b) * t),
        this
      );
    }
    lerpColors(e, t, n) {
      return (
        (this.r = e.r + (t.r - e.r) * n),
        (this.g = e.g + (t.g - e.g) * n),
        (this.b = e.b + (t.b - e.b) * n),
        this
      );
    }
    lerpHSL(e, t) {
      this.getHSL(fs), e.getHSL(Dh);
      let n = Hh(fs.h, Dh.h, t),
        r = Hh(fs.s, Dh.s, t),
        s = Hh(fs.l, Dh.l, t);
      return this.setHSL(n, r, s), this;
    }
    setFromVector3(e) {
      return (this.r = e.x), (this.g = e.y), (this.b = e.z), this;
    }
    applyMatrix3(e) {
      let t = this.r,
        n = this.g,
        r = this.b,
        s = e.elements;
      return (
        (this.r = s[0] * t + s[3] * n + s[6] * r),
        (this.g = s[1] * t + s[4] * n + s[7] * r),
        (this.b = s[2] * t + s[5] * n + s[8] * r),
        this
      );
    }
    equals(e) {
      return e.r === this.r && e.g === this.g && e.b === this.b;
    }
    fromArray(e, t = 0) {
      return (this.r = e[t]), (this.g = e[t + 1]), (this.b = e[t + 2]), this;
    }
    toArray(e = [], t = 0) {
      return (e[t] = this.r), (e[t + 1] = this.g), (e[t + 2] = this.b), e;
    }
    fromBufferAttribute(e, t) {
      return (
        (this.r = e.getX(t)), (this.g = e.getY(t)), (this.b = e.getZ(t)), this
      );
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  },
  Yn = new si();
si.NAMES = $0;
var Qh = class {
  constructor(e = 0, t = 0, n = 0, r = 1) {
    (this.isQuaternion = !0),
      (this._x = e),
      (this._y = t),
      (this._z = n),
      (this._w = r);
  }
  static slerpFlat(e, t, n, r, s, o, a) {
    let c = n[r + 0],
      h = n[r + 1],
      l = n[r + 2],
      u = n[r + 3],
      f = s[o + 0],
      d = s[o + 1],
      g = s[o + 2],
      y = s[o + 3];
    if (a === 0) {
      (e[t + 0] = c), (e[t + 1] = h), (e[t + 2] = l), (e[t + 3] = u);
      return;
    }
    if (a === 1) {
      (e[t + 0] = f), (e[t + 1] = d), (e[t + 2] = g), (e[t + 3] = y);
      return;
    }
    if (u !== y || c !== f || h !== d || l !== g) {
      let m = 1 - a,
        p = c * f + h * d + l * g + u * y,
        S = p >= 0 ? 1 : -1,
        I = 1 - p * p;
      if (I > Number.EPSILON) {
        let R = Math.sqrt(I),
          M = Math.atan2(R, p * S);
        (m = Math.sin(m * M) / R), (a = Math.sin(a * M) / R);
      }
      let x = a * S;
      if (
        ((c = c * m + f * x),
        (h = h * m + d * x),
        (l = l * m + g * x),
        (u = u * m + y * x),
        m === 1 - a)
      ) {
        let R = 1 / Math.sqrt(c * c + h * h + l * l + u * u);
        (c *= R), (h *= R), (l *= R), (u *= R);
      }
    }
    (e[t] = c), (e[t + 1] = h), (e[t + 2] = l), (e[t + 3] = u);
  }
  static multiplyQuaternionsFlat(e, t, n, r, s, o) {
    let a = n[r],
      c = n[r + 1],
      h = n[r + 2],
      l = n[r + 3],
      u = s[o],
      f = s[o + 1],
      d = s[o + 2],
      g = s[o + 3];
    return (
      (e[t] = a * g + l * u + c * d - h * f),
      (e[t + 1] = c * g + l * f + h * u - a * d),
      (e[t + 2] = h * g + l * d + a * f - c * u),
      (e[t + 3] = l * g - a * u - c * f - h * d),
      e
    );
  }
  get x() {
    return this._x;
  }
  set x(e) {
    (this._x = e), this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    (this._y = e), this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    (this._z = e), this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    (this._w = e), this._onChangeCallback();
  }
  set(e, t, n, r) {
    return (
      (this._x = e),
      (this._y = t),
      (this._z = n),
      (this._w = r),
      this._onChangeCallback(),
      this
    );
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return (
      (this._x = e.x),
      (this._y = e.y),
      (this._z = e.z),
      (this._w = e.w),
      this._onChangeCallback(),
      this
    );
  }
  setFromEuler(e, t = !0) {
    let n = e._x,
      r = e._y,
      s = e._z,
      o = e._order,
      a = Math.cos,
      c = Math.sin,
      h = a(n / 2),
      l = a(r / 2),
      u = a(s / 2),
      f = c(n / 2),
      d = c(r / 2),
      g = c(s / 2);
    switch (o) {
      case "XYZ":
        (this._x = f * l * u + h * d * g),
          (this._y = h * d * u - f * l * g),
          (this._z = h * l * g + f * d * u),
          (this._w = h * l * u - f * d * g);
        break;
      case "YXZ":
        (this._x = f * l * u + h * d * g),
          (this._y = h * d * u - f * l * g),
          (this._z = h * l * g - f * d * u),
          (this._w = h * l * u + f * d * g);
        break;
      case "ZXY":
        (this._x = f * l * u - h * d * g),
          (this._y = h * d * u + f * l * g),
          (this._z = h * l * g + f * d * u),
          (this._w = h * l * u - f * d * g);
        break;
      case "ZYX":
        (this._x = f * l * u - h * d * g),
          (this._y = h * d * u + f * l * g),
          (this._z = h * l * g - f * d * u),
          (this._w = h * l * u + f * d * g);
        break;
      case "YZX":
        (this._x = f * l * u + h * d * g),
          (this._y = h * d * u + f * l * g),
          (this._z = h * l * g - f * d * u),
          (this._w = h * l * u - f * d * g);
        break;
      case "XZY":
        (this._x = f * l * u - h * d * g),
          (this._y = h * d * u - f * l * g),
          (this._z = h * l * g + f * d * u),
          (this._w = h * l * u + f * d * g);
        break;
      default:
        console.warn(
          "THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
            o,
        );
    }
    return t === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    let n = t / 2,
      r = Math.sin(n);
    return (
      (this._x = e.x * r),
      (this._y = e.y * r),
      (this._z = e.z * r),
      (this._w = Math.cos(n)),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(e) {
    let t = e.elements,
      n = t[0],
      r = t[4],
      s = t[8],
      o = t[1],
      a = t[5],
      c = t[9],
      h = t[2],
      l = t[6],
      u = t[10],
      f = n + a + u;
    if (f > 0) {
      let d = 0.5 / Math.sqrt(f + 1);
      (this._w = 0.25 / d),
        (this._x = (l - c) * d),
        (this._y = (s - h) * d),
        (this._z = (o - r) * d);
    } else if (n > a && n > u) {
      let d = 2 * Math.sqrt(1 + n - a - u);
      (this._w = (l - c) / d),
        (this._x = 0.25 * d),
        (this._y = (r + o) / d),
        (this._z = (s + h) / d);
    } else if (a > u) {
      let d = 2 * Math.sqrt(1 + a - n - u);
      (this._w = (s - h) / d),
        (this._x = (r + o) / d),
        (this._y = 0.25 * d),
        (this._z = (c + l) / d);
    } else {
      let d = 2 * Math.sqrt(1 + u - n - a);
      (this._w = (o - r) / d),
        (this._x = (s + h) / d),
        (this._y = (c + l) / d),
        (this._z = 0.25 * d);
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return (
      n < Number.EPSILON
        ? ((n = 0),
          Math.abs(e.x) > Math.abs(e.z)
            ? ((this._x = -e.y), (this._y = e.x), (this._z = 0), (this._w = n))
            : ((this._x = 0), (this._y = -e.z), (this._z = e.y), (this._w = n)))
        : ((this._x = e.y * t.z - e.z * t.y),
          (this._y = e.z * t.x - e.x * t.z),
          (this._z = e.x * t.y - e.y * t.x),
          (this._w = n)),
      this.normalize()
    );
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Wn(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    let n = this.angleTo(e);
    if (n === 0) return this;
    let r = Math.min(1, t / n);
    return this.slerp(e, r), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return (
      (this._x *= -1),
      (this._y *= -1),
      (this._z *= -1),
      this._onChangeCallback(),
      this
    );
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return (
      this._x * this._x +
      this._y * this._y +
      this._z * this._z +
      this._w * this._w
    );
  }
  length() {
    return Math.sqrt(
      this._x * this._x +
        this._y * this._y +
        this._z * this._z +
        this._w * this._w,
    );
  }
  normalize() {
    let e = this.length();
    return (
      e === 0
        ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
        : ((e = 1 / e),
          (this._x = this._x * e),
          (this._y = this._y * e),
          (this._z = this._z * e),
          (this._w = this._w * e)),
      this._onChangeCallback(),
      this
    );
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    let n = e._x,
      r = e._y,
      s = e._z,
      o = e._w,
      a = t._x,
      c = t._y,
      h = t._z,
      l = t._w;
    return (
      (this._x = n * l + o * a + r * h - s * c),
      (this._y = r * l + o * c + s * a - n * h),
      (this._z = s * l + o * h + n * c - r * a),
      (this._w = o * l - n * a - r * c - s * h),
      this._onChangeCallback(),
      this
    );
  }
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    let n = this._x,
      r = this._y,
      s = this._z,
      o = this._w,
      a = o * e._w + n * e._x + r * e._y + s * e._z;
    if (
      (a < 0
        ? ((this._w = -e._w),
          (this._x = -e._x),
          (this._y = -e._y),
          (this._z = -e._z),
          (a = -a))
        : this.copy(e),
      a >= 1)
    )
      return (this._w = o), (this._x = n), (this._y = r), (this._z = s), this;
    let c = 1 - a * a;
    if (c <= Number.EPSILON) {
      let d = 1 - t;
      return (
        (this._w = d * o + t * this._w),
        (this._x = d * n + t * this._x),
        (this._y = d * r + t * this._y),
        (this._z = d * s + t * this._z),
        this.normalize(),
        this
      );
    }
    let h = Math.sqrt(c),
      l = Math.atan2(h, a),
      u = Math.sin((1 - t) * l) / h,
      f = Math.sin(t * l) / h;
    return (
      (this._w = o * u + this._w * f),
      (this._x = n * u + this._x * f),
      (this._y = r * u + this._y * f),
      (this._z = s * u + this._z * f),
      this._onChangeCallback(),
      this
    );
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    let e = 2 * Math.PI * Math.random(),
      t = 2 * Math.PI * Math.random(),
      n = Math.random(),
      r = Math.sqrt(1 - n),
      s = Math.sqrt(n);
    return this.set(
      r * Math.sin(e),
      r * Math.cos(e),
      s * Math.sin(t),
      s * Math.cos(t),
    );
  }
  equals(e) {
    return (
      e._x === this._x &&
      e._y === this._y &&
      e._z === this._z &&
      e._w === this._w
    );
  }
  fromArray(e, t = 0) {
    return (
      (this._x = e[t]),
      (this._y = e[t + 1]),
      (this._z = e[t + 2]),
      (this._w = e[t + 3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(e = [], t = 0) {
    return (
      (e[t] = this._x),
      (e[t + 1] = this._y),
      (e[t + 2] = this._z),
      (e[t + 3] = this._w),
      e
    );
  }
  fromBufferAttribute(e, t) {
    return (
      (this._x = e.getX(t)),
      (this._y = e.getY(t)),
      (this._z = e.getZ(t)),
      (this._w = e.getW(t)),
      this._onChangeCallback(),
      this
    );
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return (this._onChangeCallback = e), this;
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
};
var Vl = class i {
    constructor(e = 0, t = 0, n = 0) {
      (i.prototype.isVector3 = !0), (this.x = e), (this.y = t), (this.z = n);
    }
    set(e, t, n) {
      return (
        n === void 0 && (n = this.z),
        (this.x = e),
        (this.y = t),
        (this.z = n),
        this
      );
    }
    setScalar(e) {
      return (this.x = e), (this.y = e), (this.z = e), this;
    }
    setX(e) {
      return (this.x = e), this;
    }
    setY(e) {
      return (this.y = e), this;
    }
    setZ(e) {
      return (this.z = e), this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(e) {
      return (this.x = e.x), (this.y = e.y), (this.z = e.z), this;
    }
    add(e) {
      return (this.x += e.x), (this.y += e.y), (this.z += e.z), this;
    }
    addScalar(e) {
      return (this.x += e), (this.y += e), (this.z += e), this;
    }
    addVectors(e, t) {
      return (
        (this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), this
      );
    }
    addScaledVector(e, t) {
      return (
        (this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), this
      );
    }
    sub(e) {
      return (this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this;
    }
    subScalar(e) {
      return (this.x -= e), (this.y -= e), (this.z -= e), this;
    }
    subVectors(e, t) {
      return (
        (this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), this
      );
    }
    multiply(e) {
      return (this.x *= e.x), (this.y *= e.y), (this.z *= e.z), this;
    }
    multiplyScalar(e) {
      return (this.x *= e), (this.y *= e), (this.z *= e), this;
    }
    multiplyVectors(e, t) {
      return (
        (this.x = e.x * t.x), (this.y = e.y * t.y), (this.z = e.z * t.z), this
      );
    }
    applyEuler(e) {
      return this.applyQuaternion(e1.setFromEuler(e));
    }
    applyAxisAngle(e, t) {
      return this.applyQuaternion(e1.setFromAxisAngle(e, t));
    }
    applyMatrix3(e) {
      let t = this.x,
        n = this.y,
        r = this.z,
        s = e.elements;
      return (
        (this.x = s[0] * t + s[3] * n + s[6] * r),
        (this.y = s[1] * t + s[4] * n + s[7] * r),
        (this.z = s[2] * t + s[5] * n + s[8] * r),
        this
      );
    }
    applyNormalMatrix(e) {
      return this.applyMatrix3(e).normalize();
    }
    applyMatrix4(e) {
      let t = this.x,
        n = this.y,
        r = this.z,
        s = e.elements,
        o = 1 / (s[3] * t + s[7] * n + s[11] * r + s[15]);
      return (
        (this.x = (s[0] * t + s[4] * n + s[8] * r + s[12]) * o),
        (this.y = (s[1] * t + s[5] * n + s[9] * r + s[13]) * o),
        (this.z = (s[2] * t + s[6] * n + s[10] * r + s[14]) * o),
        this
      );
    }
    applyQuaternion(e) {
      let t = this.x,
        n = this.y,
        r = this.z,
        s = e.x,
        o = e.y,
        a = e.z,
        c = e.w,
        h = 2 * (o * r - a * n),
        l = 2 * (a * t - s * r),
        u = 2 * (s * n - o * t);
      return (
        (this.x = t + c * h + o * u - a * l),
        (this.y = n + c * l + a * h - s * u),
        (this.z = r + c * u + s * l - o * h),
        this
      );
    }
    project(e) {
      return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(
        e.projectionMatrix,
      );
    }
    unproject(e) {
      return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(
        e.matrixWorld,
      );
    }
    transformDirection(e) {
      let t = this.x,
        n = this.y,
        r = this.z,
        s = e.elements;
      return (
        (this.x = s[0] * t + s[4] * n + s[8] * r),
        (this.y = s[1] * t + s[5] * n + s[9] * r),
        (this.z = s[2] * t + s[6] * n + s[10] * r),
        this.normalize()
      );
    }
    divide(e) {
      return (this.x /= e.x), (this.y /= e.y), (this.z /= e.z), this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    min(e) {
      return (
        (this.x = Math.min(this.x, e.x)),
        (this.y = Math.min(this.y, e.y)),
        (this.z = Math.min(this.z, e.z)),
        this
      );
    }
    max(e) {
      return (
        (this.x = Math.max(this.x, e.x)),
        (this.y = Math.max(this.y, e.y)),
        (this.z = Math.max(this.z, e.z)),
        this
      );
    }
    clamp(e, t) {
      return (
        (this.x = Wn(this.x, e.x, t.x)),
        (this.y = Wn(this.y, e.y, t.y)),
        (this.z = Wn(this.z, e.z, t.z)),
        this
      );
    }
    clampScalar(e, t) {
      return (
        (this.x = Wn(this.x, e, t)),
        (this.y = Wn(this.y, e, t)),
        (this.z = Wn(this.z, e, t)),
        this
      );
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Wn(n, e, t));
    }
    floor() {
      return (
        (this.x = Math.floor(this.x)),
        (this.y = Math.floor(this.y)),
        (this.z = Math.floor(this.z)),
        this
      );
    }
    ceil() {
      return (
        (this.x = Math.ceil(this.x)),
        (this.y = Math.ceil(this.y)),
        (this.z = Math.ceil(this.z)),
        this
      );
    }
    round() {
      return (
        (this.x = Math.round(this.x)),
        (this.y = Math.round(this.y)),
        (this.z = Math.round(this.z)),
        this
      );
    }
    roundToZero() {
      return (
        (this.x = Math.trunc(this.x)),
        (this.y = Math.trunc(this.y)),
        (this.z = Math.trunc(this.z)),
        this
      );
    }
    negate() {
      return (this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return (
        (this.x += (e.x - this.x) * t),
        (this.y += (e.y - this.y) * t),
        (this.z += (e.z - this.z) * t),
        this
      );
    }
    lerpVectors(e, t, n) {
      return (
        (this.x = e.x + (t.x - e.x) * n),
        (this.y = e.y + (t.y - e.y) * n),
        (this.z = e.z + (t.z - e.z) * n),
        this
      );
    }
    cross(e) {
      return this.crossVectors(this, e);
    }
    crossVectors(e, t) {
      let n = e.x,
        r = e.y,
        s = e.z,
        o = t.x,
        a = t.y,
        c = t.z;
      return (
        (this.x = r * c - s * a),
        (this.y = s * o - n * c),
        (this.z = n * a - r * o),
        this
      );
    }
    projectOnVector(e) {
      let t = e.lengthSq();
      if (t === 0) return this.set(0, 0, 0);
      let n = e.dot(this) / t;
      return this.copy(e).multiplyScalar(n);
    }
    projectOnPlane(e) {
      return If.copy(this).projectOnVector(e), this.sub(If);
    }
    reflect(e) {
      return this.sub(If.copy(e).multiplyScalar(2 * this.dot(e)));
    }
    angleTo(e) {
      let t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      let n = this.dot(e) / t;
      return Math.acos(Wn(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x,
        n = this.y - e.y,
        r = this.z - e.z;
      return t * t + n * n + r * r;
    }
    manhattanDistanceTo(e) {
      return (
        Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z)
      );
    }
    setFromSpherical(e) {
      return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
    }
    setFromSphericalCoords(e, t, n) {
      let r = Math.sin(t) * e;
      return (
        (this.x = r * Math.sin(n)),
        (this.y = Math.cos(t) * e),
        (this.z = r * Math.cos(n)),
        this
      );
    }
    setFromCylindrical(e) {
      return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
    }
    setFromCylindricalCoords(e, t, n) {
      return (
        (this.x = e * Math.sin(t)),
        (this.y = n),
        (this.z = e * Math.cos(t)),
        this
      );
    }
    setFromMatrixPosition(e) {
      let t = e.elements;
      return (this.x = t[12]), (this.y = t[13]), (this.z = t[14]), this;
    }
    setFromMatrixScale(e) {
      let t = this.setFromMatrixColumn(e, 0).length(),
        n = this.setFromMatrixColumn(e, 1).length(),
        r = this.setFromMatrixColumn(e, 2).length();
      return (this.x = t), (this.y = n), (this.z = r), this;
    }
    setFromMatrixColumn(e, t) {
      return this.fromArray(e.elements, t * 4);
    }
    setFromMatrix3Column(e, t) {
      return this.fromArray(e.elements, t * 3);
    }
    setFromEuler(e) {
      return (this.x = e._x), (this.y = e._y), (this.z = e._z), this;
    }
    setFromColor(e) {
      return (this.x = e.r), (this.y = e.g), (this.z = e.b), this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z;
    }
    fromArray(e, t = 0) {
      return (this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), this;
    }
    toArray(e = [], t = 0) {
      return (e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), e;
    }
    fromBufferAttribute(e, t) {
      return (
        (this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), this
      );
    }
    random() {
      return (
        (this.x = Math.random()),
        (this.y = Math.random()),
        (this.z = Math.random()),
        this
      );
    }
    randomDirection() {
      let e = Math.random() * Math.PI * 2,
        t = Math.random() * 2 - 1,
        n = Math.sqrt(1 - t * t);
      return (
        (this.x = n * Math.cos(e)),
        (this.y = t),
        (this.z = n * Math.sin(e)),
        this
      );
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  },
  If = new Vl(),
  e1 = new Qh();
var { sin: Cf, cos: Mv, hypot: Sf } = Math,
  dt = 24,
  Nn = dt + 1,
  Dn = Nn * Nn,
  la = [5735489, 10069322, 9208113, 6383481, 9084079].map((i) => new si(i)),
  ca = [11979082, 12895084, 14068555, 9736333, 15399679].map((i) => new si(i)),
  Eb = new si(15005183),
  Vb = new si(15252601),
  t1 = new si(4276566),
  n1 = new si(12090701);
function i1(i, e) {
  let t = new Float32Array(Dn * 3),
    n = new Float32Array(Dn * 3),
    r = new Float32Array(Dn * 3),
    s = new si(),
    o = new si(),
    a = new Float32Array((Nn + 2) ** 2),
    c = Nn + 2;
  for (let g = -1; g <= Nn; g++)
    for (let y = -1; y <= Nn; y++)
      a[(g + 1) * c + y + 1] = Mt(i * dt + y, e * dt + g);
  let h = new si(),
    l = new Vl(),
    u = 0,
    f = 1 / 0,
    d = -1 / 0;
  for (let g = 0; g < Nn; g++)
    for (let y = 0; y < Nn; y++, u++) {
      let m = i * dt + y,
        p = e * dt + g,
        S = (g + 1) * c + y + 1,
        I = a[S],
        x = kn(m, p);
      (t[u * 3] = m),
        (t[u * 3 + 1] = I),
        (t[u * 3 + 2] = p),
        (f = Math.min(f, I)),
        (d = Math.max(d, I)),
        l.set(a[S - 1] - a[S + 1], 2, a[S - c] - a[S + c]).normalize(),
        l.toArray(r, u * 3);
      let R = Sf(m, p),
        M =
          0.42 +
          0.21 * Cf(0.64 * m + 0.34 * p) +
          0.16 * Cf(m * 0.43 - p * 0.58) +
          0.054 * Cf(32 * m + 21 * p),
        T = Op(m, p);
      if (T) {
        let [b, C, V, q] = T;
        s.copy(la[0]).lerp(la[2], C).lerp(la[3], b).lerp(la[1], V),
          o.copy(ca[0]).lerp(ca[2], C).lerp(ca[3], b).lerp(ca[1], V),
          h.copy(la[0]).lerp(ca[0], M).lerp(s.lerp(o, M), q);
      } else h.copy(la[R < 71 ? 0 : x]).lerp(ca[R < 71 ? 0 : x], M);
      h.lerp(Vb, 1 - Ze(Ye + 0.25, Ye + 1.17, I));
      let v = pn(m, p);
      if (v) {
        let b = Math.abs(m - v.x),
          C = Math.abs(p - v.z);
        v.kind >= 2
          ? h.lerp(t1, (1 - Ze(3, 6, b)) * (1 - Ze(10, 16, C)) * 0.94)
          : v.kind === 0 &&
            h.lerp(
              n1,
              (1 - Ze(0.6, 1.5 + 0.9 * M, Math.min(b, C))) *
                (1 - Ze(8, 15, Sf(b, C))) *
                0.86,
            );
      }
      h.lerp(Eb, Ir(m, p) * Math.pow(l.y, 3) * (0.74 + 0.24 * M)),
        m > 14 && m < 22 && p < 0 && p > -14 && h.lerp(t1, Ze(0, 3, -p)),
        R < 6 && h.lerp(n1, 1 - Ze(0.7, 2.3 + M * 0.72, Sf(m - 1.5, p - 1.4))),
        h.toArray(n, u * 3);
    }
  return { positions: t, colors: n, normals: r, lowest: f, highest: d };
}
function r1() {
  let i = new Map(),
    e = [],
    t = new Set(),
    n = null,
    r = !1;
  function s() {
    n?.terminate(), (n = null), i.clear(), (e = []);
  }
  function o() {
    !n || r || !e.length || ((r = !0), n.postMessage(e.shift()));
  }
  if (typeof Worker < "u") {
    let h;
    try {
      (h = URL.createObjectURL(
        new Blob(
          [
            '(()=>{var bt=[{id:"camp",name:"\\u041B\\u0430\\u0433\\u0435\\u0440\\u044C",x:1,z:1,y:0,detail:"\\u041A\\u043E\\u0441\\u0442\\u0451\\u0440, \\u043F\\u0430\\u043B\\u0430\\u0442\\u043A\\u0430 \\u0438 \\u043E\\u0437\\u0435\\u0440\\u043E \\u0443 \\u043F\\u043E\\u0434\\u043D\\u043E\\u0436\\u0438\\u044F \\u0433\\u043E\\u0440."},{id:"maples",name:"\\u0420\\u044B\\u0436\\u0430\\u044F \\u0440\\u043E\\u0449\\u0430",x:-126,z:14,y:2,detail:"\\u041A\\u043B\\u0451\\u043D\\u044B \\u0438 \\u043B\\u0438\\u0441\\u044B. \\u0412 \\u0441\\u0443\\u043D\\u0434\\u0443\\u043A\\u0435 \\u043B\\u0435\\u0436\\u0430\\u0442 \\u0434\\u043E\\u0441\\u043A\\u0438.",loot:"planks",amount:6},{id:"pass",name:"\\u041F\\u0435\\u0440\\u0435\\u0432\\u0430\\u043B",x:38,z:-161,y:22,detail:"\\u041A\\u0430\\u043C\\u0435\\u043D\\u0438\\u0441\\u0442\\u0430\\u044F \\u0442\\u0440\\u043E\\u043F\\u0430 \\u043A \\u0441\\u0435\\u0432\\u0435\\u0440\\u0443. \\u0412 \\u0441\\u0443\\u043D\\u0434\\u0443\\u043A\\u0435 \\u043A\\u0438\\u0440\\u043A\\u0430.",loot:"pick",amount:1},{id:"snow",name:"\\u0411\\u0435\\u043B\\u044B\\u0439 \\u0431\\u043E\\u0440",x:-44,z:-326,y:23,detail:"\\u0417\\u0430\\u0441\\u043D\\u0435\\u0436\\u0435\\u043D\\u043D\\u044B\\u0435 \\u0435\\u043B\\u0438 \\u0438 \\u0436\\u0438\\u043B\\u0430 \\u0431\\u0438\\u0440\\u044E\\u0437\\u044B. \\u0417\\u0430\\u043F\\u0430\\u0441 \\u0436\\u0430\\u0440\\u043A\\u043E\\u0433\\u043E \\u0443 \\u043A\\u0430\\u043C\\u043D\\u044F.",loot:"roast",amount:4},{id:"peak",name:"\\u041A\\u0440\\u0430\\u0439 \\u043D\\u0435\\u0431\\u0430",x:-176,z:-739,y:48,detail:"\\u0421\\u0435\\u0432\\u0435\\u0440\\u043D\\u0430\\u044F \\u0432\\u0435\\u0440\\u0448\\u0438\\u043D\\u0430. \\u041D\\u043E\\u0447\\u044C\\u044E \\u0437\\u0434\\u0435\\u0441\\u044C \\u0432\\u0438\\u0434\\u043D\\u043E \\u0441\\u0438\\u044F\\u043D\\u0438\\u0435.",loot:"ore",amount:15},{id:"arch",name:"\\u0412\\u0440\\u0430\\u0442\\u0430 \\u0432\\u0435\\u0442\\u0440\\u0430",x:316,z:-75,y:19,detail:"\\u0420\\u0443\\u0438\\u043D\\u044B \\u0437\\u0430 \\u0440\\u0435\\u043A\\u043E\\u0439. \\u0418\\u0449\\u0438\\u0442\\u0435 \\u043C\\u0435\\u0447 \\u0443 \\u043A\\u0430\\u043C\\u0435\\u043D\\u043D\\u043E\\u0439 \\u0430\\u0440\\u043A\\u0438.",loot:"sword",amount:1},{id:"shore",name:"\\u0422\\u0438\\u0445\\u0430\\u044F \\u0431\\u0443\\u0445\\u0442\\u0430",x:52,z:340,y:1,detail:"\\u041F\\u0435\\u0441\\u0447\\u0430\\u043D\\u044B\\u0439 \\u0431\\u0435\\u0440\\u0435\\u0433 \\u044E\\u0436\\u043D\\u043E\\u0433\\u043E \\u043E\\u0437\\u0435\\u0440\\u0430. \\u0412 \\u0441\\u0443\\u043D\\u0434\\u0443\\u043A\\u0435 \\u0435\\u0434\\u0430.",loot:"meal",amount:5},{id:"lighthouse",name:"\\u042E\\u0436\\u043D\\u044B\\u0439 \\u043E\\u0433\\u043E\\u043D\\u044C",x:216,z:706,y:6,detail:"\\u0414\\u0430\\u043B\\u044C\\u043D\\u0438\\u0439 \\u0431\\u0435\\u0440\\u0435\\u0433 \\u0437\\u0430 \\u0440\\u0435\\u043A\\u043E\\u0439. \\u0412 \\u0441\\u0443\\u043D\\u0434\\u0443\\u043A\\u0435 \\u043F\\u0430\\u043B\\u0430\\u0442\\u043A\\u0430.",loot:"Tent",amount:1}];function $(n,t,e){for(let r=1;r<bt.length;r++){let s=bt[r];if(Math.abs(s.x-n)<e&&Math.abs(s.z-t)<e&&(n-s.x)**2+(t-s.z)**2<e*e)return s}}var et=null,S=0,O=new Map,At=new Set;function St(n,t={}){if(At=new Set(Object.keys(t)),et=n??null,O.clear(),S=0,et===null)return;let e=2166136261;for(let r=0;r<et.length;r++)e=Math.imul(e^et.charCodeAt(r),16777619);S=Et(e)||1}function Et(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),(n^n>>>16)>>>0}function L(n,t,e){return Et(S^Math.imul(n,2654435761)^Math.imul(t,739982445)^Math.imul(e,2246822507))/4294967296}function g(n,t,e,r){n/=e,t/=e;let s=Math.floor(n),o=Math.floor(t),i=n-s,a=t-o;return i*=i*(3-2*i),a*=a*(3-2*a),((1-i)*L(s,o,r)+i*L(s+1,o,r))*(1-a)+((1-i)*L(s,o+1,r)+i*L(s+1,o+1,r))*a}var rt=144,Vt=["\\u0414\\u0435\\u0440\\u0435\\u0432\\u043D\\u044F","\\u0420\\u0443\\u0438\\u043D\\u044B","\\u0413\\u0440\\u043E\\u0442","\\u041F\\u043E\\u0434\\u0437\\u0435\\u043C\\u0435\\u043B\\u044C\\u0435"],wt=["\\u042F\\u0441\\u0435\\u043D\\u044F","\\u0420\\u0430\\u0441\\u0441\\u0432\\u0435\\u0442\\u0430","\\u041C\\u0435\\u0434\\u043D\\u043E\\u0439 \\u0433\\u043E\\u0440\\u044B","\\u0421\\u0435\\u0432\\u0435\\u0440\\u043D\\u043E\\u0439 \\u0437\\u0432\\u0435\\u0437\\u0434\\u044B","\\u0412\\u043E\\u043B\\u0447\\u044C\\u0435\\u0439 \\u0440\\u0435\\u043A\\u0438","\\u0422\\u0440\\u0451\\u0445 \\u0432\\u0435\\u0442\\u0440\\u043E\\u0432","\\u0422\\u0443\\u043C\\u0430\\u043D\\u043E\\u0432","\\u0411\\u0443\\u0440\\u043E\\u0433\\u043E \\u043B\\u0438\\u0441\\u0430","\\u041F\\u043E\\u043B\\u0443\\u043D\\u043E\\u0447\\u0438","\\u0421\\u043E\\u043A\\u043E\\u043B\\u0430"];function Bt(n,t){let e=ht(n,t);return e?.sparse&&!At.has(e.id)?null:e}function ht(n,t){let e=Math.floor(n/rt),r=Math.floor(t/rt),s=e+":"+r;if(O.has(s))return O.get(s);O.size>=192&&O.clear();let o=Wt(e,r,s);return O.set(s,o),o}function Wt(n,t,e){let r=(n===-1||n===0)&&(t===-1||t===0);if(!r&&L(n,t,5)<.23)return null;let s=r?(n+1+2*(t+1)+S%4)%4:Math.floor(L(n,t,6)*4);for(let o=0;o<35;o++){let i=n*rt+36+Math.floor(L(n,t,60+o)*72),a=t*rt+36+Math.floor(L(n,t,80+o)*72);if(Math.hypot(i,a)<(S?120:1066)||$(i,a,53)||Math.hypot(i+176,a+739)<78||Math.abs(i-144)<38&&Math.abs(a)<36||Math.abs(J(i,a))<36)continue;let h=Math.floor(L(n,t,20)*3),c=Vt[s]+" "+wt[Math.floor(L(n,t,21)*wt.length)],p=Math.round((s===3?6:s===2?4:1)+g(i,a,110,9)*4);return{id:"land:"+e,sparse:s===0&&!r&&L(n,t,550)<.68,kind:s,x:i,z:a,y:p,name:c,variant:h,detail:["\\u0414\\u043E\\u043C\\u0430, \\u0432\\u0435\\u0440\\u0441\\u0442\\u0430\\u043A \\u0438 \\u0442\\u0451\\u043F\\u043B\\u044B\\u0439 \\u043E\\u0447\\u0430\\u0433.","\\u041A\\u0430\\u043C\\u0435\\u043D\\u043D\\u044B\\u0435 \\u043A\\u043E\\u043B\\u043E\\u043D\\u043D\\u044B \\u0438 \\u0442\\u0430\\u0439\\u043D\\u0438\\u043A.","\\u041F\\u0440\\u043E\\u0445\\u043E\\u0434 \\u0432 \\u0441\\u043A\\u0430\\u043B\\u0435 \\u0441 \\u0440\\u0443\\u0434\\u043E\\u0439.","\\u0421\\u043F\\u0443\\u0441\\u0442\\u0438\\u0442\\u0435\\u0441\\u044C \\u043F\\u043E\\u0434 \\u0441\\u0432\\u043E\\u0434\\u044B \\u0437\\u0430 \\u0441\\u0443\\u043D\\u0434\\u0443\\u043A\\u043E\\u043C."][s]}}return null}function J(n,t){let e=Math.round((n-144)/410),r=(g(e*1234,t,112,40)-.5)*86+(g(e*1234,t,39,41)-.5)*21;return n-(144+410*e+r*(e===0?Math.min(1,Math.abs(t)/78):1))}var ee=Math.PI/180,re=180/Math.PI;function b(n,t,e){return Math.max(t,Math.min(e,n))}function kt(n,t){return(n%t+t)%t}function st(n,t,e){return(1-e)*n+e*t}var Dt="",k="srgb",ct="srgb-linear",lt="linear",nt="srgb";var V=class n{constructor(t,e,r,s,o,i,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,s,o,i,a,l,h)}set(t,e,r,s,o,i,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=r,c[7]=i,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,s=e.elements,o=this.elements,i=r[0],a=r[3],l=r[6],h=r[1],c=r[4],p=r[7],x=r[2],u=r[5],m=r[8],f=s[0],y=s[3],F=s[6],D=s[1],z=s[4],G=s[7],w=s[2],B=s[5],X=s[8];return o[0]=i*f+a*D+l*w,o[3]=i*y+a*z+l*B,o[6]=i*F+a*G+l*X,o[1]=h*f+c*D+p*w,o[4]=h*y+c*z+p*B,o[7]=h*F+c*G+p*X,o[2]=x*f+u*D+m*w,o[5]=x*y+u*z+m*B,o[8]=x*F+u*G+m*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],s=t[2],o=t[3],i=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*i*c-e*a*h-r*o*c+r*a*l+s*o*h-s*i*l}invert(){let t=this.elements,e=t[0],r=t[1],s=t[2],o=t[3],i=t[4],a=t[5],l=t[6],h=t[7],c=t[8],p=c*i-a*h,x=a*l-c*o,u=h*o-i*l,m=e*p+r*x+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/m;return t[0]=p*f,t[1]=(s*h-c*r)*f,t[2]=(a*r-s*i)*f,t[3]=x*f,t[4]=(c*e-s*l)*f,t[5]=(s*o-a*e)*f,t[6]=u*f,t[7]=(r*l-h*e)*f,t[8]=(i*e-r*o)*f,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,s,o,i,a){let l=Math.cos(o),h=Math.sin(o);return this.set(r*l,r*h,-r*(l*i+h*a)+i+t,-s*h,s*l,-s*(-h*i+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pt.makeScale(t,e)),this}rotate(t){return this.premultiply(pt.makeRotation(-t)),this}translate(t,e){return this.premultiply(pt.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let s=0;s<9;s++)if(e[s]!==r[s])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pt=new V;var Rt=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tt=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qt(){let n={enabled:!0,workingColorSpace:ct,spaces:{},convert:function(s,o,i){return this.enabled===!1||o===i||!o||!i||(this.spaces[o].transfer===nt&&(s.r=U(s.r),s.g=U(s.g),s.b=U(s.b)),this.spaces[o].primaries!==this.spaces[i].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===nt&&(s.r=H(s.r),s.g=H(s.g),s.b=H(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dt?lt:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,i){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[ct]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:Rt,fromXYZ:Tt,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:k},outputColorSpaceConfig:{drawingBufferColorSpace:k}},[k]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:Rt,fromXYZ:Tt,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:k}}}),n}var R=Qt();function U(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function H(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},N={h:0,s:0,l:0},ot={h:0,s:0,l:0};function ut(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var E=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=k){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,R.toWorkingColorSpace(this,e),this}setRGB(t,e,r,s=R.workingColorSpace){return this.r=t,this.g=e,this.b=r,R.toWorkingColorSpace(this,s),this}setHSL(t,e,r,s=R.workingColorSpace){if(t=kt(t,1),e=b(e,0,1),r=b(r,0,1),e===0)this.r=this.g=this.b=r;else{let o=r<=.5?r*(1+e):r+e-r*e,i=2*r-o;this.r=ut(i,o,t+1/3),this.g=ut(i,o,t),this.b=ut(i,o,t-1/3)}return R.toWorkingColorSpace(this,s),this}setStyle(t,e=k){function r(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\\w+)\\(([^\\)]*)\\)/.exec(t)){let o,i=s[1],a=s[2];switch(i){case"rgb":case"rgba":if(o=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(a))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*,\\s*(\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(a))return r(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\\s*(\\d*\\.?\\d+)\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*,\\s*(\\d*\\.?\\d+)\\%\\s*(?:,\\s*(\\d*\\.?\\d+)\\s*)?$/.exec(a))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\\#([A-Fa-f\\d]+)$/.exec(t)){let o=s[1],i=o.length;if(i===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(i===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=k){let r=zt[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=U(t.r),this.g=U(t.g),this.b=U(t.b),this}copyLinearToSRGB(t){return this.r=H(t.r),this.g=H(t.g),this.b=H(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=k){return R.fromWorkingColorSpace(A.copy(this),t),Math.round(b(A.r*255,0,255))*65536+Math.round(b(A.g*255,0,255))*256+Math.round(b(A.b*255,0,255))}getHexString(t=k){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=R.workingColorSpace){R.fromWorkingColorSpace(A.copy(this),e);let r=A.r,s=A.g,o=A.b,i=Math.max(r,s,o),a=Math.min(r,s,o),l,h,c=(a+i)/2;if(a===i)l=0,h=0;else{let p=i-a;switch(h=c<=.5?p/(i+a):p/(2-i-a),i){case r:l=(s-o)/p+(s<o?6:0);break;case s:l=(o-r)/p+2;break;case o:l=(r-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=R.workingColorSpace){return R.fromWorkingColorSpace(A.copy(this),e),t.r=A.r,t.g=A.g,t.b=A.b,t}getStyle(t=k){R.fromWorkingColorSpace(A.copy(this),t);let e=A.r,r=A.g,s=A.b;return t!==k?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(s*255)})`}offsetHSL(t,e,r){return this.getHSL(N),this.setHSL(N.h+t,N.s+e,N.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(N),t.getHSL(ot);let r=st(N.h,ot.h,e),s=st(N.s,ot.s,e),o=st(N.l,ot.l,e);return this.setHSL(r,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*r+o[6]*s,this.g=o[1]*e+o[4]*r+o[7]*s,this.b=o[2]*e+o[5]*r+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},A=new E;E.NAMES=zt;var it=class{constructor(t=0,e=0,r=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=s}static slerpFlat(t,e,r,s,o,i,a){let l=r[s+0],h=r[s+1],c=r[s+2],p=r[s+3],x=o[i+0],u=o[i+1],m=o[i+2],f=o[i+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=p;return}if(a===1){t[e+0]=x,t[e+1]=u,t[e+2]=m,t[e+3]=f;return}if(p!==f||l!==x||h!==u||c!==m){let y=1-a,F=l*x+h*u+c*m+p*f,D=F>=0?1:-1,z=1-F*F;if(z>Number.EPSILON){let w=Math.sqrt(z),B=Math.atan2(w,F*D);y=Math.sin(y*B)/w,a=Math.sin(a*B)/w}let G=a*D;if(l=l*y+x*G,h=h*y+u*G,c=c*y+m*G,p=p*y+f*G,y===1-a){let w=1/Math.sqrt(l*l+h*h+c*c+p*p);l*=w,h*=w,c*=w,p*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=p}static multiplyQuaternionsFlat(t,e,r,s,o,i){let a=r[s],l=r[s+1],h=r[s+2],c=r[s+3],p=o[i],x=o[i+1],u=o[i+2],m=o[i+3];return t[e]=a*m+c*p+l*u-h*x,t[e+1]=l*m+c*x+h*p-a*u,t[e+2]=h*m+c*u+a*x-l*p,t[e+3]=c*m-a*p-l*x-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,s){return this._x=t,this._y=e,this._z=r,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,s=t._y,o=t._z,i=t._order,a=Math.cos,l=Math.sin,h=a(r/2),c=a(s/2),p=a(o/2),x=l(r/2),u=l(s/2),m=l(o/2);switch(i){case"XYZ":this._x=x*c*p+h*u*m,this._y=h*u*p-x*c*m,this._z=h*c*m+x*u*p,this._w=h*c*p-x*u*m;break;case"YXZ":this._x=x*c*p+h*u*m,this._y=h*u*p-x*c*m,this._z=h*c*m-x*u*p,this._w=h*c*p+x*u*m;break;case"ZXY":this._x=x*c*p-h*u*m,this._y=h*u*p+x*c*m,this._z=h*c*m+x*u*p,this._w=h*c*p-x*u*m;break;case"ZYX":this._x=x*c*p-h*u*m,this._y=h*u*p+x*c*m,this._z=h*c*m-x*u*p,this._w=h*c*p+x*u*m;break;case"YZX":this._x=x*c*p+h*u*m,this._y=h*u*p+x*c*m,this._z=h*c*m-x*u*p,this._w=h*c*p-x*u*m;break;case"XZY":this._x=x*c*p-h*u*m,this._y=h*u*p-x*c*m,this._z=h*c*m+x*u*p,this._w=h*c*p+x*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+i)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,s=Math.sin(r);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],s=e[4],o=e[8],i=e[1],a=e[5],l=e[9],h=e[2],c=e[6],p=e[10],x=r+a+p;if(x>0){let u=.5/Math.sqrt(x+1);this._w=.25/u,this._x=(c-l)*u,this._y=(o-h)*u,this._z=(i-s)*u}else if(r>a&&r>p){let u=2*Math.sqrt(1+r-a-p);this._w=(c-l)/u,this._x=.25*u,this._y=(s+i)/u,this._z=(o+h)/u}else if(a>p){let u=2*Math.sqrt(1+a-r-p);this._w=(o-h)/u,this._x=(s+i)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+p-r-a);this._w=(i-s)/u,this._x=(o+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(b(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let s=Math.min(1,e/r);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,s=t._y,o=t._z,i=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=r*c+i*a+s*h-o*l,this._y=s*c+i*l+o*a-r*h,this._z=o*c+i*h+r*l-s*a,this._w=i*c-r*a-s*l-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let r=this._x,s=this._y,o=this._z,i=this._w,a=i*t._w+r*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=i,this._x=r,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*i+e*this._w,this._x=u*r+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),p=Math.sin((1-e)*c)/h,x=Math.sin(e*c)/h;return this._w=i*p+this._w*x,this._x=r*p+this._x*x,this._y=s*p+this._y*x,this._z=o*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),s=Math.sqrt(1-r),o=Math.sqrt(r);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var K=class n{constructor(t=0,e=0,r=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gt.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gt.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*r+o[6]*s,this.y=o[1]*e+o[4]*r+o[7]*s,this.z=o[2]*e+o[5]*r+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,s=this.z,o=t.elements,i=1/(o[3]*e+o[7]*r+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*r+o[8]*s+o[12])*i,this.y=(o[1]*e+o[5]*r+o[9]*s+o[13])*i,this.z=(o[2]*e+o[6]*r+o[10]*s+o[14])*i,this}applyQuaternion(t){let e=this.x,r=this.y,s=this.z,o=t.x,i=t.y,a=t.z,l=t.w,h=2*(i*s-a*r),c=2*(a*e-o*s),p=2*(o*r-i*e);return this.x=e+l*h+i*p-a*c,this.y=r+l*c+a*h-o*p,this.z=s+l*p+o*c-i*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*r+o[8]*s,this.y=o[1]*e+o[5]*r+o[9]*s,this.z=o[2]*e+o[6]*r+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=b(this.x,t.x,e.x),this.y=b(this.y,t.y,e.y),this.z=b(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=b(this.x,t,e),this.y=b(this.y,t,e),this.z=b(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(b(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,s=t.y,o=t.z,i=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*i-r*l,this.z=r*a-s*i,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return xt.copy(this).projectOnVector(t),this.sub(xt)}reflect(t){return this.sub(xt.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(b(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,s=this.z-t.z;return e*e+r*r+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let s=Math.sin(e)*t;return this.x=s*Math.sin(r),this.y=Math.cos(e)*t,this.z=s*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xt=new K,Gt=new it;var{sin:_,cos:T,hypot:C,abs:M,max:P,min:It}=Math;function d(n,t,e){let r=P(0,It(1,(e-n)/(t-n)));return r*r*(3-2*r)}var Nt=n=>145+17*_(.028*n)+8*_(.081*n),v=(n,t)=>d(225,290,-t+15*_(.037*n)+11*T(n*.083+t*.024)),mt=(n,t)=>C((n+35)*.83,t-425)+4*T(.12*n)+5*_(t*.089);function jt(n,t){return t<-198&&v(n,t)>.46?4:t>295&&mt(n,t)<109?1:C(n,t)<73?C((n+3)*.87,t+31)<26?1:0:M(n-Nt(t))<15?1:t<-92+16*T(n*.04)||n>240+_(t*.07)*18?3:n<-64||_(n*.037)+T(t*.041)>.55?2:0}function Lt(n,t){let e=C(n,t);if(e<=71)return at(n,t);let r=M(n-Nt(t)),s=d(0,54,P(-92+16*T(n*.04)-t,n-240-_(t*.07)*18)),i=1.68+_(.038*n+.03*t)*2+T(.057*t)*1.61+_(.17*n-.05*t)*.81+_(.28*t+.11*n)*.36+s*(6+5.8*_(n*.056)*T(t*.064)+2.77*T(n*.125+t*.15)+1.5*_(n*.28-t*.16));if(s>0){let l=n+12*_(.033*t)+4*_(.084*t+.022*n),h=1-M(_(l*.046+t*.022)),c=1-M(_(l*.096-t*.071));i+=s*(21*h**1.55+6*c+4*_(.067*t+.025*n))}if(i=i*d(4,20,r)+(-1.63-1.86*d(.04,.54,M(_(t*.043))))*(1-d(3,14,r)),t<-198&&(i+=v(n,t)*(6+d(350,800,-t)*(18+11*T(n*.035-t*.023))),i-=d(0,1,v(n,t))*(1-d(1,15,r))*6),t>295){let l=mt(n,t);i=i*d(87,117,l)+(-4.3+3.7*d(67,94,l))*(1-d(87,117,l))}i+=d(904,970,e)*28;let a=$(n,t,24);if(a&&(i=a.y+(i-a.y)*d(9,24,C(n-a.x,t-a.z))),e<97){let l=d(71,97,e);i=at(n,t)*(1-l)+i*l}return i}function at(n,t){let e=C(n,t),r=d(5,18,e),s=d(0,6,M(n-18)+P(0,t-1,-15-t)),o=C((n+3)*.87,t+31)+1.75*_(.24*n)+.74*T(.56*t+.2*n);return s*(r*(1.15*_(.13*n+.12*t)+.78*T(.21*n-.14*t)+.28*_(.39*t+.28*n)+.26*T(.48*n-.25*t))+.1*_(n)*_(.69*t)*d(2,10,e)+d(55,88,e)*(9+4*_(n*.15)+2*_(t*.28))-(1-d(17,27,o))*6)+(1-s)*.04}var dt=-1.45;var I=(n,t,e)=>n+(t-n)*e;function Pt(n,t){let e=d(170,330,-t)*(1-d(760,1100,C(n,t))),r=g(n,t,196,27)*.8+g(n,t,58,28)*.2;return P(e,d(.62,.78,r)*d(115,220,C(n,t)))}function ft(n,t){let e=C(n,t);if(!S&&e<=960)return v(n,t);let r=Pt(n,t);return S?r:I(v(n,t),r,d(960,1030,e))}function yt(n,t){let e=d(.41,.79,g(n,t,155,4)*.75+g(n,t,68,3)*.25),r=d(.41,.65,g(n,t,96,23)*.8+g(n,t,31,22)*.2),s=1-d(18,76,C(n+126,t-14)),o=1-d(19,73,C(n-38,t+161));return[P(e*(1-s),o),P(s,r)]}function qt(n,t){let e=C(n,t);if(e<71||!S&&e<=960)return jt(n,t);if(ft(n,t)>.46)return 4;if(M(J(n,t))<15||gt(n,t)<1.18)return 1;let[r,s]=yt(n,t);return r>.57?3:s>.52?2:0}function Ut(n,t){let e=C(n,t);if(e<71||!S&&e<=960)return null;let[r,s]=yt(n,t),o=P(1-d(8,19,M(J(n,t))),1-d(.97,1.32,gt(n,t)));return[r,s,o,d(S?71:960,S?94:1e3,e)]}function gt(n,t){let e=Math.floor(n/312),r=Math.floor(t/312),s=n-e*312-156-(g(e,r,1,14)-.5)*82,o=t-r*312-156-(g(e,r,1,15)-.5)*82,i=2;return M(n+35)<185&&M(t-425)<150&&(i=(mt(n,t)+13*(g(n,t,36,55)-.5))/93),M(s)>110||M(o)>104?i:It(i,C(s/(37+g(e,r,1,16)*34),o/(26+g(e,r,1,17)*32))+.24*(g(n,t,22,18)-.5))}function Ht(n,t){let e=C(n,t);if(!S&&e<=960)return Lt(n,t);if(e<=71){let x=(g(n,t,24,21)-.5)*3*d(26,48,e);return at(n,t)+x}let[r]=yt(n,t),s=Pt(n,t),o=1-M(2*g(n+31*g(n,t,69,35),t,57,36)-1),i=1-M(2*g(n,t,23,37)-1),a=.65+g(n,t,82,9)*5.6+(g(n,t,20,11)-.5)*2.6+(g(n,t,8,12)-.5)*.88;a+=(r+.56*s)*(3+o*o*18+i*4.6+g(n,t,115,30)*8);let l=gt(n,t);l<1.42&&(a=I(-4.9+d(.47,1,l)*3.8,a,d(.95,1.42,l)));let h=M(J(n,t));if(h<37){let x=1-d(3,10,M(t-96*Math.round(t/96))),u=I(-4.6,-1.56,x);a=I(I(u,.4,d(3,11,h)),a,d(11,37,h))}M(n-144)<23&&M(t)<12&&(a=I(a,.96,(1-d(2,12,M(t)))*d(8,12,M(n-144))*(1-d(13,23,M(n-144)))));let c=ht(n,t);if(c){let x=M(n-c.x),u=M(t-c.z);if(x<32&&u<34){let m=c.kind>=2,f=m?C(x,P(0,u-10)):C(x,u),y=c.y-(m?(c.kind===3?5:2)*(1-d(5,16,u)):0);a=I(y,a,d(m?8:14,m?24:32,f))}}let p=$(n,t,52);if(p){let x=p.id==="peak"?52:32;a=I(p.y,a,d(9,x,C(n-p.x,t-p.z)))}if(!S&&e<1030)return I(Lt(n,t),a,d(960,1030,e));if(e<99){let x=at(n,t)+(g(n,t,24,21)-.5)*3;return I(x,a,d(71,99,e))}return a}var{sin:_t,cos:Ae,hypot:Ft}=Math,tt=24,q=tt+1,Mt=q*q,W=[5735489,10069322,9208113,6383481,9084079].map(n=>new E(n)),Q=[11979082,12895084,14068555,9736333,15399679].map(n=>new E(n)),$t=new E(15005183),Jt=new E(15252601),Xt=new E(4276566),Zt=new E(12090701);function Yt(n,t){let e=new Float32Array(Mt*3),r=new Float32Array(Mt*3),s=new Float32Array(Mt*3),o=new E,i=new E,a=new Float32Array((q+2)**2),l=q+2;for(let m=-1;m<=q;m++)for(let f=-1;f<=q;f++)a[(m+1)*l+f+1]=Ht(n*tt+f,t*tt+m);let h=new E,c=new K,p=0,x=1/0,u=-1/0;for(let m=0;m<q;m++)for(let f=0;f<q;f++,p++){let y=n*tt+f,F=t*tt+m,D=(m+1)*l+f+1,z=a[D],G=qt(y,F);e[p*3]=y,e[p*3+1]=z,e[p*3+2]=F,x=Math.min(x,z),u=Math.max(u,z),c.set(a[D-1]-a[D+1],2,a[D-l]-a[D+l]).normalize(),c.toArray(s,p*3);let w=Ft(y,F),B=.42+.21*_t(.64*y+.34*F)+.16*_t(y*.43-F*.58)+.054*_t(32*y+21*F),X=Ut(y,F);if(X){let[Z,Y,Ct,Ot]=X;o.copy(W[0]).lerp(W[2],Y).lerp(W[3],Z).lerp(W[1],Ct),i.copy(Q[0]).lerp(Q[2],Y).lerp(Q[3],Z).lerp(Q[1],Ct),h.copy(W[0]).lerp(Q[0],B).lerp(o.lerp(i,B),Ot)}else h.copy(W[w<71?0:G]).lerp(Q[w<71?0:G],B);h.lerp(Jt,1-d(dt+.25,dt+1.17,z));let j=Bt(y,F);if(j){let Z=Math.abs(y-j.x),Y=Math.abs(F-j.z);j.kind>=2?h.lerp(Xt,(1-d(3,6,Z))*(1-d(10,16,Y))*.94):j.kind===0&&h.lerp(Zt,(1-d(.6,1.5+.9*B,Math.min(Z,Y)))*(1-d(8,15,Ft(Z,Y)))*.86)}h.lerp($t,ft(y,F)*Math.pow(c.y,3)*(.74+.24*B)),y>14&&y<22&&F<0&&F>-14&&h.lerp(Xt,d(0,3,-F)),w<6&&h.lerp(Zt,1-d(.7,2.3+B*.72,Ft(y-1.5,F-1.4))),h.toArray(r,p*3)}return{positions:e,colors:r,normals:s,lowest:x,highest:u}}self.onmessage=({data:n})=>{if("seed"in n){St(n.seed);return}let{i:t,j:e,key:r}=n,s=Yt(t,e);self.postMessage({key:r,tile:s},[s.positions.buffer,s.colors.buffer,s.normals.buffer])};})();\n',
          ],
          { type: "text/javascript" },
        ),
      )),
        (n = new Worker(h)),
        (n.onerror = () => {
          URL.revokeObjectURL(h), s();
        }),
        (n.onmessage = ({ data: l }) => {
          h && (URL.revokeObjectURL(h), (h = null)),
            (r = !1),
            t.has(l.key) && i.set(l.key, l.tile),
            o();
        }),
        n.postMessage({ seed: xo });
    } catch {
      h && URL.revokeObjectURL(h), s();
    }
  }
  let a = 0,
    c = 0;
  return {
    next(h, l, u) {
      if (n) {
        (t = new Set()), (e = []);
        for (let f = l - u; f <= l + u; f++)
          for (let d = h - u; d <= h + u; d++) {
            if (Math.max(Math.abs(d - h), Math.abs(f - l)) !== u) continue;
            let g = d + "," + f;
            t.add(g), i.has(g) || e.push({ i: d, j: f, key: g });
          }
        for (let f of i.keys()) t.has(f) || i.delete(f);
        o();
      }
    },
    get(h, l, u) {
      if (!i.has(h)) return c++, i1(l, u);
      a++;
      let f = i.get(h);
      return i.delete(h), f;
    },
    stats: () => ({ worker: !!n, ready: i.size, hits: a, misses: c }),
  };
}
var Ul = 169;
function Ub(
  { positions: i, colors: e, normals: t, lowest: n, highest: r },
  s,
  o,
  a,
  c,
) {
  let { position: h, color: l, normal: u } = c.attributes;
  h.array.set(i, a * Dn * 3),
    l.array.set(e, a * Dn * 3),
    u.array.set(t, a * Dn * 3);
  for (let f of [h, l, u])
    f.addUpdateRange(a * Dn * 3, Dn * 3), (f.needsUpdate = !0);
  return new In(
    new H(s * dt, n - 0.2, o * dt),
    new H(s * dt + dt, r + 0.2, o * dt + dt),
  );
}
function s1(i, e, t, n) {
  let r = n.filter(
      (h) =>
        Math.abs(h.x - i * dt - 12) < 18 && Math.abs(h.z - e * dt - 12) < 18,
    ),
    s = yo(e + 195, i - 35),
    o = [[], [], []],
    a = new Et();
  function c(h, l) {
    let u = h - i * dt,
      f = l - e * dt,
      d = Math.floor(u),
      g = Math.floor(f),
      y = u - d,
      m = f - g,
      p = (d + g * Nn) * 3 + 1,
      S = t.positions,
      I =
        y + m <= 1
          ? S[p] * (1 - y - m) + S[p + 3] * y + S[p + Nn * 3] * m
          : S[p + 3 + Nn * 3] * (y + m - 1) +
            S[p + 3] * (1 - m) +
            S[p + Nn * 3] * (1 - y),
      x = kn(h, l),
      R = pn(h, l);
    if (
      (R &&
        ((R.kind >= 2 && Math.abs(R.x - h) < 7 && Math.abs(R.z - l) < 15) ||
          (R.kind === 0 && nt(R.x - h, R.z - l) < 12))) ||
      (Math.abs(h - 144) < 12.5 && Math.abs(l) < 1.7) ||
      I < Ye - 0.14 ||
      x === 4 ||
      nt(h - 1.4, l - 1.5) < 1.97 + s() * 1.18 ||
      (Math.abs(h - 18) < 5 && l < -0.9 && l > -14) ||
      (x === 3 && s() < 0.84)
    )
      return;
    let M = I < Ye + 0.42;
    if (M && s() < 0.76) return;
    let T = 0.59 + s() * 0.65,
      v = Kp(r, h, l);
    if (
      ((a.rotation.y = s() * hr),
      a.position.set(h, I - 0.018, l),
      a.scale.set(T, T, T),
      a.updateMatrix(),
      v || a.matrix.toArray(o[+M], o[+M].length),
      !M && s() < 0.144)
    ) {
      let b = [16775372, 16758045, 15370751][Math.floor(s() * 3)];
      v || o[2].push(h, I, l, T, b);
    }
  }
  for (let h = 0; h < 710; h++) c((i + s()) * dt, (e + s()) * dt);
  if ([-1, 0].includes(i) && [-1, 0].includes(e))
    for (let h = 0; h < 653; h++) c((i + s()) * 11, (e + s()) * 11);
  return o.map((h) => new Float32Array(h));
}
function Wb() {
  let i = [],
    e = [];
  function t(r, s, o, a = !1) {
    i.push(...r, ...s, ...o);
    for (let c = 0; c < 3; c++) e.push(...(a ? [0.16, 0.3, 0.035] : [1, 1, 1]));
  }
  for (let r = 0; r < 2; r++) {
    let s = 0.16 * Ue(r * 2.1),
      o = 0.19 * pe(r * 2.1),
      a = 0.41 + r * 0.064;
    t([s - 0.023, -0.04, o], [s + 0.023, -0.04, o], [s, a, o], !0);
    let c = (h, l, u) => [
      s + l * Ue(h),
      a + u + l * pe(h) * 0.45,
      o + l * pe(h),
    ];
    for (let h = 0; h < 5; h++) {
      let l = (hr * h) / 5 + r;
      t(c(l, 0.013, 0), c(l - 0.38, 0.08, 0.025), c(l + 0.38, 0.08, 0.029));
    }
    t(c(0, 0.038, 0.01), c(2.1, 0.038, 0.01), c(4.2, 0.038, 0.01));
    for (let h = 0; h < 3; h++)
      e.splice(e.length - 9 + 3 * h, 3, 1, 0.44, 0.07);
  }
  let n = new Wt();
  return (
    n.setAttribute("position", new At(i, 3)),
    n.setAttribute("color", new At(e, 3)),
    n.computeVertexNormals(),
    new It(n, new ri({ side: zt, vertexColors: !0 }))
  );
}
