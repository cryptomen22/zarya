function Np(i, e, t, n, r) {
  let s = K("studio"),
    o = K("take"),
    a = K("photoPreview"),
    c = K("album"),
    h = K("filmRoll"),
    l,
    u = "fov",
    f = !0,
    d = !1,
    g = null,
    y = [],
    m = 0,
    p = q1();
  K("setWallpaper").onclick = () => {
    g && p(g.blob);
  };
  let S = new Map();
  function I(F, Z, ee) {
    let z = document.createElement("button");
    return (
      (z.textContent = F),
      z.setAttribute("aria-pressed", String(Z)),
      (z.onclick = ee),
      z
    );
  }
  function x() {
    let F = Wp[l.ratio][1] || s.clientWidth / s.clientHeight,
      Z = Math.min(s.clientWidth, s.clientHeight * F),
      ee = Z / F;
    Object.assign(K("shadeFrame").style, {
      width: Z + "px",
      height: ee + "px",
    });
    let z = Su[l.look][1];
    return (
      (K("tintFrame").style.background = l.look
        ? "radial-gradient(ellipse,#0000 38%,#050d2540 100%)," + z
        : ""),
      F
    );
  }
  function R() {
    (f = !0),
      x(),
      K("hero").setAttribute("aria-pressed", l.hero),
      K("gridToggle").setAttribute("aria-pressed", l.grid),
      (K("gridFrame").hidden = !l.grid);
    let F = l[u];
    (K("lensValue").textContent =
      u === "hour"
        ? Up(F)
        : u === "fov"
          ? (
              Math.tan((33 * Math.PI) / 180) / Math.tan((F * Math.PI) / 360)
            ).toFixed(1) + "\xD7"
          : F.toFixed(1) + " м"),
      (K("lensRange").value = u === "fov" ? 107 - F : F);
  }
  function M(F) {
    (u = F),
      K("lensTabs").replaceChildren(
        ...Object.entries(Vp).map(([j, [D]]) => I(D, u === j, () => M(j))),
      );
    let [, Z, ee, z] = Vp[F],
      O = Array.isArray(Z);
    (K("lensSlider").hidden = O),
      (K("lensOptions").hidden = !O),
      O
        ? K("lensOptions").replaceChildren(
            ...Z.map(([j], D) =>
              I(j, l[F] === D, () => {
                (l[F] = D), M(F);
              }),
            ),
          )
        : Object.assign(K("lensRange"), { min: Z, max: ee, step: z }),
      R();
  }
  function T() {
    (l = {
      yaw: e.yaw,
      pitch: e.pitch,
      fov: 66,
      height: 1.52,
      radius: 0,
      hour: e.hour,
      hero: !1,
      grid: !1,
      look: 0,
      ratio: 0,
    }),
      s.classList.remove("clean"),
      M("fov");
  }
  function v() {
    (s.hidden = !1),
      (c.hidden = !0),
      T(),
      be("Поворот одним пальцем \xB7 зум двумя", 1900);
  }
  function b() {
    a.removeAttribute("src"), h.replaceChildren();
    for (let F of y) URL.revokeObjectURL(F);
    (y = []), (g = null);
  }
  function C() {
    S.clear(), b(), (c.hidden = !0), (s.hidden = !0), n();
  }
  function V() {
    if (!c.hidden) {
      b(), (c.hidden = !0), (f = !0);
      return;
    }
    if (s.classList.contains("clean")) {
      s.classList.remove("clean");
      return;
    }
    C();
  }
  (K("leaveStudio").onclick = V),
    (K("albumBack").onclick = V),
    (K("resetLens").onclick = T),
    (K("hideTools").onclick = () => {
      S.clear(),
        s.classList.add("clean"),
        be("Коснитесь кадра для возврата", 1200);
    }),
    (K("hero").onclick = () => {
      (l.hero = !l.hero),
        l.hero &&
          l.radius < 1.1 &&
          ((l.radius = 4.1), (l.height = 1.68), (l.pitch = 0.18)),
        R();
    }),
    (K("gridToggle").onclick = () => {
      (l.grid = !l.grid), R();
    }),
    (K("lensRange").oninput = (F) => {
      (l[u] =
        u === "fov" ? 107 - Number(F.target.value) : Number(F.target.value)),
        u === "radius" && l.radius <= 1 && (l.hero = !1),
        R();
    }),
    (s.onpointerdown = (F) => {
      if (F.target === s) {
        if (s.classList.contains("clean")) {
          s.classList.remove("clean");
          return;
        }
        s.setPointerCapture(F.pointerId),
          S.set(F.pointerId, { x: F.clientX, y: F.clientY });
      }
    });
  function q() {
    let [F, Z] = S.values();
    return Math.max(8, Math.hypot(F.x - Z.x, F.y - Z.y));
  }
  (s.onpointermove = (F) => {
    let Z = S.get(F.pointerId);
    if (!Z) return;
    let ee = S.size === 2 ? q() : 0;
    S.set(F.pointerId, { x: F.clientX, y: F.clientY }),
      ee
        ? (l.fov = Cu((l.fov * ee) / q(), 19, 88))
        : ((l.yaw -= ((F.clientX - Z.x) * 0.005 * l.fov) / 66),
          (l.pitch = Cu(
            l.pitch + ((F.clientY - Z.y) * 0.005 * l.fov) / 66,
            -1.54,
            1.54,
          ))),
      R();
  }),
    (s.onlostpointercapture =
      s.onpointerup =
      s.onpointercancel =
        (F) => S.delete(F.pointerId)),
    (s.onwheel = (F) => {
      F.target === s &&
        ((l.fov = Cu(l.fov + Math.sign(F.deltaY) * 3, 19, 88)), R());
    });
  function L(F) {
    let Z = URL.createObjectURL(F);
    return y.push(Z), Z;
  }
  function U(F, Z = "") {
    b(),
      (g = F),
      (c.hidden = !1),
      (m = 0),
      (h.hidden = !0),
      (a.hidden = !1),
      (K("filmList").hidden = !1),
      (K("printTools").hidden = !1),
      (K("removePhoto").hidden = !F.stored),
      (K("removePhoto").textContent = "Удалить"),
      (K("filmTitle").textContent = F.title),
      (K("filmHint").textContent =
        Z ||
        (Br
          ? "Временный альбом. Скачайте фото до выхода."
          : "На iPhone удерживайте снимок или выберите \xABПоделиться\xBB")),
      (a.src = L(F.blob)),
      (K("savePhoto").href = a.src),
      (K("savePhoto").download = "Zarya-" + F.id + ".jpg"),
      (K("sharePhoto").hidden = !0);
    try {
      K("sharePhoto").hidden =
        !navigator.share || !navigator.canShare?.({ files: [G(F)] });
    } catch {}
  }
  let G = (F) =>
    new File([F.blob], "Zarya-" + F.id + ".jpg", { type: "image/jpeg" });
  K("sharePhoto").onclick = async () => {
    try {
      await navigator.share({ files: [G(g)] });
    } catch (F) {
      F.name !== "AbortError" &&
        (K("filmHint").textContent =
          "Зажмите изображение или нажмите \xABСкачать\xBB");
    }
  };
  async function k() {
    try {
      let F = await Ta("list");
      if (s.hidden) return;
      b(),
        (h.hidden = !1),
        (a.hidden = !0),
        (c.hidden = !1),
        (K("filmTitle").textContent = "Альбом мира \xB7 " + F.length + " / 12"),
        (K("filmList").hidden = !0),
        (K("printTools").hidden = !0),
        (K("filmHint").textContent = Br
          ? "Альбом до перезагрузки страницы. Скачайте важные кадры."
          : F.length
            ? "Фото хранятся в этом браузере. Скачайте важные кадры."
            : "Нажмите белый круг, чтобы сделать первый снимок.");
      for (let Z of F.reverse()) {
        let ee = new Image();
        (ee.src = L(Z.blob)), (ee.alt = Z.title), (ee.loading = "lazy");
        let z = I("", !1, () => U({ ...Z, stored: !0 }));
        z.append(ee), h.append(z);
      }
    } catch {
      be("Альбом недоступен. Снимки можно скачивать сразу.");
    }
  }
  (K("photos").onclick = K("filmList").onclick = k),
    (K("removePhoto").onclick = async () => {
      if (Date.now() > m) {
        (m = Date.now() + 3500),
          (K("removePhoto").textContent = "Точно удалить?");
        return;
      }
      try {
        await Ta("delete", g.id), await k();
      } catch {
        be("Удалить не удалось");
      }
    });
  function w(F) {
    let Z = x(),
      ee = i.renderer,
      z = i.camera,
      O = z.aspect,
      j = Math.round(Math.min(2400, 1920 * Z, Math.sqrt(275e4 * Z))),
      D = Math.round(j / Z),
      ue = document.createElement("canvas");
    (ue.width = j), (ue.height = D);
    let se = ue.getContext("2d", { alpha: !1 });
    try {
      ee.setDrawingBufferSize(j, D, 1), (z.aspect = j / D);
      let oe =
        (2 *
          Math.atan(Math.tan((l.fov * Math.PI) / 360) * Math.min(1, O / Z)) *
          180) /
        Math.PI;
      if (
        (P(F, { ...l, fov: oe }),
        (se.fillStyle = "#72c8ef"),
        se.fillRect(0, 0, j, D),
        se.drawImage(K("sky"), 0, 0, j, D),
        se.drawImage(K("world"), 0, 0, j, D),
        l.look)
      ) {
        (se.fillStyle = Su[l.look][1]),
          se.fillRect(0, 0, j, D),
          se.save(),
          se.scale(j, D);
        let ge = se.createRadialGradient(0.5, 0.5, 0.269, 0.5, 0.5, 0.707);
        ge.addColorStop(0, "#050d2500"),
          ge.addColorStop(1, "#050d2540"),
          (se.fillStyle = ge),
          se.fillRect(0, 0, 1, 1),
          se.restore();
      }
    } finally {
      i.resize(), (f = !0);
    }
    return new Promise((oe, ge) =>
      ue.toBlob(
        (Ie) => {
          (ue.width = ue.height = 1), Ie ? oe(Ie) : ge(new Error("encode"));
        },
        "image/jpeg",
        0.96,
      ),
    );
  }
  let E = 0;
  function P(F, Z) {
    i.render(F, 0, e, !1, null, null, Z);
  }
  o.onclick = async () => {
    if (d) return;
    (d = !0), (o.disabled = !0);
    let F = l;
    try {
      let Z = "День " + e.day + " \xB7 " + Up(l.hour),
        ee = await w(E);
      t("click");
      let z = { world: li, id: Date.now(), blob: ee, title: Z };
      r();
      let O = "";
      try {
        (await Ta("list")).length < 12
          ? (await Ta("add", z), (z.stored = !0))
          : (O = "Альбом заполнен. Скачайте снимок сейчас.");
      } catch {
        O = "Альбом недоступен. Скачайте снимок сейчас.";
      }
      !s.hidden && F === l && U(z, O);
    } catch {
      be("Не удалось сохранить снимок. Попробуйте ещё раз.");
    } finally {
      (d = !1), (o.disabled = !1);
    }
  };
  function B(F, Z) {
    (!f && !Z) || (x(), (E = F), (f = !1), P(F, l));
  }
  return { open: v, back: V, draw: B };
}
var { sin: Bt, cos: Mi, hypot: mn, abs: Ht, max: yr, min: kp } = Math;
function Ze(i, e, t) {
  let n = yr(0, kp(1, (t - i) / (e - i)));
  return n * n * (3 - 2 * n);
}
var Ss = 960,
  Gp = (i) => 145 + 17 * Bt(0.028 * i) + 8 * Bt(0.081 * i),
  Ra = (i, e) =>
    Ze(225, 290, -e + 15 * Bt(0.037 * i) + 11 * Mi(i * 0.083 + e * 0.024)),
  bu = (i, e) =>
    mn((i + 35) * 0.83, e - 425) + 4 * Mi(0.12 * i) + 5 * Bt(e * 0.089);
function L1(i, e) {
  return e < -198 && Ra(i, e) > 0.46
    ? 4
    : e > 295 && bu(i, e) < 109
      ? 1
      : mn(i, e) < 73
        ? mn((i + 3) * 0.87, e + 31) < 26
          ? 1
          : 0
        : Ht(i - Gp(e)) < 15
          ? 1
          : e < -92 + 16 * Mi(i * 0.04) || i > 240 + Bt(e * 0.07) * 18
            ? 3
            : i < -64 || Bt(i * 0.037) + Mi(e * 0.041) > 0.55
              ? 2
              : 0;
}
function Fp(i, e) {
  let t = mn(i, e);
  if (t <= 71) return ql(i, e);
  let n = Ht(i - Gp(e)),
    r = Ze(0, 54, yr(-92 + 16 * Mi(i * 0.04) - e, i - 240 - Bt(e * 0.07) * 18)),
    o =
      1.68 +
      Bt(0.038 * i + 0.03 * e) * 2 +
      Mi(0.057 * e) * 1.61 +
      Bt(0.17 * i - 0.05 * e) * 0.81 +
      Bt(0.28 * e + 0.11 * i) * 0.36 +
      r *
        (6 +
          5.8 * Bt(i * 0.056) * Mi(e * 0.064) +
          2.77 * Mi(i * 0.125 + e * 0.15) +
          1.5 * Bt(i * 0.28 - e * 0.16));
  if (r > 0) {
    let c = i + 12 * Bt(0.033 * e) + 4 * Bt(0.084 * e + 0.022 * i),
      h = 1 - Ht(Bt(c * 0.046 + e * 0.022)),
      l = 1 - Ht(Bt(c * 0.096 - e * 0.071));
    o += r * (21 * h ** 1.55 + 6 * l + 4 * Bt(0.067 * e + 0.025 * i));
  }
  if (
    ((o =
      o * Ze(4, 20, n) +
      (-1.63 - 1.86 * Ze(0.04, 0.54, Ht(Bt(e * 0.043)))) * (1 - Ze(3, 14, n))),
    e < -198 &&
      ((o +=
        Ra(i, e) *
        (6 + Ze(350, 800, -e) * (18 + 11 * Mi(i * 0.035 - e * 0.023)))),
      (o -= Ze(0, 1, Ra(i, e)) * (1 - Ze(1, 15, n)) * 6)),
    e > 295)
  ) {
    let c = bu(i, e);
    o =
      o * Ze(87, 117, c) + (-4.3 + 3.7 * Ze(67, 94, c)) * (1 - Ze(87, 117, c));
  }
  o += Ze(904, 970, t) * 28;
  let a = Jr(i, e, 24);
  if ((a && (o = a.y + (o - a.y) * Ze(9, 24, mn(i - a.x, e - a.z))), t < 97)) {
    let c = Ze(71, 97, t);
    o = ql(i, e) * (1 - c) + o * c;
  }
  return o;
}
function ql(i, e) {
  let t = mn(i, e),
    n = Ze(5, 18, t),
    r = Ze(0, 6, Ht(i - 18) + yr(0, e - 1, -15 - e)),
    s =
      mn((i + 3) * 0.87, e + 31) +
      1.75 * Bt(0.24 * i) +
      0.74 * Mi(0.56 * e + 0.2 * i);
  return (
    r *
      (n *
        (1.15 * Bt(0.13 * i + 0.12 * e) +
          0.78 * Mi(0.21 * i - 0.14 * e) +
          0.28 * Bt(0.39 * e + 0.28 * i) +
          0.26 * Mi(0.48 * i - 0.25 * e)) +
        0.1 * Bt(i) * Bt(0.69 * e) * Ze(2, 10, t) +
        Ze(55, 88, t) * (9 + 4 * Bt(i * 0.15) + 2 * Bt(e * 0.28)) -
        (1 - Ze(17, 27, s)) * 6) +
    (1 - r) * 0.04
  );
}
var Ye = -1.45,
  Mu = (i, e) => Ht(i - 144) < 12.02 && Ht(e) < 1.34;
// Terrain is immutable per seed. Validate both integer coordinates on ring wrap.
const heightSamples = new Float64Array(128 * 128),
  heightX = new Float64Array(128 * 128).fill(NaN),
  heightZ = new Float64Array(128 * 128);
let heightSeed;
function latticeHeight(x, z) {
  if (heightSeed !== Mn) {
    heightX.fill(NaN);
    heightSeed = Mn;
  }
  const index = (x & 127) + ((z & 127) << 7);
  if (heightX[index] !== x || heightZ[index] !== z) {
    heightSamples[index] = Mt(x, z);
    heightX[index] = x;
    heightZ[index] = z;
  }
  return heightSamples[index];
}
function Ne(i, e) {
  let t = Math.floor(i),
    n = Math.floor(e),
    r = i - t,
    s = e - n,
    o = latticeHeight(t + 1, n),
    a = latticeHeight(t, n + 1),
    c =
      r + s <= 1
        ? latticeHeight(t, n) * (1 - r - s) + o * r + a * s
        : latticeHeight(t + 1, n + 1) * (r + s - 1) + o * (1 - s) + a * (1 - r);
  return Mu(i, e) ? yr(0.96, c) : c;
}
var Ji = (i, e, t) => i + (e - i) * t;
function wp(i, e) {
  let t = Ze(170, 330, -e) * (1 - Ze(760, 1100, mn(i, e))),
    n = Jt(i, e, 196, 27) * 0.8 + Jt(i, e, 58, 28) * 0.2;
  return yr(t, Ze(0.62, 0.78, n) * Ze(115, 220, mn(i, e)));
}
function Ir(i, e) {
  let t = mn(i, e);
  if (!Mn && t <= 960) return Ra(i, e);
  let n = wp(i, e);
  return Mn ? n : Ji(Ra(i, e), n, Ze(960, 1030, t));
}
function Tu(i, e) {
  let t = Ze(0.41, 0.79, Jt(i, e, 155, 4) * 0.75 + Jt(i, e, 68, 3) * 0.25),
    n = Ze(0.41, 0.65, Jt(i, e, 96, 23) * 0.8 + Jt(i, e, 31, 22) * 0.2),
    r = 1 - Ze(18, 76, mn(i + 126, e - 14)),
    s = 1 - Ze(19, 73, mn(i - 38, e + 161));
  return [yr(t * (1 - r), s), yr(r, n)];
}
function kn(i, e) {
  let t = mn(i, e);
  if (t < 71 || (!Mn && t <= 960)) return L1(i, e);
  if (Ir(i, e) > 0.46) return 4;
  if (Ht(Ma(i, e)) < 15 || va(i, e) < 1.18) return 1;
  let [n, r] = Tu(i, e);
  return n > 0.57 ? 3 : r > 0.52 ? 2 : 0;
}
function Op(i, e) {
  let t = mn(i, e);
  if (t < 71 || (!Mn && t <= 960)) return null;
  let [n, r] = Tu(i, e),
    s = yr(1 - Ze(8, 19, Ht(Ma(i, e))), 1 - Ze(0.97, 1.32, va(i, e)));
  return [n, r, s, Ze(Mn ? 71 : 960, Mn ? 94 : 1e3, t)];
}
function va(i, e) {
  let t = Math.floor(i / 312),
    n = Math.floor(e / 312),
    r = i - t * 312 - 156 - (Jt(t, n, 1, 14) - 0.5) * 82,
    s = e - n * 312 - 156 - (Jt(t, n, 1, 15) - 0.5) * 82,
    o = 2;
  return (
    Ht(i + 35) < 185 &&
      Ht(e - 425) < 150 &&
      (o = (bu(i, e) + 13 * (Jt(i, e, 36, 55) - 0.5)) / 93),
    Ht(r) > 110 || Ht(s) > 104
      ? o
      : kp(
          o,
          mn(r / (37 + Jt(t, n, 1, 16) * 34), s / (26 + Jt(t, n, 1, 17) * 32)) +
            0.24 * (Jt(i, e, 22, 18) - 0.5),
        )
  );
}
function Mt(i, e) {
  let t = mn(i, e);
  if (!Mn && t <= 960) return Fp(i, e);
  if (t <= 71) {
    let f = (Jt(i, e, 24, 21) - 0.5) * 3 * Ze(26, 48, t);
    return ql(i, e) + f;
  }
  let [n] = Tu(i, e),
    r = wp(i, e),
    s = 1 - Ht(2 * Jt(i + 31 * Jt(i, e, 69, 35), e, 57, 36) - 1),
    o = 1 - Ht(2 * Jt(i, e, 23, 37) - 1),
    a =
      0.65 +
      Jt(i, e, 82, 9) * 5.6 +
      (Jt(i, e, 20, 11) - 0.5) * 2.6 +
      (Jt(i, e, 8, 12) - 0.5) * 0.88;
  a += (n + 0.56 * r) * (3 + s * s * 18 + o * 4.6 + Jt(i, e, 115, 30) * 8);
  let c = va(i, e);
  c < 1.42 && (a = Ji(-4.9 + Ze(0.47, 1, c) * 3.8, a, Ze(0.95, 1.42, c)));
  let h = Ht(Ma(i, e));
  if (h < 37) {
    let f = 1 - Ze(3, 10, Ht(e - 96 * Math.round(e / 96))),
      d = Ji(-4.6, -1.56, f);
    a = Ji(Ji(d, 0.4, Ze(3, 11, h)), a, Ze(11, 37, h));
  }
  Ht(i - 144) < 23 &&
    Ht(e) < 12 &&
    (a = Ji(
      a,
      0.96,
      (1 - Ze(2, 12, Ht(e))) *
        Ze(8, 12, Ht(i - 144)) *
        (1 - Ze(13, 23, Ht(i - 144))),
    ));
  let l = Sa(i, e);
  if (l) {
    let f = Ht(i - l.x),
      d = Ht(e - l.z);
    if (f < 32 && d < 34) {
      let g = l.kind >= 2,
        y = g ? mn(f, yr(0, d - 10)) : mn(f, d),
        m = l.y - (g ? (l.kind === 3 ? 5 : 2) * (1 - Ze(5, 16, d)) : 0);
      a = Ji(m, a, Ze(g ? 8 : 14, g ? 24 : 32, y));
    }
  }
  let u = Jr(i, e, 52);
  if (u) {
    let f = u.id === "peak" ? 52 : 32;
    a = Ji(u.y, a, Ze(9, f, mn(i - u.x, e - u.z)));
  }
  if (!Mn && t < 1030) return Ji(Fp(i, e), a, Ze(960, 1030, t));
  if (t < 99) {
    let f = ql(i, e) + (Jt(i, e, 24, 21) - 0.5) * 3;
    return Ji(f, a, Ze(71, 99, t));
  }
  return a;
}
var { sin: Aa, cos: Ru, abs: $t, max: Hr, min: qp, hypot: Cr } = Math;
function Gn(i, e, t) {
  let n = e - i.x,
    r = t - i.z,
    s = Ru(i.a),
    o = Aa(i.a);
  return [n * s - r * o, n * o + r * s];
}
function Pn(i, e, t) {
  let n = Ru(i.a),
    r = Aa(i.a);
  return { x: i.x + e * n + t * r, z: i.z - e * r + t * n };
}
function Ea(i, e = 2.23) {
  let t = [
      [-e, -e],
      [e, -e],
      [e, e],
      [-e, e],
    ].map(([a, c]) => Pn(i, a, c)),
    n = -1 / 0,
    r = 1 / 0,
    s = (a) => {
      (n = Hr(n, a)), (r = qp(r, a));
    };
  for (let a = Math.ceil(i.x - 3.16); a <= i.x + 3.16; a++)
    for (let c = Math.ceil(i.z - 3.16); c <= i.z + 3.16; c++) {
      let [h, l] = Gn(i, a, c);
      $t(h) <= e && $t(l) <= e && s(Mt(a, c));
    }
  for (let a = 0; a < 4; a++) {
    let c = t[a],
      h = t[(a + 1) % 4];
    s(Ne(c.x, c.z));
    for (let [l, u] of [
      [c.x, h.x],
      [c.z, h.z],
      [c.x + c.z, h.x + h.z],
    ])
      for (let f = Math.floor(qp(l, u)) + 1; f < Hr(l, u); f++) {
        let d = (f - l) / (u - l);
        s(Ne(c.x + (h.x - c.x) * d, c.z + (h.z - c.z) * d));
      }
  }
  return { y: Hr(Ne(i.x, i.z), n - 0.045), lo: r, hi: n };
}
function zl(i, e, t = !1) {
  let [n, r] = Gn(i, e.x, e.z),
    s = e.r * 1.04 + (e.mob ? 0.34 : 0.1);
  return !t && Cr(Hr(0, $t(n) - 2.26), Hr(0, $t(r) - 2.26)) < s
    ? !0
    : Cr(Hr(0, $t(n) - (t ? 1.99 : 1.06)), Hr(0, $t(r - 2.64) - 0.58)) < s;
}
function Yl(i, e, t) {
  if (e.some((n) => n !== i && !n.hidden && !n.dead && zl(i, n, !0))) return !1;
  for (let n of [-1.9, 0, 1.9]) {
    let r = Pn(i, n, 3.18),
      s = Ne(r.x, r.z);
    if (s > i.y + 0.035 || s < i.y - 0.93) return !1;
  }
  if (t) {
    let [n, r] = Gn(i, t.x, t.z);
    if ($t(n) > 1.36 && $t(n) < 2.32 && r > 1.97 && r < 3.67) return !1;
  }
  return !0;
}
function zp(i, e, t) {
  let [n, r] = Gn(i, e, t);
  if (r < 2.05) return null;
  if (i.data.porch && $t(n) < 1.99 && r <= 3.18) return i.y + 0.17;
  let s = r - (i.data.porch ? 0.97 : 0);
  return $t(n) > 0.97 || s > 2.89
    ? null
    : i.y + (s < 2.4 ? 0.15 : s < 2.63 ? 0.025 : -0.102);
}
var Lp = {
  Deck: [1, 1],
  WindowWall: [1, 0.2],
  Fence: [1, 0.1],
  FarmGate: [1, 0.1],
  Table: [0.8, 0.45],
  ...Object.fromEntries(Object.keys(An).map((i) => [i, [0.76, 0.48]])),
  Furnace: [0.84, 0.84],
  Bench: [1, 0.49],
  Cabin: [2.26, 2.26],
  Plot: [1.1, 1.1],
  Fire: [0.6, 0.6],
  Log: [1.04, 0.24],
  Wall: [1.04, 0.26],
  Roof: [1.06, 1.25, 1.16],
  Tent: [1.45, 1.46],
  LampPost: [0.27, 0.27],
};
function Yp(i) {
  let e = [];
  for (let t of i) {
    let n = (r, s, o = 0) => {
      let a = Pn(t, 0, o);
      e.push({ ...a, c: Ru(t.a), s: Aa(t.a), w: r + 0.44, h: s + 0.44 });
    };
    Lp[t.type] && n(...Lp[t.type]),
      t.type === "Cabin" &&
        n(
          t.data.porch ? 2 : 1,
          t.data.porch ? 1 : 0.42,
          t.data.porch ? 3.15 : 2.49,
        );
  }
  return e;
}
function Kp(i, e, t) {
  for (let n of i) {
    let r = e - n.x,
      s = t - n.z;
    if ($t(r * n.c - s * n.s) < n.w && $t(r * n.s + s * n.c) < n.h) return !0;
  }
  return !1;
}
var Bi = (i) => i === "Fence" || i === "FarmGate";
function Kl(i, e) {
  let t = i.a + (e * Math.PI) / 2,
    n = Pn(i, -1.04, 0);
  return { ...Pn({ ...n, a: t }, 1.04, 0), a: t };
}
function vu(i) {
  return i.type === "FarmGate" && i.data?.open
    ? Kl(i, -(i.data.swing || 1))
    : i;
}
function Xl(i, e) {
  if (Cr(i.x - e.x, i.z - e.z) < 1.4 || $t(i.y - e.y) > 0.27) return !1;
  for (let t of [-1, 1])
    for (let n of [-1, 1]) {
      let r = Pn(i, 1.04 * t, 0),
        s = Pn(e, 1.04 * n, 0);
      if (Cr(r.x - s.x, r.z - s.z) < 0.045) return !0;
    }
  return !1;
}
function Xp(i, e, t, n, r, s = "Wall") {
  let o = Bi(s),
    a = o ? 1.04 : 1,
    c = 0.72,
    h = null;
  for (let l of n) {
    if (l === r || l.dead || l.hidden || (o ? !Bi(l.type) : !gn(l.type)))
      continue;
    let u = vu(l),
      f = u.a + (Math.round((t - u.a) / (Math.PI / 2)) * Math.PI) / 2;
    for (let d of [-1, 1])
      for (let g of [-1, 1]) {
        let y = Pn(u, d * a, 0),
          m = Pn({ ...y, a: f }, g * a, 0),
          p = Cr(i - m.x, e - m.z);
        p < c &&
          Cr(m.x - u.x, m.z - u.z) > 1 &&
          ((c = p), (h = { ...m, a: f, link: l }));
      }
  }
  return h;
}
var gn = (i) => i === "Wall" || i === "WindowWall";
function Zp(i, e, t, n, r, s) {
  let o = null,
    a = 0.84;
  if (i === "Table") {
    for (const deck of r) {
      if (deck.type !== "Deck" || deck.dead) continue;
      const gap = Cr(deck.x - e, deck.z - t);
      if (gap < a) {
        a = gap;
        o = {
          x: deck.x,
          z: deck.z,
          y: deck.y,
          a: deck.a + (Math.round((n - deck.a) / (Math.PI / 2)) * Math.PI) / 2,
          link: deck,
        };
      }
    }
    return o;
  }
  if (i !== "Deck" && !gn(i)) return null;
  for (let c of r)
    if (!(c === s || c.type !== "Deck" || c.dead))
      for (let h = 0; h < 4; h++) {
        let l = c.a + (h * Math.PI) / 2,
          u = Pn({ ...c, a: l }, 0, i === "Deck" ? 2 : 1),
          f = Cr(e - u.x, t - u.z);
        f >= a ||
          ((a = f),
          (o = {
            ...u,
            y: c.y,
            a:
              i === "Deck"
                ? c.a + (Math.round(((n - c.a) * 2) / Math.PI) * Math.PI) / 2
                : l,
            link: c,
          }));
      }
  return o;
}
function Ll(i, e) {
  if (i.type === "Deck" && e.type === "Table")
    return Cr(i.x - e.x, i.z - e.z) < 0.01;
  if (i.type !== "Deck" || !gn(e.type)) return !1;
  let [t, n] = Gn(e, i.x, i.z);
  return $t(t) < 0.01 && $t($t(n) - 1) < 0.01 && $t(Aa(2 * (i.a - e.a))) < 0.01;
}
function Pp(i, e) {
  if ($t(i.y - e.y) > 0.025) return !1;
  if (
    (i.type === "Table" && gn(e.type)) ||
    (e.type === "Table" && gn(i.type))
  ) {
    const table = i.type === "Table" ? i : e,
      wall = i.type === "Table" ? e : i;
    const [dx, dz] = Gn(wall, table.x, table.z);
    return Math.abs(dx) < 0.01 && Math.abs(Math.abs(dz) - 1) < 0.01;
  }
  if (gn(i.type) && gn(e.type)) {
    if (Cr(i.x - e.x, i.z - e.z) < 1.39) return !1;
    for (let t of [-1, 1])
      for (let n of [-1, 1]) {
        let r = Pn(i, t, 0),
          s = Pn(e, n, 0);
        if (Cr(r.x - s.x, r.z - s.z) < 0.02) return !0;
      }
  }
  if (i.type === "Deck" && e.type === "Deck") {
    let [t, n] = Gn(i, e.x, e.z);
    return $t(Aa(2 * (i.a - e.a))) < 0.01 && $t(Hr($t(t), $t(n)) - 2) < 0.01;
  }
  return Ll(i, e) || Ll(e, i);
}
var z1 = fu.concat(
    Ca.map((i, e) => ({
      base: i,
      at: i.station || "Hand",
      key: "ordinary" + e,
      id: i.id,
      n: i.count,
      cost: i.costs,
    })),
  ),
  Jp = (i) => (i === "Hand" ? "Рюкзак" : De[i]);
