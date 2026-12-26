function eM() {
  if (
    ((et = am({
      p: A,
      game: Je,
      bag: Qe,
      save: kt,
      changed: Ki,
      display: Yt,
      sound: Pt,
      nextDay: Fl,
      home: (a) => lu(cu(a)),
      move: op,
      land(a) {
        (A.x = a.x),
          (A.z = a.z),
          (A.y = a.y + (A.up ? 2.94 : 0.22)),
          (on = !1),
          (Qn = 0);
      },
    })),
    A.up)
  ) {
    let a = jr(Je.world.builds, A.x, A.z);
    ku(a, A.x, A.z, 0.32, !0) && ((A.x = a.x), (A.z = a.z)), (A.y = a.y + 2.94);
  }
  (hu = Sp(et, Qe, Ki, Pt, Yt)),
    (ma = w0(Qe, au, Ki, Pt, () => et.earn(5, "craft"))),
    (K("moreRecipes").onclick = () => {
      et.valley.hooks[3].station(""), et.open(10);
    }),
    (K("openBook").onclick = () => {
      fr(), et.open();
    }),
    (K("guard").onpointerdown = (a) => {
      a.currentTarget.setPointerCapture(a.pointerId),
        (A.guard = !0),
        K("guard").setAttribute("aria-pressed", "true");
    }),
    (K("guard").onlostpointercapture =
      K("guard").onpointercancel =
      K("guard").onpointerup =
        () => {
          (A.guard = !1), K("guard").setAttribute("aria-pressed", "false");
        }),
    (K("dodge").onpointerdown = C1),
    lm(ft, lo),
    Ki();
  for (let a of [
    "quality",
    "range",
    "shadows",
    "scale",
    "plants",
    "sfx",
    "music",
    "ambience",
    "sens",
  ]) {
    let c = K(a),
      h = a === "quality" ? "selectedIndex" : "value";
    a === "range" &&
      ![52, 88, 140].includes(ft.range) &&
      c.add(new Option(ft.range + " м", ft.range)),
      (c[h] = ft[a]),
      (c.oninput = () => {
        (ft[a] = +c[h]),
          a === "quality" &&
            ((K("shadows").value = ft.shadows = ft.quality === 2 ? 3 : 0),
            (K("scale").value = ft.scale = ft.quality === 0 ? 75 : 100),
            (K("plants").value = ft.plants = ft.quality),
            (K("range").value = ft.range = [52, 88, 140][ft.quality])),
          ["quality", "scale", "shadows"].includes(a) && Je.resize(),
          (a === "music" || a === "sfx" || a === "ambience") && (ft.muted = !1),
          lo();
      });
  }
  lo();
  for (let a of document.querySelectorAll("[data-page]"))
    a.onclick = () => Yt(a.dataset.page);
  (K("adaptive").checked = ft.adaptive),
    (K("adaptive").oninput = () => {
      (ft.adaptive = K("adaptive").checked), Je.resize(), lo();
    }),
    (K("meter").checked = !!ft.meter),
    (K("meter").oninput = () => {
      (ft.meter = K("meter").checked), lo();
    }),
    (K("skyTexture").checked = !!ft.skyTexture),
    (K("skyTexture").onchange = () => {
      (ft.skyTexture = K("skyTexture").checked), lo();
    });
  function i(a) {
    v1 = a;
    for (let c of document.querySelectorAll("[data-hour]"))
      c.setAttribute("aria-pressed", String(+c.dataset.hour === a));
  }
  K("checkSky").onclick = () => {
    i(12), Yt("skyDemo");
  };
  for (let a of document.querySelectorAll("[data-hour]"))
    a.onclick = () => i(+a.dataset.hour);
  (K("endSky").onclick = tp),
    (K("testSound").onclick = () => Qb((a) => be(a, 3500))),
    (K("wide").onclick = K("fullscreen").onclick = Ip),
    (K("sound").onclick = () => {
      (ft.muted = !ft.muted), lo();
    });
  let e;
  (K("tune").onclick = () => {
    clearTimeout(e), Yt("settings");
  }),
    (K("proceed").onclick = () => {
      eu && (clearTimeout(e), (eu = !1), t());
    }),
    (K("play").onclick = () => {
      if (np) return t();
      np = eu = !0;
      try {
        sessionStorage.setItem("dawn.advice", "1");
      } catch {}
      Yt("advice"), (e = setTimeout(() => K("proceed").click(), 2600));
    });
  function t() {
    if (
      ((Zt = !1),
      Je.arrive(A),
      pn(A.x, A.z)?.kind === 0 && Ua(A.x, A.z) && !ms(A.x, A.z))
    )
      e: for (let a = 1; a <= 10; a++)
        for (let c = 0; c < 16; c++) {
          let h = A.x + 0.24 * a * pe((c * Vt) / 8),
            l = A.z + 0.24 * a * Ue((c * Vt) / 8);
          if (Ua(h, l) && ms(h, l)) {
            (A.x = h), (A.z = l), (A.y = Ne(h, l));
            break e;
          }
        }
    (A.fpp = !0),
      n(),
      (ou = !0),
      Yt(A.life <= 0 ? "dead" : ""),
      wl(),
      an(),
      A.life > 0 &&
        be(
          kt.player
            ? "Мир загружен \u2022 Карта в паузе"
            : "Наведите прицел на ель и удерживайте удар",
          3200,
        );
  }
  Ep(K("play").onclick),
    (K("home").onclick = () => {
      an(),
        (Pe = su = A.target = null),
        (A.swing = 0),
        fr(),
        (Zt = !0),
        (ou = !1),
        Yt();
    });
  function n() {
    (K("camera").innerHTML =
      Zi("camera") + "<span>" + (A.fpp ? "1" : "3") + "</span>"),
      (K("camera").ariaLabel = A.fpp
        ? "Перейти к виду от третьего лица"
        : "Перейти к виду от первого лица"),
      (K("cross").hidden = !A.fpp);
  }
  (K("camera").onclick = () => {
    (A.fpp = !A.fpp),
      (A.pitch = fn(A.pitch, -1.29, 1.04)),
      n(),
      be(A.fpp ? "От первого лица" : "От третьего лица", 750);
  }),
    (K("use").onclick = () => sp()),
    (K("bag").onclick = () => Yt("inventory")),
    (Nl = Np(
      Je,
      A,
      Pt,
      () => Yt("paused"),
      () => {
        (et.s.photos = (et.s.photos || 0) + 1),
          (et.s.lastPhoto = { x: A.x, z: A.z }),
          an();
      },
    )),
    (K("photoMode").onclick = () => Yt("studio")),
    (K("pause").onclick = () => Yt("paused")),
    (K("close").onclick = K("resume").onclick = tp),
    (K("revive").onclick = () => {
      Object.assign(A, {
        x: -7,
        z: 10,
        y: Mt(-7, 10),
        life: 100,
        energy: 100,
        food: 85,
        yaw: 0,
        pitch: 0.14,
        hour: 7.5,
      }),
        (A.up = !1),
        (A.mount = null),
        (et.s.temp = 36.6),
        Object.assign(et.valley.v.expedition, {
          water: 100,
          flasks: 2,
          sick: false,
          chill: 0,
        }),
        (sn = null),
        Fl(),
        Je.arrive(A),
        (Qn = 0),
        (on = !1),
        fr(),
        Yt(),
        an();
    }),
    (K("sprint").onclick = (a) => {
      a.detail === 0 && ip(!iu);
    }),
    (K("radar").onclick = () => Yt("atlas", !0)),
    (R1 = G0(Je, A, ms, Pt, K("hud"))),
    (K("waypoint").onclick = () => {
      (Ii = (Ii + 1) % $n.length), be("Ориентир \u2022 " + $n[Ii][0]);
    }),
    (K("rotate").onclick = () => {
      ru += Vt / 4;
    }),
    (K("cancel").onclick = fr),
    document.addEventListener(
      "pointerdown",
      (a) => {
        _f(),
          a.target.closest("button") &&
            !a.target.closest("#hud") &&
            Pt("click");
      },
      !0,
    ),
    document.addEventListener("touchend", _f, { passive: !0 }),
    document.addEventListener("contextmenu", (a) => {
      a.target.id !== "photoPreview" && a.preventDefault();
    }),
    document.addEventListener("gesturestart", (a) => a.preventDefault()),
    window.addEventListener("pagehide", an),
    document.addEventListener("visibilitychange", () => {
      document.hidden && (an(), !Zt && !Ke && Yt("paused"));
    }),
    window.addEventListener("blur", rp);
  let r = matchMedia("(orientation:portrait) and (max-width:1024px)");
  r.addEventListener("change", () => {
    r.matches && !Zt && !Ke && Yt("paused");
  }),
    (K("hud").onpointerdown = (a) => {
      if (mouseDown(a)) return;
      let c = a.target.closest("button");
      if (c) {
        c.id === "sprint" && (a.preventDefault(), ip(!iu)),
          c.id === "jump" && S1(),
          c.id === "hit" && (c.setPointerCapture(a.pointerId), (yi = !0), pa());
        return;
      }
      if (
        (K("hud").setPointerCapture(a.pointerId), a.target.id === "joy" && !Yi)
      ) {
        let h = K("joy").getBoundingClientRect();
        (Yi = {
          id: a.pointerId,
          x: h.x + h.width / 2,
          y: h.y + h.height / 2,
          r: h.width * 0.33,
        }),
          s(a);
      } else ur || (ur = { id: a.pointerId, x: a.clientX, y: a.clientY });
    });
  function s(a) {
    if (Yi?.id === a.pointerId) {
      let c = a.clientX - Yi.x,
        h = a.clientY - Yi.y,
        l = Xt(Yi.r, nt(c, h));
      (ua = c / l),
        (da = h / l),
        (K("joy").firstElementChild.style.transform =
          "translate(" + ua * Yi.r + "px," + da * Yi.r + "px)");
    }
    if (ur?.id === a.pointerId) {
      let c = ft.sens * 67e-6;
      lookAround(a.clientX - ur.x, a.clientY - ur.y, c),
        (ur.x = a.clientX),
        (ur.y = a.clientY),
        wl();
    }
  }
  K("hud").onpointermove = s;
  function o(a) {
    a.target.closest("#hit") && (yi = !1),
      Yi?.id === a.pointerId &&
        ((Yi = null),
        (ua = da = 0),
        (K("joy").firstElementChild.style.transform = "")),
      ur?.id === a.pointerId && (ur = null);
  }
  (K("hud").onpointerup =
    K("hud").onpointercancel =
    K("hud").onlostpointercapture =
      o),
    (window.onkeydown = (a) => {
      if (
        !(a.target?.tagName === "INPUT" && a.code !== "Escape") &&
        !(
          a.repeat ||
          a.target.tagName === "INPUT" ||
          a.target.tagName === "SELECT"
        )
      ) {
        if ((_f(), a.code === "Escape")) {
          tp();
          return;
        }
        if (!Zt) {
          if (a.code === "KeyN" && !Ke) return fr(), et.open(12);
          if (a.code === "KeyH" && !Ke) return et.open(11);
          if (a.code === "KeyP" && (!Ke || Ke === "paused" || Ke === "studio"))
            return Ke === "studio" ? Nl.back() : Yt("studio");
          if (Ke === "studio" && a.code === "Space") {
            a.preventDefault(), K("album").hidden && K("take").click();
            return;
          }
          if (a.code === "KeyM" && (!Ke || Ke === "atlas"))
            return Yt(Ke ? "" : "atlas");
          if (a.code === "KeyB" && (!Ke || Ke === "inventory")) {
            Yt(Ke ? "" : "inventory");
            return;
          }
          if (!Ke) {
            if (a.code === "KeyJ") return fr(), et.open();
            a.code === "KeyQ" && C1(),
              a.code === "KeyG" && A.shield && (A.guard = !0),
              (en[a.code] = !0),
              a.code === "Space" && (a.preventDefault(), S1()),
              /^Digit[1-9]$/.test(a.code) && Ki(+a.code.slice(-1) - 1, !0),
              a.code === "KeyV" && K("camera").click(),
              a.code === "KeyF" && sp(),
              a.code === "KeyE" && pa(),
              a.code === "KeyR" && (ru += Vt / 4);
          }
        }
      }
    }),
    (window.onkeyup = (a) => {
      a.code === "KeyG" && (A.guard = !1), (en[a.code] = !1);
    });
}
function fr() {
  (Kt = null), (K("build").hidden = !0);
}
function E1(i, e, t) {
  return (
    e < -0.45 + t &&
    e > -13.45 - t &&
    tt(i - 18) < 5.98 + t &&
    tt(i - 18) > 2.54 - t
  );
}
function lp() {
  let i = Kt.type,
    e = jn[i][1],
    t = i === "Cabin" ? 4.38 : i === "Tent" ? 3.62 : 2.72,
    n = A.x - pe(A.yaw) * t,
    r = A.z - Ue(A.yaw) * t,
    s = Ne(n, r),
    o = A.yaw + ru,
    a =
      Zp(i, n, r, o, Je.nodes, Kt.moving) ||
      ((gn(i) || Bi(i)) && Xp(n, r, o, Je.nodes, Kt.moving, i));
  a &&
    ((n = a.x),
    (r = a.z),
    (o = a.a),
    (s =
      a.y ??
      (gn(i) && Number.isFinite(a.link.data?.level) ? a.link.y : Ne(n, r))));
  let c = i === "Deck" ? Ea({ x: n, z: r, a: o }, 1) : null;
  if ((c && !a && (s = c.hi + 0.145), i === "Roof")) {
    let l = Je.nodes
      .filter((y) => gn(y.type) && Fn(y) < 4.4)
      .sort((y, m) => Fn(y) - Fn(m))[0];
    if (!l) return { type: i, x: n, y: s, z: r, a: A.yaw, ok: !1 };
    (n = l.x), (r = l.z), (s = l.y);
    let u = l.a;
    (A.x - n) * pe(u) + (A.z - r) * Ue(u) < 0 && (u += Vt);
    let f = n + pe(u) * 1.25,
      d = r + Ue(u) * 1.25,
      g = !Je.nodes.some(
        (y) =>
          y !== l &&
          y.type !== "Deck" &&
          !y.dead &&
          !y.mob &&
          (nt(y.x - f, y.z - d) < 1 + y.r * 0.64 ||
            (y.type === "Roof" && y.x === n && y.z === r)),
      );
    for (let y of [-1, 1]) {
      let m = n + 2.15 * pe(u) + y * 0.87 * Ue(u),
        p = r + 2.15 * Ue(u) - y * 0.87 * pe(u);
      (tt(Mt(m, p) - s) > 0.34 || nt(A.x - m, A.z - p) < 0.45) && (g = !1);
    }
    return { type: i, x: n, y: s, z: r, a: u, ok: g && !on };
  }
  let h =
    !tn.some((l) => nt(n - l.x, r - l.z - 3.6) < e + 0.7) &&
    !(tt(n - 144) < 12 + e && tt(r) < 1.48 + e) &&
    s > Ye + 0.32 &&
    !jl(n, r, e) &&
    !Ua(n, r) &&
    Sr(A, { x: n, z: r }) &&
    !E1(n, r, e) &&
    !on &&
    nt(n + 7, r - 10) > e + 0.65;
  if (c) h = h && s >= c.hi + 0.03 && s - c.lo < 0.56;
  else if (!(a && i === "Table"))
    for (let l = 0; l < 8; l++)
      tt(s - Ne(n + e * pe((l * Vt) / 4), r + e * Ue((l * Vt) / 4))) > 0.4 &&
        (h = !1);
  if (
    (Je.nodes.some(
      (l) =>
        l !== Kt.moving &&
        (Bi(i) || l !== a?.link) &&
        !Pp({ type: i, x: n, y: s, z: r, a: o }, l) &&
        !(Bi(i) && Bi(l.type) && Xl({ x: n, y: s, z: r, a: o }, l)) &&
        !l.hidden &&
        !l.dead &&
        (nt(n - l.x, r - l.z) < e + l.r - (gn(i) && gn(l.type) ? 0.21 : 0) ||
          (l.type === "Cabin" && zl(l, { x: n, z: r, r: e }, !!l.data.porch))),
    ) && (h = !1),
    i === "Cabin" && h)
  ) {
    let l = { x: n, z: r, a: o },
      u = Ea(l);
    (s = u.y),
      (s - u.lo > 1.06 ||
        Je.nodes.some(
          (f) => f !== Kt.moving && !f.hidden && !f.dead && zl(l, f),
        )) &&
        (h = !1),
      Kt.moving?.data.porch &&
        !Yl(
          { ...l, y: s },
          Je.nodes.filter((f) => f !== Kt.moving),
          A,
        ) &&
        (h = !1);
  }
  return (
    Je.world.builds.some((l) => {
      if (l === Kt.moving || l.type !== "FarmGate" || !l.data.open) return !1;
      let u = vu(l);
      return (
        nt(u.x - n, u.z - r) < 1 + e &&
        !(Bi(i) && Xl({ x: n, y: s, z: r, a: o }, { ...u, y: l.y }))
      );
    }) && (h = !1),
    a &&
      (Math.abs(s - a.link.y) > 0.27 || nt(A.x - n, A.z - r) < 1.42) &&
      (h = !1),
    { x: n, y: s, z: r, type: i, a: o, ok: h, snapped: !!a }
  );
}
function C1() {
  if (Ke || Zt || on || nu > 0 || A.energy < 18) return;
  (A.evade = 0.26), (nu = 0.8), (A.energy -= 18);
  let i = ua + (en.KeyD ? 1 : 0) - (en.KeyA ? 1 : 0),
    e = da + (en.KeyS ? 1 : 0) - (en.KeyW ? 1 : 0),
    t = (eyeStart?.yaw ?? A.yaw) + Math.atan2(i, e);
  (M1 = pe(t)), (T1 = Ue(t)), Pt("swing");
}
function S1() {
  if (A.swim) {
    (A.dive = !A.dive), (A.fpp = !0), Pt("water");
    return;
  }
  pr ||
    (!on &&
      A.energy >= 12 &&
      ((Qn = 6.7), (on = !0), (A.energy -= 12), Pt("jump")));
}
function fa() {
  if (Qe.item === "bow" || Qe.item === "crossbow") {
    let n = Je.aim(A, 24);
    return n && !n.drop && Fn(n) > 3.55 ? null : n;
  }
  if (A.fpp || A.indoors) {
    let n = Je.aim(A, Qe.item === "spear" ? 4.8 : 3.55);
    if (n || Qe.item !== "sword") return n;
    let r = null,
      s = 3.12;
    for (let o of Je.nodes) {
      if (!o.mob || o.dead || o.hidden || o.npc || o.pet) continue;
      let a = Fn(o);
      a < s &&
        Math.abs(o.y - A.y) < 1.8 &&
        Math.abs(A.pitch) < 1.1 &&
        Sr(A, o) &&
        ((A.x - o.x) * pe(A.yaw) + (A.z - o.z) * Ue(A.yaw) > a * 0.84 ||
          a < 1) &&
        ((r = o), (s = a));
    }
    return r;
  }
  let i = Je.aim(A, Qe.item === "spear" ? 4.8 : 3.55);
  if (i?.type === "Cabin") return i;
  let e = null,
    t = 10;
  for (let n of Je.nodes) {
    if (
      n === A.mount ||
      n.hidden ||
      n.dead ||
      n.type === "Cabin" ||
      n.type === "Roof" ||
      tt(n.x - A.x) > 4 ||
      tt(n.z - A.z) > 4
    )
      continue;
    let r = Fn(n),
      s = ((A.x - n.x) * pe(A.yaw) + (A.z - n.z) * Ue(A.yaw)) / Xt(0.01, r);
    if (r > 2.4 + n.r || (s < -0.28 && r > 1.19) || !Sr(A, n)) continue;
    let o = r - 0.66 * s - n.r * 0.5;
    o < t && ((t = o), (e = n));
  }
  return e;
}
function Fl() {
  A.day++, climate(A), Je.world.morning();
}
var pr;
function V1(i) {
  let e = pr;
  e.time += i;
  let t = Un(1, e.time / 1.6),
    n = Un(1, t * 5),
    r = fn((t - 0.2) / 0.6, 0, 1),
    s = Xt(0, (t - 0.8) * 5),
    o = Pn(e.house, 1.25, -0.89),
    a = Pn(e.house, 1.25, -0.02);
  (A.x = e.x + (o.x - e.x) * n + (a.x - o.x) * s),
    (A.z = e.z + (o.z - e.z) * n + (a.z - o.z) * s),
    (A.y = e.house.y + 0.22 + 2.72 * (e.up ? 1 - r : r)),
    (A.anim = "Walk"),
    t === 1 && ((A.up = !e.up), (pr = null), an());
}
