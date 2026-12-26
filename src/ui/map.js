function dm(i, e, t, n, r, s = !1, o = []) {
  let a = K("mapImage"),
    c = a.getContext("2d"),
    h = ba(i.x, i.z, 270).slice(0, 6);
  for (let p of o) Math.hypot(i.x - p.x, i.z - p.z) < 270 && h.push(p);
  let l, u, f, d, g;
  function y(p) {
    (l = p),
      (f = l ? h : tn),
      (u =
        f.find(
          (R) =>
            R.id === t?.id && (R.id !== "home" || (R.x === t.x && R.z === t.z)),
        ) || f[0]);
    let S = l ? i.x : 0,
      I = l ? i.z : 0,
      x = l ? 270 : Ss;
    (d = (R) => {
      let M = R.x - S,
        T = R.z - I,
        v = Math.max(1, Math.hypot(M, T)),
        b = l ? Hi / x : Hi / Math.sqrt(x * v);
      return [Hi + M * b, Hi + T * b];
    }),
      (g = J1(c, S, I, x, l)),
      K("valley").setAttribute("aria-pressed", String(!l)),
      K("around").setAttribute("aria-pressed", String(l)),
      K("mapRows").classList.toggle("nearby", l),
      (K("travel").hidden = l),
      K("track").parentElement.classList.toggle("local", l),
      m();
  }
  function m() {
    c.clearRect(0, 0, ji, ji), c.putImageData(g, 0, 0);
    let p = K("mapRows");
    p.replaceChildren();
    for (let [I, x] of f.entries()) {
      let [R, M] = d(x);
      c.beginPath(),
        c.arc(R, M, x === u ? 12 : l ? 10 : 6.2, 0, 2 * Math.PI),
        (c.fillStyle = e.has(x.id) || x === u ? "#ffce66" : "#21374a"),
        c.fill(),
        (c.strokeStyle = x === u ? "#fff" : "#ffde9c"),
        (c.lineWidth = x === u ? 3 : 1.5),
        c.stroke(),
        l &&
          ((c.fillStyle = x === u ? "#21374a" : "#fff"),
          (c.font = "bold 15px sans-serif"),
          (c.textAlign = "center"),
          c.fillText(I + 1, R, M + 5));
      let T = document.createElement("button");
      (T.textContent =
        (l ? I + 1 + " \xB7 " : e.has(x.id) ? "\u25C6 " : "\u25C7 ") + x.name),
        (T.dataset.id = x.id),
        T.setAttribute("aria-pressed", String(u === x)),
        (T.onclick = () => {
          (u = x), m();
        }),
        p.appendChild(T);
    }
    let S = !l && Math.hypot(i.x, i.z) > Ss;
    S ||
      (c.save(),
      c.translate(...d(i)),
      c.rotate(-i.yaw),
      (c.fillStyle = "#62ffee"),
      (c.strokeStyle = "#0c3042"),
      (c.lineWidth = 2),
      c.beginPath(),
      c.moveTo(0, -11),
      c.lineTo(7, 7),
      c.lineTo(0, 4),
      c.lineTo(-7, 7),
      c.closePath(),
      c.fill(),
      c.stroke(),
      c.restore()),
      (K("mapDetail").textContent = u
        ? Math.round(Math.hypot(u.x - i.x, u.z - i.z)) + " м \xB7 " + u.detail
        : "Пока ничего поблизости. Исследуйте земли за долиной."),
      (K("mapCount").textContent = l
        ? "Радиус 270 м   \xB7   X " +
          Math.round(i.x) +
          "   Z " +
          Math.round(i.z)
        : "Открыто " +
          e.size +
          " из " +
          tn.length +
          (S
            ? " \xB7 Вы за пределами долины."
            : " \xB7 Подойдите к камню, чтобы открыть переход.")),
      (K("travel").disabled = !e.has(u?.id)),
      (K("track").disabled = !u);
  }
  (K("valley").onclick = () => y(!1)),
    (K("around").onclick = () => y(!0)),
    (a.onclick = (p) => {
      let S = a.getBoundingClientRect(),
        I = (ji * (p.clientX - S.left)) / S.width,
        x = (ji * (p.clientY - S.top)) / S.height,
        R = 32;
      for (let M of f) {
        let [T, v] = d(M),
          b = Math.hypot(T - I, v - x);
        b < R && ((u = M), (R = b));
      }
      m();
    }),
    (K("track").onclick = () => n(u)),
    (K("travel").onclick = () => r(u)),
    y((s && h.length > 0) || t?.kind !== void 0 || Math.hypot(i.x, i.z) > Ss);
}
var Bl = document.createElement("canvas");
Bl.width = Bl.height = 80;
var wu = new Float64Array(6400),
  Ou = new Float64Array(6400),
  qu = new Uint8Array(6400),
  Lu = new Uint8Array(6400),
  Dr = 1 / 0,
  Qr = 1 / 0,
  cm = [],
  hm = 0;
// Commit a complete minimap only after the offscreen buffer is ready.
let radarJob = null;
function* paintRadar(centerX, centerZ) {
  let l = Dr,
    u = Qr;

  let f = Bl.getContext("2d"),
    d = f.createImageData(80, 80),
    g = 0,
    y = (centerX - l) / 4,
    m = (centerZ - u) / 4;
  for (let p = 0; p < 80; p++) {
    if (p % 2 === 0) yield;
    for (let S = 0; S < 80; S++) {
      let I = centerX + (S - 40) * 4,
        x = centerZ + (p - 40) * 4,
        R = (p + m) * 80 + S + y,
        M = p * 80 + S,
        T = S + y >= 0 && S + y < 80 && p + m >= 0 && p + m < 80,
        v = (Ou[M] = T ? wu[R] : Mt(I, x)),
        b = (Lu[M] = T ? qu[R] : v < Ye ? 5 : kn(I, x)),
        C = um[b],
        V = 4 * M,
        q =
          v < Ye
            ? 1.23
            : Math.min(
                1.32,
                Math.max(0.62, 0.91 + 0.008 * v + 0.055 * (g - v)),
              );
      g = v;
      for (let L = 0; L < 3; L++) d.data[V + L] = C[L] * q;
      d.data[V + 3] = 255;
    }
  }
  Dr = centerX;
  Qr = centerZ;
  ([wu, Ou] = [Ou, wu]),
    ([qu, Lu] = [Lu, qu]),
    f.putImageData(d, 0, 0),
    (cm = [...tn, ...ba(Dr, Qr, 174)]);
}
function fm(i, e, t, n, r) {
  if (!radarJob && (Math.abs(i.x - Dr) >= 15 || Math.abs(i.z - Qr) >= 15))
    radarJob = paintRadar(Math.round(i.x / 24) * 24, Math.round(i.z / 24) * 24);
  if (radarJob) {
    const until = performance.now() + 1.3;
    do {
      if (radarJob.next().done) {
        radarJob = null;
        hm = 0;
        break;
      }
    } while (performance.now() < until);
  }
  if (
    !Number.isFinite(Dr) ||
    e < hm ||
    Math.abs(i.x - Dr) > 100 ||
    Math.abs(i.z - Qr) > 100
  )
    return;
  hm = e + 0.1;
  let s = K("mini").getContext("2d");
  s.drawImage(
    Bl,
    (i.x - Dr) / 4 + 4,
    (i.z - Qr) / 4 + 4,
    72,
    72,
    0,
    0,
    144,
    144,
  ),
    s.save(),
    s.translate(72, 72),
    s.rotate(-i.yaw);
  let o = s.createRadialGradient(0, 0, 5, 0, 0, 62);
  o.addColorStop(0, "#e4ffffa6"),
    o.addColorStop(1, "#d9ffff00"),
    (s.fillStyle = o),
    s.beginPath(),
    s.moveTo(0, 0),
    s.arc(0, 0, 62, -2.38, -0.76),
    s.fill(),
    s.restore(),
    (s.lineWidth = 3),
    (s.strokeStyle = "#112b36");
  for (let l of cm) {
    let u = 72 + (l.x - i.x) / 2,
      f = 72 + (l.z - i.z) / 2;
    Math.hypot(u - 72, f - 72) > 68 ||
      (s.beginPath(),
      l.kind === 0
        ? (s.moveTo(u - 7, f),
          s.lineTo(u, f - 7),
          s.lineTo(u + 7, f),
          s.lineTo(u + 6, f + 6),
          s.lineTo(u - 6, f + 6),
          s.closePath())
        : l.kind >= 2
          ? (s.moveTo(u - 7, f + 5),
            s.lineTo(u, f - 7),
            s.lineTo(u + 7, f + 5),
            s.closePath())
          : s.arc(u, f, 5, 0, Math.PI * 2),
      (s.fillStyle = l.kind === void 0 ? "#fff6d5" : "#ffbf58"),
      s.fill(),
      s.stroke());
  }
  let a = t - i.x,
    c = n - i.z,
    h = Math.max(2, Math.hypot(a, c) / 62);
  s.beginPath(),
    s.arc(72 + a / h, 72 + c / h, 8, 0, 2 * Math.PI),
    (s.strokeStyle = "#ffdb76"),
    s.stroke();
  for (let l of r) {
    if (l.type === "Cabin" || l.pet || (l.npc && !l.hidden)) {
      let d = 72 + (l.x - i.x) / 2,
        g = 72 + (l.z - i.z) / 2;
      Math.hypot(d - 72, g - 72) < 67 &&
        (s.beginPath(),
        s.arc(d, g, l.type === "Cabin" ? 5 : 3, 0, 2 * Math.PI),
        (s.lineWidth = 2),
        (s.strokeStyle = "#103040"),
        s.stroke(),
        (s.fillStyle = l.pet ? "#d6ff92" : l.npc ? "#ffa253" : "#6effea"),
        s.fill());
    }
    if (!l.hostile || l.hidden || l.dead) continue;
    let u = Math.atan2(l.z - i.z, l.x - i.x),
      f = Math.hypot(l.x - i.x, l.z - i.z);
    f > 18 ||
      (s.beginPath(),
      s.arc(72, 72, 26 + f, u - 0.21, u + 0.21),
      (s.lineWidth = 9),
      (s.strokeStyle = "#441926"),
      s.stroke(),
      (s.lineWidth = 5),
      (s.strokeStyle = l.windup > 0 ? "#fff9ac" : "#ff6659"),
      s.stroke());
  }
  (s.lineWidth = 3),
    (s.font = "bold 21px sans-serif"),
    (s.fillStyle = "#fff"),
    (s.strokeStyle = "#112b36"),
    s.strokeText(translate("С"), 65, 23),
    s.fillText(translate("С"), 65, 23),
    s.save(),
    s.translate(72, 72),
    s.rotate(-i.yaw),
    s.beginPath(),
    s.moveTo(0, -16),
    s.lineTo(11, 11),
    s.lineTo(0, 6),
    s.lineTo(-11, 11),
    s.closePath(),
    (s.fillStyle = "#65ffef"),
    s.fill(),
    s.stroke(),
    s.restore();
}
