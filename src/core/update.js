function iM(i) {
  if (pr) return V1(i);
  (dr += i),
    (A.evade = Math.max(0, (A.evade || 0) - i)),
    (nu = Math.max(0, nu - i)),
    sn &&
      !sn.signalled &&
      dr >= sn.bite &&
      ((sn.signalled = !0), Pt("bite"), be("Клюёт! Подсеките ударом", 1100)),
    sn &&
      (dr > (sn.tug ? sn.tug + 5 : sn.bite + 2) ||
        nt(A.x - sn.x, A.z - sn.z) > 2) &&
      ((sn = null), be("Рыба ушла")),
    sn || (A.float = null),
    (co -= i),
    (yi || en.KeyE) && !Kt && pa(),
    Pe &&
      ((Pe.t += i),
      Pe.item === "bow" &&
        !Pe.released &&
        Pe.t > 0.17 &&
        ((Pe.released = !0), Pt("bow"), Je.shoot(A, Pe.obstacle)),
      Pe.t > 0.54 * Pe.duration && !Pe.struck && ((Pe.struck = !0), tM(Pe.n)),
      Pe && Pe.t >= Pe.duration && (Pe = null)),
    et.valley.tick(i, dr, sn),
    nM(i),
    (A.hour += i / 15),
    A.hour >= 24 && ((A.hour -= 24), Fl());
  let e =
      au("Fire", 5.2) ||
      au("Tent", 3.46) ||
      A.indoors ||
      Je.nodes.some(
        (c) =>
          c.type === "Roof" &&
          nt(c.x + pe(c.a) * 1.23 - A.x, c.z + Ue(c.a) * 1.23 - A.z) < 1.58,
      ),
    t = et.s.temp < 35 && !e;
  (A.warm = e),
    (A.cold = t),
    et.update(i, e, uo()),
    (A.food = Xt(0, A.food - i * (A.anim === "Run" ? 0.53 : 0.26)));
  let n =
    !tu &&
    !on &&
    Je.fires.some((c) => !c.dead && Fn(c) < 0.49 * c.s && tt(A.y - c.y) < 0.6);
  n && !A.burning && (Pt("hurt"), be("Огонь! Отойдите от костра", 1300)),
    (A.burning = n);
  let r = !tu && A.food === 0,
    s = (n ? 10 : 0) + (r ? 2 : 0),
    o = !n && e && A.food > 25 ? 0.87 : 0;
  if (
    ((A.life = fn(A.life + i * (o - s), 0, 100)),
    R1(i, uo()),
    et.town.tick(i),
    b1(),
    ho.size < tn.length)
  )
    for (let c of tn)
      !ho.has(c.id) &&
        Fn(c) < 6.5 &&
        (ho.add(c.id),
        Pt("get"),
        ho.size === tn.length
          ? ((Kn.ore = (Kn.ore || 0) + 12),
            Ki(),
            be("Все камни найдены \u2022 +12 руды", 4e3))
          : (an(), be(c.name + " \u2022 Открыт переход на карте", 3100)));
  let a = pn(A.x, A.z);
  if (
    ((A.village = a?.kind === 0 && Fn(a) < 17),
    a &&
      Fn(a) < 13 &&
      x1 !== a.id &&
      ((x1 = a.id), be(a.name + " \xB7 " + a.detail, 3200)),
    A.life === 0)
  ) {
    (Pe = null), (A.swing = 0), Yt("dead");
    return;
  }
  dr - A1 > 8 && scheduleWorldSave();
}
