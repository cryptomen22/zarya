async function f1(i, e, t) {
  let n = new Yh({
    canvas: i,
    antialias: e.quality > 0 && !matchMedia("(pointer:coarse)").matches,
    alpha: !0,
    powerPreference: "high-performance",
  });
  n.setClearColor(0, 0);
  let r = new ws(),
    s = new Dt(56, 1, 0.08, 280),
    o = new _h(),
    a = document.getElementById("modelData"),
    c = a
      ? await o.parseAsync(
          Uint8Array.from(atob(a.textContent), (J) => J.charCodeAt(0)).buffer,
          "",
        )
      : await o.loadAsync("valley.glb"),
    h = {};
  c.scene.traverse((J) => {
    if (!J.isMesh) return;
    let { normal: le, color: ie } = J.geometry.attributes;
    if (
      !le ||
      !ie ||
      !le.array.every(Number.isFinite) ||
      J.material.transparent
    )
      throw Error("Материал " + J.name);
    (h[J.name] = J),
      (J.material = new ri({
        vertexColors: !0,
        side: ["Tent", "Tuft", "Bat", "Cabin", "Loft", "Gate"].includes(J.name)
          ? zt
          : ui,
      })),
      (J.castShadow = J.receiveShadow = !0);
  });
  let l = O0(r, h),
    u = new H(),
    f = k0(r, !n.getContext().getContextAttributes()?.alpha);
  for (let [J, le] of Object.entries(h))
    /^(Fir|Spruce|Maple|Oak|Frost)/.test(J) && io(le.material, f, "tree"),
      ["Tuft", "Reed"].includes(J) && io(le.material, f, "grass"),
      ["Stone", "Vein", "Ore"].includes(J) && io(le.material, f, "stone");
  let d = B0(r);
  f.occluders = [f.tunnel, d.group];
  let g = q0();
  function y() {
    let J = i.clientWidth,
      le = i.clientHeight;
    if (!J || !le) return;
    e.adaptive || g.sample(0, !1),
      n.setDrawingBufferSize(
        J,
        le,
        (L0(e.quality, g.level, J, le, devicePixelRatio) * e.scale) / 100,
      ),
      (s.aspect = J / le),
      s.updateProjectionMatrix();
    let ie = [0, 512, 1024, 2048][
        Math.max(0, e.shadows - Math.floor(g.level / 2))
      ],
      ye = f.sun.shadow;
    (!ie || ie !== ye.mapSize.x) &&
      (ye.map?.dispose(), (ye.map = null), ie && ye.mapSize.set(ie, ie)),
      (f.sun.castShadow = n.shadowMap.enabled = !!ie),
      (n.shadowMap.type = Xc);
  }
  y(), new ResizeObserver(y).observe(i);
  let m = new un(),
    p = h.Traveler;
  m.add(p), r.add(m);
  let S = K0(r, h, m, s, f);
  n.info.autoReset = !1;
  let I = a1(m, h, c.animations),
    x = h.ArmR.quaternion.clone(),
    R = h.Shield.clone(),
    M = h.Plate.clone(),
    T = h.Circlet.clone();
  setupFigure(h, m);
  h.Hood.add(T), p.add(M), (M.position.y = 0.09);
  let v = h.ArmL,
    b = v.quaternion.clone(),
    C = new un();
  (C.name = "ShieldGrip"),
    v.add(C),
    C.position.set(0, -0.412, 0.059),
    R.position.set(0, 0, 0.145),
    C.add(R);
  let V = new Rn().setFromEuler(new Bn(-1.39, -0.51, 0.03, "YXZ")),
    q = new Rn(),
    L = new Bn(),
    U = new sr(16759131, 0, 6, 1.6),
    G = h.Arrow.clone(),
    k = new sa(),
    w = new sa(),
    E = new It(new hs(0.09), new Qt({ color: 16739384 }));
  r.add(U, G, E), (G.visible = !1);
  let P = 1,
    B = 0.36;
  function F(J, le) {
    k.set(J.x, J.y + 1.45 + El(J), J.z),
      le
        ? w.set(le.x, le.y + 0.58 * le.s, le.z)
        : w
            .set(
              -pe(J.yaw) * Ue(J.pitch),
              -pe(J.pitch),
              -Ue(J.yaw) * Ue(J.pitch),
            )
            .multiplyScalar(22)
            .add(k),
      (P = 0),
      (B = Math.max(0.12, k.distanceTo(w) / 50)),
      G.position.copy(k),
      G.lookAt(w);
  }
  let Z = {};
  for (let J of [
    ...Object.values(Xr),
    "Hoe",
    "Axe",
    "Pick",
    "Torch",
    "Sword",
    "Bow",
    "Rod",
  ]) {
    let le = (Z[J] = h[J].clone());
    le.position.set(0, -0.415, 0.06),
      (le.rotation.x = 1.15),
      (J === "Axe" || J === "Hoe") && (le.rotation.y = Math.PI),
      df(le, J.toLowerCase(), h),
      h.ArmR.add(le);
  }
  let ee = {};
  for (let [J, [le, ie]] of Object.entries(Al)) {
    let ye = h[le].clone();
    (J.endsWith("Bar") || ["ore", "copper", "iron", "star"].includes(J)) &&
      ((ye.material = ye.material.clone()),
      ye.material.color.set(
        Fi[
          {
            turquoiseBar: 2,
            copperBar: 3,
            ironBar: 4,
            starBar: 5,
            ore: 2,
            copper: 3,
            iron: 4,
            star: 5,
          }[J]
        ],
      )),
      ye.scale.setScalar(ie * 1.25),
      ye.updateMatrixWorld(!0);
    let xe = new In().setFromObject(ye, !0),
      gt = xe.getCenter(new H());
    ye.position.set(-gt.x, -0.412 - gt.y, 0.149 - xe.min.z),
      h.ArmR.add(ye),
      (ee[J] = ye);
  }
  let z = X0(t),
    drawHunts = huntRenderer(r, h, z),
    O = z.visible,
    j = z.fires,
    D = Kb(r),
    ue = o1(r, h, z, f),
    se = [
      16777215, 16777215, 16768133, 8903577, 8376063, 12772758, 11191551,
      16758010, 16750436,
    ].map((J) => new Ae(J)),
    oe = [15597528, 16777215, 16755557, 12442111].map((J) => new Ae(J)),
    ge = Fi.map((J) => new Ae(J)),
    Ie = {},
    ce = new Et();
  for (let J of [
    ...Object.keys(jn),
    "Barrier",
    "Sails",
    "Loft",
    "Gate",
    "Porch",
    "Workshop",
    "Furniture",
    "Harvest",
    "FrostFar",
    "FirFar",
    "SpruceFar",
    "OakFar",
    "MapleFar",
  ]) {
    let le = h[J],
      ie = new ni(le.geometry, le.material, J.endsWith("Far") ? 5400 : 1e3);
    /^(Fir|Spruce|Maple|Oak|Frost|Tent|Cabin|Loft|Pillar|Stone|Beacon)/.test(
      J,
    ) && ie.layers.enable(1),
      (ie.frustumCulled = !1),
      (ie.castShadow = ie.receiveShadow = !J.endsWith("Far")),
      ie.instanceMatrix.setUsage(zi),
      [
        "Stone",
        "Vein",
        "Ore",
        "Fir",
        "Spruce",
        "Oak",
        "Frost",
        "Maple",
        "FirFar",
        "SpruceFar",
        "OakFar",
        "FrostFar",
        "MapleFar",
      ].includes(J) &&
        ie.geometry.setAttribute(
          "fracture",
          new Ai(new Float32Array(ie.instanceMatrix.count), 1),
        ),
      Jh(ie, J),
      (Ie[J] = ie),
      r.add(ie);
  }
  let X = document.createElement("canvas");
  X.width = X.height = 64;
  let ht = X.getContext("2d"),
    Fe = ht.createRadialGradient(32, 32, 1, 32, 32, 32);
  Fe.addColorStop(0, "#000d"),
    Fe.addColorStop(0.55, "#0006"),
    Fe.addColorStop(1, "#0000"),
    (ht.fillStyle = Fe),
    ht.fillRect(0, 0, 64, 64);
  let Me = new ni(
    new Ys(2, 2).rotateX(-Vt / 2),
    new Qt({ map: new zs(X), transparent: !0, opacity: 0.59, depthWrite: !1 }),
    800,
  );
  (Me.frustumCulled = !1), r.add(Me);
  function Oe(J, le, ie, ye) {
    e.shadows &&
      (ce.position.set(J, le + 0.036, ie),
      ce.rotation.set(0, 0, 0),
      ce.scale.set(ye, 1, ye * 0.86),
      ce.updateMatrix(),
      Me.setMatrixAt(Me.count++, ce.matrix));
  }
  let bt = new $a(
    new Po({
      map: Me.material.map,
      color: 16745762,
      transparent: !0,
      opacity: 0.44,
      blending: ml,
      depthWrite: !1,
    }),
  );
  (ht.globalCompositeOperation = "source-in"),
    (ht.fillStyle = "white"),
    ht.fillRect(0, 0, 64, 64),
    Me.material.color.set(0),
    bt.scale.setScalar(3.45),
    r.add(bt);
  let ze = new sr(16742438, 6, 7, 1.7);
  r.add(ze);
  let Y = new sl(
      [
        [0, -1],
        [0.8, -0.87],
        [1, -0.52],
        [0.81, -0.15],
        [0.4, 0.37],
        [0, 1],
      ].map((J) => new He(...J)),
      7,
    ),
    N = [];
  for (let J = 0; J < Y.attributes.position.count; J++) {
    let le = Y.attributes.position.getY(J);
    Y.attributes.position.setX(
      J,
      Y.attributes.position.getX(J) + 0.44 * pe(4 * le) * Xt(le, 0) + 0.48 * le,
    ),
      N.push(
        ...new dn(16775334).lerp(new dn(16733958), fn((le + 0.68) * 0.8, 0, 1)),
      );
  }
  Y.setAttribute("color", new At(N, 3));
  let te = new ni(Y, new Qt({ vertexColors: !0, side: zt }), 2100);
  (te.frustumCulled = !1), r.add(te);
  let fe = [],
    me = new ni(new hs(1, 6, 4), new Qt(), 140);
  me.setColorAt(0, new dn(0xffffff));
  (me.frustumCulled = !1), r.add(me);
  function de(J) {
    const chips = [6, 9, 11][Math.max(0, e.quality - g.level)];
    for (let le = 0; le < chips && fe.length < 60; le++)
      fe.push({
        x: J.x,
        y: J.y + 0.8,
        z: J.z,
        dx: St(-2.1, 2.1),
        dy: St(1.3, 4),
        dz: St(-2.1, 2.1),
        life: St(0.62, 1.07),
        c: new dn(
          {
            wood: 16758880,
            stone: 12041932,
            ore: 6551507,
            copper: Fi[3],
            iron: Fi[4],
            star: Fi[5],
            berry: 16733780,
          }[J.drop] || 16764053,
        ),
      });
  }
  function Le(J, le, ie, ye, xe, gt, Ve) {
    ce.position.set(le, ie, ye),
      ce.rotation.set(
        0,
        le + ie,
        J === te ? pe(9 * le + ye) * 0.17 : ye * 0.09,
      ),
      ce.scale.set(xe, gt, xe),
      ce.updateMatrix(),
      J.setColorAt(J.count, Ve),
      J.setMatrixAt(J.count++, ce.matrix);
  }
  let Re = new dn(16763954),
    We = new dn(16774566);
  function Ct(J, le, ie) {
    let ye = 1 / 0;
    te.count = 0;
    for (let xe of j) {
      let gt = nt(s.position.x - xe.x, s.position.z - xe.z);
      if (!(gt > 44)) {
        gt < ye && ((ye = gt), ze.position.set(xe.x, xe.y + 1, xe.z));
        for (let Ve = 0; Ve < 10; Ve++) {
          let xt = Ve < 5 ? 0.203 : 0.225,
            qt = 0.265 + 0.082 * pe(8 * J + Ve * 27) + (Ve % 3) * 0.047;
          Le(
            te,
            xe.x + pe(Ve * 4) * xt,
            xe.y + qt * 0.82 + 0.15,
            xe.z + Ue(Ve * 4) * xt,
            Ve < 5 ? 0.192 : 0.125,
            qt,
            Ve < 5 ? We : Re,
          );
        }
        Le(te, xe.x, xe.y + 0.52, xe.z, 0.245, 0.637 + 0.122 * pe(J * 9), We);
        for (let Ve = 0; Ve < 9; Ve++) {
          let xt = (J * 0.62 + Ve * 0.437) % 1;
          Le(
            te,
            xe.x + 0.33 * pe(Ve + 5 * xt) + xt * 0.44,
            xe.y + 0.66 + 1.6 * xt,
            xe.z + 0.28 * Ue(Ve * 2),
            0.024 * (1 - xt),
            0.052 * (1 - xt),
            Re,
          );
        }
      }
    }
    if (
      ((bt.visible = ye < 21),
      bt.position.copy(ze.position).lerp(s.position, 0.065),
      (bt.position.y -= 0.38),
      (bt.material.opacity = 0.41 + pe(J * 8) * 0.055),
      (ze.intensity = ye < 16 ? 7.6 + pe(J * 11) : 0),
      (me.count = 0),
      (fe = fe.filter((xe) => {
        (xe.dy -= 9 * le),
          (xe.x += xe.dx * le),
          (xe.y += xe.dy * le),
          (xe.z += xe.dz * le);
        let gt = Mt(xe.x, xe.z) + 0.035;
        return (
          xe.y < gt &&
            ((xe.y = gt),
            (xe.dy = Math.abs(xe.dy) * 0.39),
            (xe.dx *= 0.7),
            (xe.dz *= 0.7)),
          (xe.life -= le),
          Le(me, xe.x, xe.y, xe.z, 0.105 * xe.life, 0.19 * xe.life, xe.c),
          xe.life > 0
        );
      })),
      ie)
    )
      for (
        let xe = 0;
        xe < [28, 48, 72][Math.max(0, e.quality - g.level)];
        xe++
      ) {
        let gt = m.position.x,
          Ve = m.position.z;
        (gt += ((xe * 17 - (gt % 28) + 42) % 28) - 14 + pe(J + xe)),
          (Ve += ((xe * 19.21 - (Ve % 28) + 42) % 28) - 14),
          Le(
            me,
            gt,
            Mt(gt, Ve) + 1.25 + 0.58 * pe(xe + J),
            Ve,
            0.022,
            0.024,
            We,
          );
      }
    for (let xe of [me, te])
      if (xe.count)
        (xe.instanceMatrix.clearUpdateRanges(),
        xe.instanceMatrix.addUpdateRange(0, xe.count * 16),
        (xe.instanceMatrix.needsUpdate = !0)),
          xe.instanceColor &&
            xe.count &&
            (xe.instanceColor.clearUpdateRanges(),
            xe.instanceColor.addUpdateRange(0, xe.count * 3),
            (xe.instanceColor.needsUpdate = !0));
  }
  let Ce = new It(
    void 0,
    new Qt({ transparent: !0, opacity: 0.57, side: zt, depthWrite: !1 }),
  );
  r.add(Ce);
  let ke = new as(),
    _e = new qn(),
    rt = new it(),
    Ge = new Bs(),
    at = new sa(),
    Xe = new sa(),
    Ot = new dn(16777215),
    Q = new dn(2.5, 0.73, 0.33),
    ve = new dn(3, 3, 4);
  function he(J, le, ie, ye, xe, gt = null, Ve = null) {
    let {
      x: xt,
      z: qt,
      y: gs,
      yaw: ga,
      pitch: Xn,
      facing: fo,
      anim: xa,
      hour: oi,
      tool: Kr,
    } = ie;
    d.update(ye ? 0 : xt, ye ? 0 : qt, ye ? 100 : e.range);
    let xs = ye ? 0 : El(ie),
      Xi = !Ve && (ie.fpp || (!ye && ie.indoors));
    if (
      ((G.visible = !ye && P < 1),
      G.visible &&
        ((P = Math.min(1, P + le / B)),
        G.position.lerpVectors(k, w, P),
        (G.position.y += 0.15 * pe(P * Vt))),
      (E.visible = !ye && !!ie.float),
      E.visible &&
        E.position.set(ie.float.x, Ye + 0.07 + 0.046 * pe(5 * J), ie.float.z),
      ye)
    ) {
      let ae = 0.074 * pe(0.128 * J);
      if (
        ((xt = 2.36),
        (qt = 2.02),
        (gs = Mt(xt, qt)),
        (fo = -0.58),
        (xa = "Idle"),
        (Kr = null),
        (oi = 6.97),
        (s.fov = fn(55 / s.aspect ** 0.55 + 5, 38, 58)),
        s.position.set(
          0.57 + 8.48 * pe(ae),
          2.63 + 0.115 * pe(J * 0.21),
          8.48 * Ue(ae),
        ),
        s.lookAt(0.32, 2.05, 0),
        gt !== null)
      ) {
        oi = gt;
        let pt = hf(oi, Xe);
        pt.y < 0 && pt.negate(),
          (s.fov = 68),
          s.position.set(0, 13, 0),
          s.rotation.set(
            Math.asin(pt.y) - 0.13,
            Math.atan2(-pt.x, -pt.z) + 0.19,
            0,
            "YXZ",
          );
      }
    } else if (Ve) {
      (oi = Ve.hour),
        (s.fov = Ve.fov),
        s.rotation.set(-Ve.pitch, Ve.yaw, 0, "YXZ");
      let ae = xt + pe(Ve.yaw) * Ve.radius,
        pt = qt + Ue(Ve.yaw) * Ve.radius;
      s.position.set(ae, Math.max(Ne(ae, pt) + 0.28, gs + Ve.height + xs), pt),
        (m.visible = Ve.hero && Ve.radius > 1);
    } else if (Xi) S.eyes(ie, xe, le);
    else {
      (Xn = fn(Xn, -1.29, 1.04)),
        (s.fov = pref.view || (s.aspect < 1.5 ? 66 : 56)),
        xe && (Xn = Xt(Xn, 0.74)),
        at.set(xt, gs + xs + 1.34, qt);
      let ae = Math.max(-0.18, Xn);
      Xe.set(pe(ga) * Ue(ae), pe(ae), Ue(ga) * Ue(ae));
      let pt = pref.distance;
      Ge.set(at, Xe), (Ge.far = pt + 0.26);
      let Ci = Ge.intersectObjects(f.occluders, !0)[0];
      Ci && (pt = Un(pt, Xt(0.34, Ci.distance - 0.24)));
      for (let Be of z.local) {
        if (
          Be.dead ||
          Be.mob ||
          Be.type === "Fire" ||
          Be.type === "Deck" ||
          Be.type === "Log" ||
          Be.type === "Roof" ||
          tt(Be.x - xt) > 7 ||
          tt(Be.z - qt) > 7
        )
          continue;
        let bn = Be.x - xt,
          gr = Be.z - qt,
          W = (bn * Xe.x + gr * Xe.z) / Ue(ae) ** 2;
        if (W < 0.08 || W > pt + 1) continue;
        let _ = Be.drop === "wood",
          ne =
            Be.type === "Cabin" || _
              ? 7
              : Be.type === "Pillar"
                ? 4.55
                : Be.type === "Beacon"
                  ? 3.64
                  : Be.type === "Tent"
                    ? 2.15
                    : ["Wall", "WindowWall"].includes(Be.type)
                      ? 1.74
                      : 1.27,
          re = _
            ? at.y + W * Xe.y > Be.y + 1.48 * Be.s
              ? 1.33
              : 0.43
            : Be.r + 0.15;
        nt(bn - Xe.x * W, gr - Xe.z * W) < re &&
          at.y + W * Xe.y < Be.y + Be.s * ne &&
          (pt = Un(pt, Xt(0.45, W - re)));
      }
      for (let Be = 0.3; Be < pt; Be += 0.23)
        if (Mt(xt + Be * Xe.x, qt + Be * Xe.z) > at.y + Xe.y * Be - 0.2) {
          pt = Be;
          break;
        }
      for (let Be of z.local)
        if (Be.type === "Roof" && nt(Be.x - xt, Be.z - qt) < 8)
          for (let bn = 0.45; bn < pt; bn += 0.18) {
            let gr = xt + Xe.x * bn - Be.x,
              W = qt + Xe.z * bn - Be.z,
              _ = gr * Ue(Be.a) - W * pe(Be.a),
              ne = gr * pe(Be.a) + W * Ue(Be.a);
            if (
              tt(_) < 1.19 &&
              ne > -0.39 &&
              ne < 2.69 &&
              tt(at.y + bn * Xe.y - (Be.y + 1.74 + 0.24 * ne)) < 0.26
            ) {
              pt = bn;
              break;
            }
          }
      s.position.copy(at).addScaledVector(Xe, pt),
        s.lookAt(at),
        Xn < ae && s.rotateX(ae - Xn),
        (m.visible = pt > 1.04);
    }
    if (
      (ye ? (m.visible = !0) : Ve || (s.fov += ie.kick || 0),
      s.updateProjectionMatrix(),
      s.updateMatrixWorld(),
      ke.setFromProjectionMatrix(
        rt.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse),
      ),
      (m.rotation.x = 0),
      (m.scale.y = !ye && ie.crouch ? 0.76 : 1),
      m.position.set(xt, gs + xs, qt),
      (m.rotation.y = fo),
      v.quaternion.copy(b),
      h.ArmR.quaternion.copy(x),
      (m.visible || ie.mount) && I(xa, le, ye ? null : ie),
      xs)
    )
      for (let ae of ["L", "R"])
        h["Hip" + ae].rotation.set(-1, 0, ae === "L" ? 0.62 : -0.62),
          (h["Knee" + ae].rotation.x = 1.2);
    if (
      ((T.visible = !ye && ie.plate && ie.armor >= 3),
      M.material.color.set(
        { jersey: 12416315, gilded: 16760900, arcane: 13272831 }[ie.suit] ||
          Fi[ie.armor] ||
          16777215,
      ),
      (M.visible = !ye && ie.plate),
      (R.visible = !ye && ie.shield),
      b.copy(v.quaternion),
      R.visible)
    ) {
      let ae = ie.blockPose || 0,
        pt = ie.shieldImpact || 0;
      v.quaternion.slerp(V, ae),
        v.rotateX(-0.21 * (1 - ae) + 0.16 * pt),
        q.setFromEuler(
          L.set(0.06 + 0.13 * pt, 1.34 * (1 - ae) + 0.1 * ae, 0.1 * ae, "YXZ"),
        ),
        C.quaternion.copy(v.quaternion).invert().multiply(q);
    }
    if ((x.copy(h.ArmR.quaternion), ye)) m.rotation.x = 0;
    else {
      if (
        ((m.rotation.x = ie.swim ? -0.69 : ie.sleep ? -1.41 : 0),
        ie.sleep && (m.position.y += 0.22),
        ie.sitting || ie.boat || ie.swim)
      ) {
        (ie.sitting || ie.boat) && (m.position.y -= 0.32);
        for (let ae of ["L", "R"]) {
          let pt = ae === "L" ? 1 : -1;
          (h["Hip" + ae].rotation.x = ie.swim ? pt * 0.48 * pe(J * 6) : -1.36),
            (h["Knee" + ae].rotation.x = ie.swim ? 0.23 : 1.4),
            (h["Arm" + ae].rotation.x = ie.swim
              ? pt * 1.1 * pe(J * 5)
              : -1 + 0.45 * pe(J * (ie.boat ? 5 : 2)));
        }
      }
      ie.action && h.ArmR.rotateX(-1.82 * pe(Math.PI * ie.action));
    }
    !ye && ie.float && h.ArmR.rotateX(-0.65 + (ie.reel || 0));
    for (let ae in Z)
      (Z[ae].visible = ae === Kr),
        Z[ae].userData.detail &&
          (Z[ae].userData.detail.visible = ie.grade >= 3),
        ae === Kr &&
          Z[ae].material.color.set(
            ie.legend ? 16760650 : Fi[ie.grade] || 16777215,
          );
    for (let ae in ee) ee[ae].visible = !ye && !xe && ae === ie.item;
    !ye && !xe && ee[ie.item] && h.ArmR.rotateX(-0.62),
      (ie.fxTier = Math.max(0, e.quality - g.level)),
      (f.uniforms.iceCover.value = !ye && ie.ice ? 1 : 0),
      (f.uniforms.gust.value = ye ? 1 : (ie.wind ?? 1)),
      f.update(J, oi, s, m.position, e, ye),
      ue.update(xt, qt, J, e, ke, ye, oi, g.level),
      D(J, s.position, ie.fxTier, !ye && ie.ice && ie.rain && !ie.indoors),
      (Me.visible = !!e.shadows),
      (Me.count = 0),
      (!Ve || m.visible) && Oe(xt, Ne(xt, qt), qt, 0.61);
    for (let ae of Object.values(Ie)) ae.count = 0;
    let ya = ye ? 99 : Math.max(48, e.range * [1, 0.96, 0.86, 0.73][g.level]);
    U.intensity = 0;
    let mr = 144;
    for (let ae of O) {
      if (
        ((Xi || (Ve && !m.visible)) && ie.mount === ae && !ye) ||
        ae.hidden ||
        (ye && ae.hostile) ||
        (ae.dead && !ae.fall)
      )
        continue;
      let pt = ae.x - xt,
        Ci = ae.z - qt,
        Be = pt * pt + Ci * Ci;
      if (Be > ya * ya || (Be > 2304 && ae.drop !== "wood" && !ae.landmark))
        continue;
      let bn = ae.drop === "wood";
      if (
        (Be > 1250 && !bn && ae.drop && !ae.landmark) ||
        (Be > (e.shadows ? 280 : 42) &&
          (_e.center.set(ae.x, ae.y + (bn ? 3.4 : 0.72) * ae.s, ae.z),
          (_e.radius =
            (bn
              ? 5.1
              : ae.type === "Pillar"
                ? 6
                : ae.type === "Cabin"
                  ? 7.6
                  : 3.1) * ae.s),
          !ke.intersectsSphere(_e)))
      )
        continue;
      let gr =
          bn &&
          Be >
            (ye
              ? 850
              : pref.trees ** 2 ||
                [144, 324, 1600][Math.max(0, e.quality - g.level)]),
        W = Ie[ae.data?.loft ? "Loft" : ae.type + (gr ? "Far" : "")];
      Y0(ae, W, J, le, Be, !Ve && !xe && !ye && ie.target === ae),
        vl(ce, ae),
        ae.fall && fallingTrunk(ae, ce, le, ie, de),
        bn &&
          !ae.fall &&
          (ce.rotation.z +=
            0.014 *
            f.uniforms.gust.value *
            pe(1.75 * J + 0.27 * ae.x + 0.38 * ae.z)),
        ce.scale.setScalar(ae.s),
        ce.updateMatrix(),
        !(W.count >= W.instanceMatrix.count) &&
          ((ae.type === "Guardian" || ae.type === "Wolf") &&
            W.setColorAt(W.count, ae.boss ? (ae.type === "Wolf" ? ve : Q) : Ot),
          bn && W.setColorAt(W.count, oe[ye ? 1 : ie.season || 0]),
          ae.npc && W.setColorAt(W.count, se[ae.role]),
          W.geometry.attributes.fracture &&
            W.geometry.attributes.fracture.setX(
              W.count,
              ae.integrity ? 1 - ae.hp / ae.integrity : 0,
            ),
          ae.mineral && W.setColorAt(W.count, ge[ae.mineral]),
          W.setMatrixAt(W.count++, ce.matrix),
          ae.type === "Posts" &&
            !ae.town.open &&
            Ie.Barrier.setMatrixAt(Ie.Barrier.count++, ce.matrix),
          ae.type === "Mill" &&
            (ce.position.set(ae.x, ae.y + 2.46, ae.z + 1.36),
            ce.rotation.set(0, 0, J * 0.8),
            ce.updateMatrix(),
            Ie.Sails.setMatrixAt(Ie.Sails.count++, ce.matrix)),
          ae.type === "LampPost" &&
            Be < mr &&
            ((mr = Be),
            U.position.set(0.458, 1.77, 0.2).applyMatrix4(ce.matrix),
            (U.intensity = oi < 6 || oi > 17 ? 9 : 1)),
          ae.type === "Cabin"
            ? (ae.data.porch &&
                (Ie.Porch.setMatrixAt(Ie.Porch.count++, ce.matrix),
                !ae.data.furniture &&
                  Be < mr &&
                  ((mr = Be),
                  U.position.set(0, 1.87, 3.05).applyMatrix4(ce.matrix),
                  (U.intensity = 6))),
              ae.data.workshop &&
                Ie.Workshop.setMatrixAt(Ie.Workshop.count++, ce.matrix),
              ae.data.open || Ie.Gate.setMatrixAt(Ie.Gate.count++, ce.matrix),
              ae.data.furniture &&
                (Ie.Furniture.setMatrixAt(Ie.Furniture.count++, ce.matrix),
                Be < mr &&
                  ((mr = Be),
                  U.position.set(-0.61, 1.86, -1.57).applyMatrix4(ce.matrix),
                  (U.intensity = 6))))
            : ae.type === "Plot" &&
              ae.ripe &&
              !ae.data.crop &&
              Ie.Harvest.setMatrixAt(Ie.Harvest.count++, ce.matrix),
          Be < 490 &&
            ae.type !== "Roof" &&
            Oe(
              ae.x,
              ae.type === "Bat" ? Ne(ae.x, ae.z) : ae.y,
              ae.z,
              ae.drop === "wood" ? 1.65 : ae.mob ? 0.48 : ae.r + 0.49,
            ),
          ae.bump > 0 && (ae.bump -= le));
    }
    Me.instanceMatrix.clearUpdateRanges(),
      Me.count && Me.instanceMatrix.addUpdateRange(0, Me.count * 16),
      Me.count && (Me.instanceMatrix.needsUpdate = !0);
    for (let ae of Object.values(Ie)) {
      if (((ae.visible = ae.count > 0), !ae.visible)) continue;
      ae.instanceColor &&
        ae.count &&
        (ae.instanceColor.clearUpdateRanges(),
        ae.instanceColor.addUpdateRange(0, ae.count * 3),
        (ae.instanceColor.needsUpdate = !0));
      let pt = ae.geometry.attributes.fracture;
      pt &&
        (pt.clearUpdateRanges(),
        pt.addUpdateRange(0, ae.count),
        (pt.needsUpdate = !0));
      let Ci = ae.geometry.attributes.gait;
      Ci &&
        (Ci.clearUpdateRanges(),
        Ci.addUpdateRange(0, ae.count * 4),
        (Ci.needsUpdate = !0)),
        ae.instanceMatrix.clearUpdateRanges(),
        ae.instanceMatrix.addUpdateRange(0, ae.count * 16),
        (ae.instanceMatrix.needsUpdate = !0);
    }
    Ct(J, le, oi < 6 || oi > 18),
      (Ce.visible = !!xe),
      xe &&
        ((Ce.geometry = h[xe.type].geometry),
        Ce.position.set(xe.x, xe.y, xe.z),
        (Ce.rotation.y = xe.a),
        Ce.material.color.set(xe.ok ? 8060861 : 16733525)),
      S.prepare(ie, J, ye, xe || Ve),
      n.info.reset(),
      (r.backgroundIntensity = ie.flash ? 1.6 : 1),
      !ye && Xi && !xe && S.pose(ie, J),
      E.visible &&
        (u.set(0, 1.69, -0.31),
        Xi && !xe ? S.tipWorld(u) : Z.Rod.localToWorld(u)),
      l(ie, J, ye, E, u),
      f.pool.reflect(
        n,
        s,
        J,
        pref.reflect === "auto"
          ? e.quality === 2 && !g.level
            ? 2
            : 0
          : +pref.reflect,
        ue.nearWater && !ie.ice,
      ),
      drawHunts(J, ye),
      n.render(r, s),
      !ye && Xi && !xe && S.draw(n);
  }
  return {
    arrive: (J) => {
      ue.arrive(J.x, J.z, e), d.update(J.x, J.z, e.range);
    },
    shoot: F,
    aim: (J, le) => S.aim(J, z.local, le),
    stats: ue.stats,
    adapt(J, le) {
      if (!le) {
        g.clear();
        return;
      }
      g.sample(J, e.adaptive) && y();
    },
    renderer: n,
    rig: m,
    camera: s,
    land: f,
    fires: j,
    resize: y,
    render: he,
    world: z,
    nodes: z.local,
    add: z.build,
    mobs: z.mobs,
    burst: de,
  };
}
function Kb(i) {
  let t = new Wt(),
    n = new Ut(new Float32Array(3 * 560), 3).setUsage(zi);
  t.setAttribute("position", n);
  let r = new Ls(
    t,
    new cs({
      color: 14216447,
      size: 0.058,
      opacity: 0.69,
      transparent: !0,
      depthWrite: !1,
    }),
  );
  return (
    (r.frustumCulled = !1),
    i.add(r),
    (s, o, a, blizzard) => {
      let c = blizzard ? 1 : Ir(o.x, o.z);
      if (((r.visible = c > 0.08), !r.visible)) return;
      let h = [150, 340, 560][a];
      (r.material.opacity = 0.68 * c),
        r.material.color.set(13033471),
        t.setDrawRange(0, h);
      for (let l = 0; l < h; l++) {
        let u = (f) => f - 22 * Math.floor(f / 22) - 11;
        n.setXYZ(
          l,
          u(l * 17.753 + s * (blizzard ? 3.3 : 1.6) + pe(l * 6.45 + s) - o.x),
          u(l * 69.2 - s * (1.6 + (l % 7) * 0.18) - o.y),
          u(l * 8.756 + Ue(s + l) - o.z),
        );
      }
      (n.needsUpdate = !0), r.position.copy(o);
    }
  );
}

// A hinged trunk accelerates under gravity, then rebounds against the slope.
function fallingTrunk(tree, obj, dt, player, burst) {
  const yaw = tree.direction;
  if (tree.fall === 1) {
    tree.velocity = 0.6;
    tree.angle = 0;
    tree.impact = false;
    const reach = 3.4 * tree.s;
    const surface = snowFloor(
      tree.x - Math.cos(yaw) * reach,
      tree.z + Math.sin(yaw) * reach,
    );
    tree.stopAngle = fn(
      Math.PI / 2 - Math.atan2(surface - tree.y, reach),
      1.05,
      1.78,
    );
  }
  tree.fall = Math.max(0, tree.fall - dt * 0.62);
  tree.velocity += dt * (1.7 + 6 * Math.sin(tree.angle));
  tree.angle += tree.velocity * dt;
  if (tree.angle >= tree.stopAngle) {
    tree.angle = tree.stopAngle;
    tree.velocity *= -0.17;
    if (!tree.impact) {
      tree.impact = true;
      const dx = tree.x - player.x,
        dz = tree.z - player.z;
      const pan =
        (dx * Math.cos(player.yaw) - dz * Math.sin(player.yaw)) /
        Math.max(1, Math.hypot(dx, dz));
      if (tree.fall > 0) Pt("timber", pan, 1 / (1 + 0.09 * Math.hypot(dx, dz)));
      burst(tree);
    }
  }
  obj.rotation.set(0, yaw, tree.angle, "YXZ");
  obj.position.y -= Math.max(0, 1 - 5 * tree.fall) ** 2 * 2;
}
