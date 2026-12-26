function w0(i, e, t, n, r) {
  let s = null,
    o = !1,
    a = [],
    c = 2,
    h = !1,
    l = null,
    u = (x, R, M, T, v) => {
      let b = document.createElement("button");
      return (
        (b.className = R),
        (b.innerHTML = x),
        (b.dataset[M] = T),
        (b.ariaLabel = b.title = v),
        b
      );
    };
  function f(x, R, M, T = !1) {
    let v = [];
    for (let b = R; b < M; b++) {
      if (b === 27 && R !== 27) continue;
      let C = i.slots[b];
      const previous = T && x.children[b];
      const key = T && [C, i.counts[C], i.selected === b, i.levels[C]].join("/");
      if (previous && previous.dataset.state === key) {
        const wear = previous.querySelector(".wearBar");
        if (wear) {
          const width = 0.8 * i.wear[C] + "%";
          if (wear.style.width !== width) wear.style.width = width;
        }
        if (!!wear === (C && i.wear[C] != null ? true : false)) continue;
      }
      let V = u(
          Zh(C, i.counts[C]),
          "slot" +
            (i.selected === b ? " equipped" : "") +
            (!T && s === b ? " chosen" : ""),
          "slot",
          b,
          (De[C] || "Свободно") + " \xB7 " + (b + 1),
        );
      if (C && i.wear[C] != null) {
        let q = document.createElement("i");
        (q.className = "wearBar"),
          (q.style.width = 0.8 * i.wear[C] + "%"),
          V.append(q);
      }
      if (T) {
        V.dataset.state = key;
        V.onclick = () => t(b, !0);
        if (previous) previous.replaceWith(V);
        else x.append(V);
      } else v.push(V);
    }
    if (!T) x.replaceChildren(...v);
  }
  function d() {
    f(K("hotbar"), 0, 9, !0);
  }
  function g() {
    let x = i.counts.pack2 ? 18 : i.counts.pack1 ? 9 : 0,
      R = i.slots.reduce(
        (b, C, V) => (C && V !== 27 ? Math.max(b, V + 1) : b),
        0,
      );
    f(
      K("pack"),
      9,
      Math.min(
        i.slots.length,
        Math.max(46, Math.ceil((R - 1) / 9) * 9 + 1) + x,
      ),
    ),
      f(K("belt"), 0, 9),
      f(K("lamp"), 27, 28);
    let M = i.slots[s];
    K("itemInfo").disabled = !(M || i.item);
    K("itemInfo").onclick = () => explainItem(M || i.item);
    (K("heldItem").textContent = M
      ? De[M]
      : i.item
        ? (i.levels[i.item] > 1 ||
          ["axe", "pick", "hoe", "sword"].includes(i.item)
            ? xr[i.levels[i.item]] + " \xB7 "
            : "") + De[i.item]
        : "Свободная рука"),
      (K("tip").textContent = M
        ? De[M] +
          (o
            ? " \u2022 коснитесь следующего материала или ячейки"
            : " \u2022 выберите ячейку или место в рецепте")
        : h
          ? "Для улучшения выберите материал следующей ступени в рецептах."
          : "Для оружия, брони и инструментов подойдите к верстаку."),
      (K("gridSize").textContent = h
        ? "Верстак \xB7 3\xD73"
        : "Крафт \xB7 2\xD72"),
      K("plan").style.setProperty("--n", c),
      K("plan").replaceChildren(
        ...a.map((b, C) => u(Zh(b), "slot", "cell", C, De[b] || "Материал")),
      );
    let T = gu(a, c);
    (K("product").innerHTML = T
      ? Zh(T.id, T.count) + "<span>" + T.title + "</span>"
      : "<span>Результат</span>"),
      (K("make").disabled = !T || !!i.reason(T, h)),
      (K("make").textContent = T && i.reason(T, h) ? "Недоступно" : "Создать"),
      (K("needs").textContent = T
        ? i.reason(T, h) || "Материалы собраны"
        : "Выберите рецепт или заполните сетку");
    let v = Ca.filter(
      (b) =>
        (b.station !== "Bench" || h) &&
        (b.upgrade
          ? i.counts[b.id] && i.levels[b.id] + 1 === b.tier
          : !(i.levels[b.id] && i.counts[b.id])),
    ).map((b, C) => {
      let V = Object.entries(b.costs)
          .map(([U, G]) => De[U] + " \xD7 " + G)
          .join(" \xB7 "),
        q = b.station ? " \u2022 у верстака" : "",
        L = u(
          Zh(b.id) +
            "<span>" +
            b.title +
            (b.count > 1 ? " \xD7 " + b.count : "") +
            "<small>" +
            V +
            q +
            "</small></span>",
          "recipe" + (i.reason(b, h) ? " dim" : ""),
          "recipe",
          b.id,
          b.title,
        );
      return (
        (L.onclick = () => {
          if (b.rows.length > c || b.rows[0].length > c)
            return be("У верстака доступна сетка 3\xD73");
          (s = null),
            (o = !1),
            a.fill(null),
            b.rows.forEach((U, G) => U.forEach((k, w) => (a[G * c + w] = k))),
            g();
        }),
        L
      );
    });
    K("recipes").replaceChildren(...v);
  }
  function y(x, R) {
    if (R) {
      if (R.dataset.slot != null) {
        let M = +R.dataset.slot;
        if (
          (M < 9 && ["plate", "shield"].includes(i.slots[x])) ||
          (x < 9 && ["plate", "shield"].includes(i.slots[M]))
        )
          return be("Наденьте через дневник \u2192 Снаряжение");
        if (x === M) M < 9 && t(M, !1);
        else if (!i.swap(x, M)) return be("Сюда можно надеть факел");
        (s = null), (o = !1), t();
      } else
        R.dataset.cell != null &&
          ((a[+R.dataset.cell] = i.slots[x]), s === x && (o = !0));
      g();
    }
  }
  function m(x) {
    if (x.dataset.slot != null) {
      let R = +x.dataset.slot;
      if (o && s !== null)
        return (s = s === R || !i.slots[R] ? null : R), (o = !1), g();
      if (s !== null) return y(s, x);
      i.slots[R] && (s = R);
    } else {
      if (s !== null) return y(s, x);
      a[+x.dataset.cell] = null;
    }
    g();
  }
  let p = K("inventory");
  p.addEventListener("pointerdown", (x) => {
    let R = x.target.closest(".slot");
    !R ||
      l ||
      (R.setPointerCapture(x.pointerId),
      (l = { el: R, x: x.clientX, y: x.clientY, id: x.pointerId }));
  }),
    p.addEventListener("pointermove", (x) => {
      !l ||
        l.id !== x.pointerId ||
        !i.slots[l.el.dataset.slot] ||
        (!l.clone &&
          Math.hypot(x.clientX - l.x, x.clientY - l.y) > 7 &&
          ((l.clone = l.el.cloneNode(!0)),
          l.clone.classList.add("dragging"),
          K("app").append(l.clone)),
        l.clone &&
          (l.clone.style.transform =
            "translate(" +
            x.clientX +
            "px," +
            x.clientY +
            "px) translate(-50%,-50%)"));
    });
  function S(x) {
    if (!l || l.id !== x.pointerId) return;
    let { el: R, clone: M } = l;
    (l = null),
      M?.remove(),
      x.type !== "pointercancel" &&
        (M
          ? y(
              +R.dataset.slot,
              document
                .elementFromPoint(x.clientX, x.clientY)
                ?.closest("#inventory .slot"),
            )
          : m(R));
  }
  p.addEventListener("pointerup", S),
    p.addEventListener("pointercancel", S),
    (K("clear").onclick = () => {
      a.fill(null), (s = null), (o = !1), g();
    }),
    (K("make").onclick = () => {
      let x = gu(a, c);
      i.craft(x, h && e("Bench", 4)) &&
        (r?.(x),
        n("craft"),
        (s = null),
        (o = !1),
        t(),
        g(),
        (K("needs").textContent =
          "Создано \u2022 " + x.title + " \xD7 " + x.count));
    });
  function I() {
    l?.clone?.remove(), (l = null);
  }
  return (
    window.addEventListener("blur", I),
    {
      bar: d,
      render: g,
      get dragging() {
        return !!l;
      },
      stop: I,
      open() {
        (s = null),
          (o = !1),
          (h = e("Bench", 4)),
          (c = h ? 3 : 2),
          (a = Array(c * c).fill(null)),
          g(),
          (K("recipes").scrollTop = 0);
      },
    }
  );
}
