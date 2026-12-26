function a1(i, e, t) {
  let n = e.Traveler,
    r = new pl(i),
    s = {};
  for (let g of t) {
    let y = g.tracks.filter((p) => !/^(Hip|Knee|Foot)/.test(p.name)),
      m = r.clipAction(new Gr(g.name, g.duration, y));
    (m.weight = 0), m.play(), (s[g.name] = m);
  }
  s.Idle.weight = 1;
  let o = "Idle",
    a = 0,
    c = 0,
    h = 0,
    l = 0,
    u = 0,
    f = !0,
    d = ["L", "R"].map((g, y) => {
      let m = e["Hip" + g];
      return (
        i.add(m),
        { hip: m, knee: e["Knee" + g], foot: e["Foot" + g], sign: y ? -1 : 1 }
      );
    });
  return function (y, m, p) {
    let S = y === "Walk" || y === "Run",
      I = y === "Run",
      x = (k, w, E = 14) => gi.damp(k, w, E, m),
      R = p?.travel || 0;
    (c = x(c, I ? 1 : 0)), (u = x(u, S ? 1 : 0, 19));
    let M = 1.44 + 0.54 * c,
      T = 0.49 - 0.116 * c;
    S && (a = (a + R / M) % 1), o !== y && (s[y].reset().play(), (o = y));
    for (let [k, w] of Object.entries(s))
      (w.weight = x(w.weight, +(k === y), 17)),
        (k === "Walk" || k === "Run") &&
          ((w.timeScale = 0), (w.time = a * w.getClip().duration));
    n.rotation.set(0, 0, 0), e.Hood.rotation.set(0, 0, 0), r.update(m);
    if (p) {
      e.Hood.rotateY(headTurn);
      e.Hood.rotateX(fn(p.pitch * 0.52, -0.44, 0.5));
    }
    let v = i.rotation.y,
      b = v - h;
    (l = x(
      l,
      !f && S
        ? fn((Math.atan2(pe(b), Ue(b)) * 0.037) / Xt(m, 0.001), -0.16, 0.16)
        : 0,
      10,
    )),
      (f = !1),
      (h = v),
      n.rotateZ(l);
    let { x: C, y: V, z: q } = i.position,
      L = s.Jump.weight,
      U = [];
    for (let k of d) {
      let w = k.sign,
        E = w * 0.166,
        P = (a + (w > 0 ? 0 : 0.5)) % 1,
        B = fn((P - T) / (1 - T), 0, 1),
        F =
          (P < T ? T * 0.5 - P : T * (B * B * (3 - 2 * B) - 0.5)) * M * u +
          w * 0.16 * L,
        Z =
          pe(B * Vt) ** 2 * (0.165 + 0.14 * c) * u + L * (w > 0 ? 0.23 : 0.105),
        ee = (O) =>
          Ne(C + Ue(v) * E + pe(v) * O, q - pe(v) * E + Ue(v) * O) - V,
        z = Xt(
          ee(F - 0.1),
          ee(F + 0.18),
          ee(F),
          ...[-0.084, 0.084].map(
            (O) =>
              Ne(
                C + Ue(v) * (E + O) + pe(v) * F,
                q - pe(v) * (E + O) + Ue(v) * F,
              ) - V,
          ),
          p?.support != null ? p.support - V : -1 / 0,
        );
      U.push({
        leg: k,
        lateral: E,
        forward: F,
        sole: Xt(z, L > 0.05 ? 0 : -1) + Z + 0.101,
      });
    }
    let G = 0.712 + 0.022 * u * Ue(a * 4 * Vt);
    for (let k of U)
      G = Un(G, k.sole + Math.sqrt(Xt(0, 0.658 ** 2 - k.forward ** 2)));
    n.position.y = G + 0.14 + (n.position.y - 0.843) * 0.24;
    for (let {
      leg: { hip: k, knee: w, foot: E },
      forward: P,
      lateral: B,
      sole: F,
    } of U) {
      let Z = nt(P, G - F),
        ee = 2 * Math.acos(fn(Z / 0.66, 0, 1)),
        z = -Math.atan2(P, G - F) - ee * 0.5;
      k.position.set(B, G, 0),
        k.rotation.set(z, 0, 0),
        w.rotation.set(ee, 0, 0),
        E.rotation.set(-z - ee, 0, 0);
    }
  };
}
