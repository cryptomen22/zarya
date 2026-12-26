function o1(i, e, t, n) {
  let r = r1(),
    s = e.Bridge.clone();
  s.position.set(144, 0.96, 0), s.layers.enable(1), i.add(s);
  let o = new Wt();
  for (let G of ["position", "color", "normal"])
    o.setAttribute(G, new Ut(new Float32Array(Ul * Dn * 3), 3).setUsage(zi));
  let a = new Uint32Array(Ul * dt * dt * 6),
    c = 0;
  for (let G = 0; G < Ul; G++)
    for (let k = 0; k < dt; k++)
      for (let w = 0; w < dt; w++) {
        let E = G * Dn + k * Nn + w;
        a.set([E, E + Nn, E + 1, E + 1, E + Nn, E + Nn + 1], c), (c += 6);
      }
  let h = new Ut(new Uint32Array(a.length), 1).setUsage(zi);
  o.setIndex(h);
  let l = new Ut(new Uint32Array(a.length), 1).setUsage(zi),
    u = H0(dt),
    f = new Uint32Array(u.length * Ul);
  for (let G = 0; G < Ul; G++)
    for (let k = 0; k < u.length; k++) f[G * u.length + k] = u[k] + G * Dn;
  let d = [],
    g = !1;
  function y(G, k) {
    let w = [];
    g = !1;
    let E = 0;
    for (let F of v.values())
      if (G.intersectsBox(F.bounds)) {
        let Z = k < 2 && !F.wet.length && F.d > (k === 0 ? 41 : 56);
        w.push(Z ? ~F.slot : F.slot), F.wet.length && F.d < 61 && (g = !0);
      }
    if (w.length === d.length && w.every((F, Z) => F === d[Z])) return;
    d = w;
    let P = dt * dt * 6,
      B = 0;
    for (let F of w) {
      let Z = F < 0 ? ~F : F,
        ee = F < 0 ? f : a,
        z = F < 0 ? u.length : P;
      h.array.set(ee.subarray(Z * z, (Z + 1) * z), B), (B += z);
      let O = V[Z];
      l.array.set(O, E), (E += O.length);
    }
    n &&
      (n.pool.surface.geometry.setDrawRange(0, E),
      (n.pool.surface.visible = E > 0),
      E &&
        (l.clearUpdateRanges(), l.addUpdateRange(0, E), (l.needsUpdate = !0))),
      h.clearUpdateRanges(),
      h.addUpdateRange(0, B),
      (h.needsUpdate = !0),
      o.setDrawRange(0, B);
  }
  let m = new It(o, new ri({ vertexColors: !0 }));
  (m.receiveShadow = !0),
    (m.frustumCulled = !1),
    i.add(m),
    m.layers.enable(1),
    n &&
      (io(m.material, n, "ground"),
      n.pool.surface.geometry.setAttribute("position", o.attributes.position),
      n.pool.surface.geometry.setIndex(l));
  function p(G, k) {
    let w = new ni(G.geometry, G.material, k);
    return (
      w.instanceMatrix.setUsage(zi),
      (w.receiveShadow = !0),
      (w.frustumCulled = !1),
      i.add(w),
      w
    );
  }
  let S = [p(e.Tuft, 15e3), p(e.Reed, 1900), p(Wb(), 2050)];
  n && io(S[2].material, n, "grass");
  let I = p(e.Bird, 10),
    x = new Et(),
    R = new Ae();
  Jh(I, "Bird");
  let M = -1,
    T = [],
    v = new Map(),
    b = "",
    C = "",
    V = [];
  function q(G, k, w, E, P) {
    let B = w * 2 + 1,
      F = new Map();
    for (let Z = k - w; Z <= k + w; Z++)
      for (let ee = G - w; ee <= G + w; ee++) {
        let z = (((Z % B) + B) % B) * B + (((ee % B) + B) % B),
          O = ee + "," + Z,
          j = v.get(O);
        if (
          (j || (j = { i: ee, j: Z, objects: t.populate(ee, Z, dt) }),
          j.slot !== z)
        ) {
          (j.data ||= r.get(O, ee, Z)), (j.bounds = Ub(j.data, ee, Z, z, o));
          let D = [],
            ue = j.data.positions;
          if (j.data.lowest < Ye)
            for (let se = 0; se < 6 * dt * dt; se += 3) {
              let oe = a[se],
                ge = a[se + 1],
                Ie = a[se + 2];
              Math.min(ue[3 * oe + 1], ue[3 * ge + 1], ue[3 * Ie + 1]) < Ye &&
                D.push(z * Dn + oe, z * Dn + ge, z * Dn + Ie);
            }
          (j.wet = new Uint32Array(D)),
            (j.bounds.max.y = Math.max(j.bounds.max.y, Ye));
        }
        (V[z] = j.wet),
          (j.d = nt(ee * dt + 12 - E, Z * dt + 12 - P)),
          (j.slot = z),
          F.set(O, j);
      }
    (v = F), r.next(G, k, w + 1), (d = []), t.index(E, P, v.values()), (C = "");
  }
  function L(G, k, w, E, P, B, F, Z = 0) {
    let ee = Math.floor(G / dt),
      z = Math.floor(k / dt),
      O = Math.min(6, Math.ceil((B ? 93 : E.range) / dt)),
      j = ee + "," + z + "," + O;
    if (
      (b !== j ? (q(ee, z, O, G, k), (b = j)) : t.index(G, k), M !== t.revision)
    ) {
      (M = t.revision), (T = Yp(t.builds));
      for (let ge of v.values()) ge.patch = null;
      C = "";
    }
    y(P, Math.max(0, E.quality - Z));
    let D = Math.max(0, (E.plants ?? E.quality) - Math.max(0, Z - 1)),
      ue = [24, 35, 63][D],
      se = [],
      oe = D + ":";
    for (let ge of v.values())
      ge.d > ue + 10 ||
        (ge.plantBox || (ge.plantBox = ge.bounds.clone().expandByScalar(2)),
        P.intersectsBox(ge.plantBox) && (se.push(ge), (oe += ge.slot + ",")));
    if (((oe += ":" + Math.floor(G / 6) + "," + Math.floor(k / 6)), oe !== C)) {
      C = oe;
      for (let ce of S) ce.count = 0;
      let ge = se;
      for (let ce of v.values())
        (ce.d = nt(ce.i * dt + 12 - G, ce.j * dt + 12 - k)),
          ce.d > ue + 24 && (ce.patch = null);
      ge.sort((ce, X) => ce.d - X.d);
      let patchBudget = B ? Infinity : 1;
      let Ie = [2200, 4200, 12500][D];
      for (let ce of ge) {
        if (ce.d > ue) continue;
        if (!ce.patch && patchBudget-- <= 0) {
          C = ""; // Finish the visible patches over subsequent frames.
          continue;
        }
        let X = (ce.patch ||= s1(ce.i, ce.j, ce.data, T));
        for (let Fe = 0; Fe < 2; Fe++) {
          let Me = S[Fe],
            Oe = Math.min(
              X[Fe].length / 16,
              Math.min(
                Fe === 1 ? [85, 195, 850][D] : Ie,
                Me.instanceMatrix.count,
              ) - Me.count,
            );
          Oe <= 0 ||
            (Me.instanceMatrix.array.set(
              X[Fe].subarray(0, Oe * 16),
              Me.count * 16,
            ),
            (Me.count += Oe));
        }
        let ht = S[2];
        for (
          let Fe = 0;
          Fe < X[2].length && ht.count < [300, 520, 2e3][D];
          Fe += 5
        ) {
          let Me = X[2];
          x.position.set(Me[Fe], Me[Fe + 1], Me[Fe + 2]),
            x.rotation.set(0, 0, 0),
            x.scale.setScalar(Me[Fe + 3]),
            x.updateMatrix(),
            ht.setColorAt(ht.count, R.set(Me[Fe + 4])),
            ht.setMatrixAt(ht.count++, x.matrix);
        }
      }
      for (let ce of S)
        if (((ce.visible = !!ce.count), ce.count))
          for (let X of [ce.instanceMatrix, ce.instanceColor])
            X &&
              (X.clearUpdateRanges(),
              X.addUpdateRange(0, ce.count * X.itemSize),
              (X.needsUpdate = !0));
    }
    for (let ge of v.values())
      if (C && ge.d < ue + 6 && !ge.patch) {
        ge.patch = s1(ge.i, ge.j, ge.data, T);
        break;
      }
    if (((I.visible = F >= 6 && F < 18), I.visible)) {
      for (let ge = 0; ge < 10; ge++) {
        let Ie = w * 0.085 + ge * 0.11,
          ce = 14 + 24 * pe(Ie) + Math.round(G / 88) * 88,
          X = -42 - 8 * Ue(Ie) - Math.abs(5 - ge) * 2 + Math.round(k / 88) * 88;
        x.position.set(
          ce,
          Math.max(Mt(ce, X), 0) + 10 + ge * 0.33 + pe(Ie * 4),
          X,
        ),
          x.rotation.set(0, -Ie - Math.PI / 2, 0.18 * pe(7 * Ie)),
          I.geometry.attributes.gait.setXYZW(
            ge,
            w * 10 + ge * 1.8,
            0.19 + 0.55 * fn(0.5 + pe(w * 1.3 + ge), 0, 1),
            0,
            0,
          ),
          x.scale.set(0.86, 0.84, 0.83),
          x.updateMatrix(),
          I.setMatrixAt(ge, x.matrix);
      }
      (I.geometry.attributes.gait.needsUpdate = !0),
        (I.instanceMatrix.needsUpdate = !0);
    }
  }
  function U(G, k, w) {
    let E = Math.floor(G / dt),
      P = Math.floor(k / dt),
      B = Math.min(6, Math.ceil(w.range / dt));
    q(E, P, B, G, k), (b = [E, P, B].join());
  }
  return {
    update: L,
    arrive: U,
    get nearWater() {
      return g;
    },
    stats: () => ({ ...r.stats(), chunks: v.size }),
  };
}
