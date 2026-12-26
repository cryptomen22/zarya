function O0(i, e) {
  let t = {},
    n = new Et(),
    r = new Ae(),
    faunaTime = 0;
  function s(l, u, f, d, g = 0, y = 1, m = 0, p = 16777215, S = 0) {
    let I = t[l];
    if (!I) {
      let x = ["Stone", "Smith", "Trader"].includes(l)
        ? new ri({ vertexColors: !0 })
        : e[l].material;
      (I = new ni(e[l].geometry, barn[l] ? x.clone() : x, 128)),
        barn[l] && splitParts(I, l),
        (I.count = 0),
        (I.frustumCulled = !1),
        (t[l] = I),
        i.add(I);
    }
    if (barn[l] && I.count < 128) {
      const fish = l === "Fish",
        walk = fish ? 1 : Math.min(1, Math.abs(m)),
        seed = fish ? g : arguments[9] || 0;
      const phase = fish
        ? faunaTime * 13 + g
        : (faunaTime * { Hen: 10, Cow: 4.1, Pig: 6.6, Ewe: 5.4 }[l]) /
            (y < 1 ? 0.7 : 1) +
          seed;
      I.geometry.attributes.gait.setXYZW(
        I.count,
        phase,
        walk,
        faunaTime * 2.2 + seed,
        0,
      );
      I.geometry.attributes.gait.needsUpdate = true;
      if (!fish) m = 0.036 * walk * Math.sin(phase);
    }
    I.count >= 128 ||
      (n.position.set(u, f, d),
      n.rotation.set(S, g, m, "YXZ"),
      n.scale.setScalar(y),
      n.updateMatrix(),
      I.setColorAt(I.count, r.set(p)),
      I.setMatrixAt(I.count++, n.matrix));
  }
  let o = new Wt(),
    a = new Ut(new Float32Array(39), 3);
  o.setAttribute("position", a);
  let c = new Wr(o, new ls({ color: 16772555 })),
    h = new It(
      new Ks(0.92, 1, 32),
      new Qt({ transparent: !0, color: 12447743, side: zt }),
    );
  return (
    (c.frustumCulled = !1),
    (h.rotation.x = -Math.PI / 2),
    i.add(c, h),
    (l, u, f, d, g) => {
      for (let x of Object.values(t)) x.count = 0;
      faunaTime = u;
      f || l.valley?.draw(s, u);
      for (let x of Object.values(t))
        if (((x.visible = x.count > 0), x.visible))
          for (let R of [x.instanceMatrix, x.instanceColor])
            R.clearUpdateRanges(),
              R.addUpdateRange(0, x.count * R.itemSize),
              (R.needsUpdate = !0);
      let y = l.float;
      if (((h.visible = c.visible = !f && !!y), !c.visible)) return;
      let m = l.yaw,
        p = y.phase || 0,
        S = l.x + 0.32 * Math.cos(m),
        I = l.z - 0.32 * Math.sin(m);
      d.position.set(
        S + (y.x - S) * p,
        Ye +
          0.1 +
          (y.dip ? -0.16 : 0.04) * Math.sin(u * 8) +
          (1 - p) * (l.y - Ye + 1.6 + p * 3),
        I + (y.z - I) * p,
      ),
        h.position.set(y.x, Ye + 0.055, y.z),
        h.scale.setScalar((u * (y.dip ? 1.8 : 0.7)) % 1),
        (h.material.opacity = 0.85 - h.scale.x * 0.8);
      for (let x = 0; x <= 12; x++) {
        let R = x / 12;
        a.setXYZ(
          x,
          g.x + (d.position.x - g.x) * R,
          g.y * (1 - R) + d.position.y * R - 0.72 * R * (1 - R),
          g.z + (d.position.z - g.z) * R,
        );
      }
      a.needsUpdate = !0;
    }
  );
}
function q0() {
  let i = 0,
    e = 0,
    t = 0,
    n = 0,
    r = 0;
  function s() {
    e = t = n = r = 0;
  }
  function o(a, c) {
    if (!c) return s(), i ? ((i = 0), !0) : !1;
    if (!Number.isFinite(a) || a <= 0) return s(), !1;
    if (((e += Math.min(a, 120)), t++, e < 640 || t < 6)) return !1;
    let h = e / t;
    return (
      (e = t = 0),
      (r = h > 36 ? r + 1 : 0),
      (n = h < 22 ? n + 1 : 0),
      (h > 70 || r >= 2) && i < 3 ? (i++, s(), !0) : n >= 7 && i > 0 ? (i--, s(), !0) : !1
    );
  }
  return {
    sample: o,
    clear: s,
    get level() {
      return i;
    },
  };
}
function L0(i, e, t, n, r) {
  let s = [0.86, 1.1, 1.75][i],
    o = [335e3, 53e4, 125e4][i];
  return Math.min(r, s, Math.sqrt(o / Math.max(1, t * n))) * [1, 0.86, 0.73, 0.6][e];
}
