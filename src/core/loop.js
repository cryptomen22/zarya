async function sM() {
  (Je = await f1(K("world"), ft, kt)), eM();
  let i = 0,
    e = 0,
    t = !0;
  window.addEventListener("resize", () => (t = !0)),
    K("world").addEventListener("webglcontextlost", (a) => {
      a.preventDefault(), an(), be("Восстановление графики\u2026");
    }),
    K("world").addEventListener("webglcontextrestored", () =>
      location.reload(),
    );
  let worstFrame = 0,
    stalls = 0;
  let n = performance.now(),
    r = 0,
    s = 0;
  function o(a) {
    if (editorOpen) {
      if (dirtyFigure || t) showFigure();
      i = a;
      t = false;
      requestAnimationFrame(o);
      return;
    }
    if (pref.limit && !Ke && !t) {
      if (a < nextRender - 1) {
        requestAnimationFrame(o);
        return;
      }
      const interval = 1000 / pref.limit;
      nextRender = Math.max(a - interval * 0.9, nextRender) + interval;
    } else nextRender = 0;
    ou &&
      !pr &&
      !ma.dragging &&
      (hu.update(a) || et.valley.hooks[3].update()) &&
      (Ke === "inventory" && ma.render(), Ke === "journal" && et.render()),
      Je.adapt(
        pref.limit ? Math.max(16.67, a - i - 1000 / pref.limit + 16.67) : a - i,
        !Zt && !Ke && !document.hidden,
      );
    if (ft.meter && !Ke && !Zt && i) {
      worstFrame = Math.max(worstFrame, a - i);
      if (a - i > 100) stalls++;
    } else {
      worstFrame = stalls = 0;
    }
    let c = fn((a - i) * 0.001, 0, 0.1);
    if (((i = a), Ke === "studio")) Nl.draw(e, t), (t = !1);
    else if (!(Zt && !Ke && !K("wallpaper").hidden)) {
      if (!Ke || t || Ke === "skyDemo" || (Zt && Ke === "settings")) {
        if (((A.travel = 0), !Zt && !Ke)) {
          followHead(c);
          for (let h = c; h > 0 && !Ke; h -= 0.033) iM(Un(0.033, h));
          Ke || rM();
        }
        (e += c),
          Ke === "skyDemo"
            ? Je.render(e, c, A, !0, null, v1)
            : Je.render(e, c, A, Zt, !Zt && Kt && lp()),
          (t = !1),
          !Zt &&
            !Ke &&
            ft.meter &&
            (r++,
            (s = Math.max(s, Je.renderer.info.render.calls)),
            a - n > 850 &&
              ((K("perf").textContent =
                Math.round((1e3 * r) / (a - n)) +
                " FPS \xB7 " +
                s +
                " выз. \xB7 " +
                Je.stats().chunks +
                " ч. \xB7 " +
                Math.round(Je.renderer.getPixelRatio() * 100) +
                "% · " +
                Math.round(worstFrame) +
                " ms · >100 ms × " +
                stalls),
              (worstFrame = 0),
              (r = s = 0),
              (n = a)));
      }
    }
    K("perf").hidden === !!ft.meter && (K("perf").hidden = !ft.meter),
      (Zt || Ke || !ft.meter) && ((r = s = 0), (n = a)),
      (!Ke || Zt) &&
        jb(
          !Zt && uo(),
          Zt ? 0.69 : Je.fires.reduce((h, l) => Xt(h, 1 - Fn(l) / 8), 0),
          !Zt && !Ke ? A : null,
          Je.nodes,
        ),
      requestAnimationFrame(o);
  }
  document
    .querySelectorAll("input,select")
    .forEach((a) => a.addEventListener("input", () => (t = !0))),
    o(performance.now()),
    (K("load").hidden = !0);
}
