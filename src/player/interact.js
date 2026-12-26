function sp() {
  if (pr) return;
  if (Kt) return pa();
  A.action = 1;
  let i = fa();
  if (An[i?.type] || i?.type === "Bench") return openShop(i.type, i);
  if (i?.type === "FarmGate") {
    if (Fn(i) < 1.28) return be("Отойдите от калитки");
    let r = (i.data.open ? [-(i.data.swing || 1)] : [1, -1]).find((s) => {
      let o = Kl(i, s),
        [a, c] = Gn(o, A.x, A.z);
      return tt(a) < 1.39 && tt(c) < 0.46
        ? !1
        : !Je.world.builds.some(
            (h) =>
              h !== i &&
              nt(h.x - o.x, h.z - o.z) < h.r + 1 &&
              !(Bi(h.type) && Xl({ ...o, y: i.y }, h)),
          );
    });
    if (!r) return be("Освободите проход у калитки");
    i.data.open || (i.data.swing = r),
      (i.data.open = !i.data.open),
      Object.assign(i, Kl(i, r)),
      Je.world.touch(),
      Pt("door"),
      an();
    return;
  }
  if (i?.type === "Posts")
    return i.town.open && tt(A.z - i.z) < 0.65 && tt(A.x - i.x) < 1.26
      ? be("Отойдите от шлагбаума")
      : ((i.town.open = !i.town.open),
        Pt("door"),
        an(),
        be(i.town.open ? "Ворота открыты" : "Ворота закрыты"));
  if (i?.townProp || i?.npc) return et.open(5, i);
  if (i?.pet) return et.open(3, i);
  if (i?.type === "Cabin") {
    let [n, r] = Gn(i, A.x, A.z);
    if (i.part === "stairs") {
      if (!A.indoors || A.mount || on || jr([i], A.x, A.z) !== i)
        return be("Зайдите внутрь");
      if (tt(n - 1.25) > 1.46 || r > 0.25)
        return be("Подойдите ближе к лестнице");
      (pr = { house: i, x: A.x, z: A.z, up: A.up, time: 0 }),
        (Pe = null),
        (yi = !1),
        (A.swing = 0);
      return;
    }
    if (i.part === "door") {
      if (i.data.open && tt(r - 2) < 0.54 && tt(n) < 1.22)
        return be("Отойдите от двери");
      (i.data.open = !i.data.open), Pt("door"), an();
      return;
    }
    if (i.part === "workshop") return openShop("Bench", i);
    if (i.part === "chest") return openShop("Chest", i);
    if (i.part === "bed") {
      if (!uo()) return be("Спать можно ночью");
      A.hour >= 18 && Fl(),
        (A.sleep = 1.35),
        (A.hour = 7.3),
        (A.food = Xt(0, A.food - 8)),
        (A.life = A.energy = 100),
        (et.s.temp = 36.8),
        an();
      return;
    }
    return;
  }
  if (i?.type === "Fire" || i?.type === "Furnace") return openShop(i.type, i);
  if (i?.type === "Plot") return openShop("Plot", i);
  if (Qe.item === "rod") return U1();
  if (A.mount) return (A.mount = null), an(), be("Вы спешились");
  if (["Beacon", "Chest"].includes(fa()?.type)) return pa();
  if (mu.includes(Qe.item)) return op();
  if (et.valley.hooks[3].use(Qe.item)) return;
  let e = pp[Qe.item];
  if (e)
    return A.food >= 100 && A.life >= 100
      ? be("Вы сыты")
      : ((A.action = 1),
        Kn[Qe.item]--,
        (A.food = Un(100, A.food + e)),
        (A.life = Un(100, A.life + e * 0.27)),
        Ki(),
        Pt("eat"),
        be("Сытость " + Math.round(A.food) + "%"));
  let t = fa();
  if (t && (!t.drop || t.type === "Berry")) return pa();
  be("Наведите прицел на предмет");
}
function U1() {
  if (A.ice) return be(fieldText("Водоём замёрз", "The water is frozen"));
  if (Qe.wear.rod === 0) return be("Удочка сломана \xB7 ремонт в дневнике");
  if (sn) {
    (sn = et.valley.hook(sn, dr)), sn || (A.float = null);
    return;
  }
  for (let i = 2; i < 10; i += 0.5) {
    let e = A.x - pe(A.yaw) * i,
      t = A.z - Ue(A.yaw) * i;
    if (Mt(e, t) < Ye - 0.18) {
      let n = et.valley.v.bait > 0;
      return (
        n && et.valley.v.bait--,
        (sn = {
          bait: n,
          start: dr,
          x: A.x,
          z: A.z,
          bite:
            dr +
            (n ? 0.72 : 1) * St(1.8, 4.3) * (1 - 0.115 * (Qe.levels.rod - 1)),
        }),
        (A.reel = 0),
        (A.float = { x: e, z: t, phase: 0 }),
        Pt("water"),
        be("Ждите поклёвки\u2026")
      );
    }
  }
  be("Встаньте у берега лицом к воде");
}
