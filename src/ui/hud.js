let nextAimCheck = 0;
function rM() {
  let { warm: i, cold: e } = A;
  // Actions still pick immediately. Passive reticle queries run at up to 30 Hz.
  if (Pe?.n) su = Pe.n;
  else if (dr >= nextAimCheck || su?.dead || su?.hidden) {
    nextAimCheck = dr + 1 / 30;
    su = fa();
  }
  let t = su;
  (A.target = t), (A.swing = Pe ? Pe.t / Pe.duration : 0);
  let n = Kt
    ? "check"
    : t?.townProp ||
        t?.npc ||
        t?.pet ||
        ["Cabin", "Plot", "Furnace", "Fire"].includes(t?.type)
      ? "hand"
      : Qe.item === "bow" || Qe.item === "rod"
        ? Qe.item
        : t?.type === "Chest" || t?.type === "Beacon"
          ? t.type
          : A.tool === "Sword"
            ? "sword"
            : A.tool === "Pick"
              ? "pick"
              : t?.type === "Berry"
                ? "berry"
                : t && !t.drop
                  ? t.type
                  : "axe";
  K("cross").hidden === !!(A.fpp || A.indoors) &&
    (K("cross").hidden = !(A.fpp || A.indoors)),
    K("cross").classList.toggle("locked", !!t && !Kt),
    n !== I1 && ((K("hit").innerHTML = Zi(n)), (I1 = n));
  let r = Kt
    ? ((Kt.type === "Table" ||
        Kt.type === "Deck" ||
        gn(Kt.type) ||
        Bi(Kt.type)) &&
      lp().snapped
        ? "Стык \u2022 "
        : "Поставить \u2022 ") + jn[Kt.type][0]
    : t && !t.dead
      ? t.type === "Cabin"
        ? t.label || "Стена"
        : t.type === "FarmGate"
          ? t.data.open
            ? "Закрыть калитку"
            : "Открыть калитку"
          : t.name +
            (t.hp > 1 && (!t.hunt || t.awake)
              ? "  \xB7  " + Math.ceil(t.hp)
              : t.type === "Tent" && uo()
                ? "  \xB7  Спать"
                : "")
      : "";
  !Kt &&
    t?.mineral &&
    !t.dead &&
    (r +=
      " \xB7 " +
      dp[t.mineral] +
      (Qe.levels.pick < t.mineral - 1
        ? " \xB7 Кирка: " + xr[t.mineral - 1]
        : "")),
    (r = translate(r)),
    K("target").textContent !== r && (K("target").textContent = r);
  let s = K("hunger");
  A.food === 0 && !tu
    ? s.hidden && ((s.hidden = !1), A.burning || be("Вы голодны"))
    : s.hidden || (s.hidden = !0);
  for (let f of ["life", "food", "energy"]) {
    let d = f === "food" ? Math.ceil(A.food) : Math.round(A[f]);
    const el = K(f);
    if (el.lastPercent !== d) {
      el.lastPercent = d;
      el.style.setProperty("--p", d + "%");
    }
  }
  K("hud").classList.toggle("frostbite", !!A.frozen);
  const status = et.valley.v.expedition;
  const text =
    seasonLabel(A) +
    " · " +
    fieldText("Вода ", "Water ") +
    Math.ceil(status.water) +
    "%" +
    (status.sick ? fieldText(" · Простуда", " · Cold") : "");
  if (K("hydration").textContent !== text) {
    K("hydration").textContent = text;
    K("hydration").classList.toggle("danger", status.sick || status.water < 20);
  }
  let o =
      "День " +
      A.day +
      "  \xB7  " +
      String(Math.floor(A.hour)).padStart(2, "0") +
      ":" +
      String(Math.floor((A.hour % 1) * 60)).padStart(2, "0") +
      (A.burning
        ? "  \xB7  Огонь!"
        : e
          ? "  \xB7  " + et.s.temp.toFixed(1) + "\xB0"
          : A.food > 0 && A.food < 14
            ? "  \xB7  Голод"
            : i
              ? "  \xB7  Тепло"
              : ""),
    [a, c, h] = $n[Ii];
  if (a === "Костёр") {
    let f = Je.fires.reduce((d, g) => (Fn(d) < Fn(g) ? d : g));
    (c = f.x), (h = f.z);
  }
  let l = et.s.towns[et.s.tracking];
  l &&
    Fn(l) < 30 &&
    l.stage <= 3 &&
    ((a = l.stage === 3 ? "Домой" : "Родан"),
    (c = l.x + (l.stage === 3 ? 0 : 18)),
    (h = l.z)),
    fm(A, dr, c, h, Je.nodes),
    (K("needle").style.transform =
      "rotate(" + (A.yaw - Math.atan2(A.x - c, A.z - h)) + "rad)");
  let u = a + " \xB7 " + Math.round(nt(A.x - c, A.z - h)) + " м";
  (u = translate(u)),
    K("destination").textContent !== u && (K("destination").textContent = u),
    y1 !== o &&
      ((K("clock").innerHTML = Zi(uo() ? "moon" : "sun") + o), (y1 = o));
}
