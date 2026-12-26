function nM(i) {
  let e = A.x,
    t = A.z,
    n = ua + (en.KeyD ? 1 : 0) - (en.KeyA ? 1 : 0),
    r = da + (en.KeyS ? 1 : 0) - (en.KeyW ? 1 : 0),
    s = nt(n, r);
  A.energy < 2 && (ep = 1), A.energy > 28 && (ep = 0);
  let o = (iu || en.ShiftLeft || en.ShiftRight) && s > 0.1 && !ep,
    a = A.mount ? (o ? 9 : 5.8) : o ? 5.65 : 3.1,
    c = !1;
  if (A.evade > 0) {
    c = !0;
    let d = A.x + M1 * i * 8,
      g = A.z + T1 * i * 8;
    ms(d, A.z) && (A.x = d), ms(A.x, g) && (A.z = g);
  } else if (s > 0.1) {
    A.haste && (a *= 1.3),
      A.frozen && (a *= .52),
      A.snared && (a *= 0.14),
      A.crouch && (a *= 0.44),
      Pe && (a *= 0.35),
      !A.ice &&
        Ne(A.x, A.z) < Ye &&
        (a = A.boat ? (A.boat === "Skiff" ? 8 : 5) : 2.05);
    let course = eyeStart?.yaw ?? A.yaw,
      d = (Ue(course) * n + pe(course) * r) / s,
      g = (Ue(course) * r - pe(course) * n) / s,
      y = A.x + d * a * i,
      m = A.z + g * a * i,
      p = (S, I) => {
        let x = snowFloor(S, I),
          R = snowFloor(A.x, A.z);
        return (
          (x - R <= 1.88 * nt(S - A.x, I - A.z) + 0.002 ||
            (on && x <= A.y + 0.09)) &&
          ms(S, I)
        );
      };
    if (
      (p(y, A.z) && ((c = tt(y - A.x) > 1e-5), (A.x = y)),
      p(A.x, m) && ((c = c || tt(m - A.z) > 1e-5), (A.z = m)),
      !Pe)
    ) {
      let S = Math.atan2(d, g) - A.facing;
      A.facing += Math.atan2(pe(S), Ue(S)) * Un(1, i * 16);
    }
  }
  A.travel += nt(A.x - e, A.z - t);
  let h = snowFloor(A.x, A.z);
  (A.swim || A.boat) &&
    (h = Xt(h, Ye + (A.boat ? 0.2 : A.dive ? -3.8 : -1.13))),
    (A.support = null);
  for (let d of Je.nodes) {
    if (d.type === "Cabin") {
      let m = zp(d, A.x, A.z);
      m != null && ((h = Xt(h, m)), (A.support = h));
    }
    if (
      (d.type === "Deck" &&
        Gn(d, A.x, A.z).every((m) => tt(m) <= 1.035) &&
        ((h = Xt(h, d.y)), (A.support = h)),
      d.type !== "Log")
    )
      continue;
    let g = A.x - d.x,
      y = A.z - d.z;
    tt(g * Ue(d.a) - y * pe(d.a)) < 1.31 &&
      tt(g * pe(d.a) + y * Ue(d.a)) < 0.55 &&
      A.y > d.y + 0.295 &&
      ((h = Xt(h, d.y + 0.387)), (A.support = h));
  }
  let l = jr(Je.world.builds, A.x, A.z);
  l || (A.up = !1),
    l && ((h = l.y + (A.up ? 2.94 : 0.22)), (A.support = h)),
    (A.sheltered = !!l && !l.data.open);
  let u = (A.indoors = !!l || Ua(A.x, A.z));
  A.dive && ((on = !1), (Qn = 0)),
    !on && !A.dive && A.y - h > 0.39 && ((on = !0), (Qn = 0));
  function f() {
    return u
      ? l || pn(A.x, A.z)?.kind === 0
        ? "wood"
        : "stone"
      : Mu(A.x, A.z) || A.support !== null
        ? "wood"
        : h < Ye + 0.035
          ? A.ice
            ? "snow"
            : "water"
          : A.ice || kn(A.x, A.z) === 4
            ? "snow"
            : (tt(A.x - 18) < 4 && A.z < 0 && A.z > -14) ||
                au("Stone", 1.72) ||
                kn(A.x, A.z) === 3
              ? "stone"
              : "grass";
  }
  on &&
    ((Qn -= 17 * i),
    (A.y += Qn * i),
    u && A.y > h + 0.46 && ((A.y = h + 0.46), (Qn = Un(Qn, 0))),
    tt(A.x - 18) < 2.6 &&
      A.z < -0.74 &&
      A.z > -13.2 &&
      A.y > 1.08 &&
      ((A.y = 1.08), (Qn = Un(Qn, 0))),
    Je.nodes.some(
      (d) =>
        d.type === "Roof" &&
        nt(d.x + pe(d.a) * 1.23 - A.x, d.z + Ue(d.a) * 1.23 - A.z) < 1.58,
    ) &&
      A.y > h + 0.14 &&
      ((A.y = h + 0.14), (Qn = Un(Qn, 0))),
    A.y <= h && ((on = !1), (Qn = 0), Pt("land"), Pt(f()))),
    on || (A.y = h),
    (A.kick = ((A.kick || 0) + (o && c ? 4.5 : 0) * i * 10) / (1 + i * 10)),
    (A.blockPose =
      (A.blockPose || 0) +
      ((A.shield && A.guard ? 1 : 0) - (A.blockPose || 0)) *
        (1 - Math.exp(-15 * i))),
    (A.shieldImpact = Math.max(0, (A.shieldImpact || 0) - i * 5.6)),
    A.guard
      ? (A.energy = Math.max(0, A.energy - i * 2))
      : o && c
        ? (A.energy = Xt(
            0,
            A.energy -
              (A.mount ? 5 : 13) * i * (1 - 0.15 * (et.s.skills.vigor || 0)),
          ))
        : !on &&
          !Pe &&
          (A.energy = Un(
            100,
            A.energy + i * (et.valley.v.expedition.sick ? 8 : 17),
          )),
    c &&
      !on &&
      (($f -= i),
      $f <= 0 && (($f = o ? 0.27 : 0.43), Pt(A.mount ? "hoof" : f()))),
    (A.anim = on ? "Jump" : Pe?.anim || (c ? (o ? "Run" : "Walk") : "Idle"));
}
