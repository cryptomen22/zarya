function lm(i, e) {
  let t = ["eye", "joy", "jump", "use", "hit", "sprint", "guard", "dodge"],
    n = K("padSelect"),
    r = K("padX"),
    s = K("padY");
  i.pad ??= {};
  function o() {
    for (let a of t) {
      let [c, h] = i.pad[a] || [0, 0],
        l = a === "joy" ? "max(-2vw," + c + "vw)" : "min(3vw," + c + "vw)";
      if (!pref.layout?.[a]) K(a).style.translate = l + " min(4vh," + h + "vh)";
      a === n.value && ((r.value = c), (s.value = h));
    }
  }
  (n.onchange = o),
    (r.oninput = s.oninput =
      () => {
        if (pref.layout?.[n.value]) {
          delete pref.layout[n.value];
          savePrefs();
          for (const key of ["left", "top", "right", "bottom", "scale"])
            K(n.value).style[key] = "";
        }
        (i.pad[n.value] = [+r.value, +s.value]), o(), e();
      }),
    (K("padReset").onclick = () => {
      delete pref.layout;
      savePrefs();
      for (const id of t)
        for (const key of ["left", "top", "right", "bottom", "scale"])
          K(id).style[key] = "";
      (i.pad = {}), o(), e();
    }),
    o();
}
var ji = 300,
  Hi = ji / 2,
  um = [
    [92, 144, 99],
    [194, 167, 102],
    [159, 108, 57],
    [96, 108, 122],
    [171, 204, 223],
    [27, 89, 122],
  ],
  Gu;
function J1(i, e, t, n, r) {
  if (!r && Gu) return Gu;
  let s = i.createImageData(ji, ji);
  for (let o = 0; o < ji; o++) {
    let a = 0;
    for (let c = 0; c < ji; c++) {
      let h = Math.hypot(c - Hi, o - Hi) / Hi;
      if (h > 1) continue;
      let l = (n * (r ? 1 : h)) / Hi,
        u = e + (c - Hi) * l,
        f = t + (o - Hi) * l,
        d = Mt(u, f),
        g = um[d < Ye ? 5 : kn(u, f)],
        y = Math.min(1.21, Math.max(0.66, 0.92 + d * 0.004 + 0.033 * (a - d))),
        m = (o * ji + c) * 4;
      for (let p = 0; p < 3; p++) s.data[m + p] = g[p] * y;
      (s.data[m + 3] = 255), (a = d);
    }
  }
  return r || (Gu = s), s;
}
