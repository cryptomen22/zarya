function Cs(i, e) {
  try {
    return localStorage.setItem("dawn." + i, JSON.stringify(e)), !0;
  } catch {
    return !1;
  }
}
function Io(i) {
  try {
    return JSON.parse(localStorage.getItem("dawn." + i)) || {};
  } catch {
    return {};
  }
}
function Iu() {
  let i = new Uint32Array(2);
  return (
    crypto.getRandomValues(i),
    Array.from(i, (e) => e.toString(36).slice(-5))
      .join("-")
      .toUpperCase()
  );
}
function vp(i) {
  return typeof i == "string" && /^world(?:\.[a-z0-9-]+)?$/.test(i);
}
var yu = Io("current"),
  li = vp(yu) && Io(yu).seed !== void 0 ? yu : "world",
  kt = Io(li);
kt.seed === void 0 && (kt.seed = kt.player ? null : Iu());
Tp(kt.seed, kt.journey?.towns);
var Ol = (i) => i.seed ?? "Истоки";
function Ap(i) {
  return Cs(li, {
    version: 2,
    seed: kt.seed,
    name: kt.name,
    favorite: kt.favorite,
    mode: kt.mode,
    ...i,
  });
}
function Ep(i) {
  function e() {
    let o =
      kt.seed === null ? "Истоки \xB7 прежняя долина" : "Сид \xB7 " + Ol(kt);
    K("currentSeed").classList.toggle("keepName", !!kt.name),
      (K("currentSeed").textContent =
        (kt.name || o) + (kt.mode === "explore" ? " \xB7 Исследование" : "")),
      (K("seedInfo").textContent = o);
  }
  e();
  let t = () => "world." + Iu().toLowerCase(),
    n = K("realmList");
  function r(o) {
    if (o === li) {
      i();
      return;
    }
    if (!Cs("current", o)) return be("Хранилище недоступно");
    try {
      sessionStorage.setItem("dawn.enter", o);
    } catch {}
    location.reload();
  }
  function s() {
    n.replaceChildren();
    let o = [li];
    try {
      for (let c = 0; c < localStorage.length; c++) {
        let h = localStorage.key(c);
        if (!h?.startsWith("dawn.")) continue;
        let l = h.slice(5);
        vp(l) && l !== li && o.push(l);
      }
    } catch {}
    let a = o
      .map((c) => {
        let h = Io(c);
        return [c, c === li && !h.player ? kt : h];
      })
      .filter(([, c]) => c.player || c.seed !== void 0);
    a.sort((c, h) => +!!h[1].favorite - +!!c[1].favorite);
    for (let [c, h] of a) {
      let S = function (x) {
          let R = { ...h, ...x };
          if (!Cs(c, R)) return be("Недостаточно места для записи");
          c === li && (Object.assign(kt, x), e()), s();
        },
        I = function (x, R, M) {
          let T = document.createElement("button");
          (T.textContent = x),
            (T.onclick = R),
            (T.dataset.realm = M),
            y.append(T);
        },
        l = document.createElement("div"),
        u = document.createElement("button"),
        f = document.createElement("b"),
        d = document.createElement("small");
      (l.className = "realm"),
        (l.dataset.world = c),
        (u.className = "enterRealm"),
        u.setAttribute("aria-current", String(c === li)),
        (f.textContent = (h.favorite ? "\u2605  " : "") + (h.name || Ol(h))),
        (d.textContent =
          (c === li ? "\u25C6  " : "") +
          (h.mode === "explore" ? "Исследование" : "Выживание") +
          (h.player
            ? " \xB7 День " +
              h.player.day +
              "  \xB7  " +
              (h.builds?.length || 0) +
              " постр."
            : " \xB7 Новый мир")),
        u.append(f, d),
        (u.onclick = () => r(c));
      let g = document.createElement("button"),
        y = document.createElement("div");
      (g.textContent = "\u2022\u2022\u2022"),
        (g.ariaLabel = "Управление миром " + f.textContent),
        g.setAttribute("aria-expanded", "false"),
        (y.className = "manageRealm"),
        (y.hidden = !0),
        (g.onclick = () => {
          (y.hidden = !y.hidden),
            g.setAttribute("aria-expanded", String(!y.hidden)),
            y.hidden || y.scrollIntoView({ block: "nearest" });
        });
      let m = document.createElement("input"),
        p = document.createElement("small");
      (m.value = h.name || ""),
        (m.placeholder = "Название мира"),
        (m.maxLength = 24),
        (m.ariaLabel = "Название мира"),
        (p.textContent =
          "Сид \xB7 " + Ol(h) + "  /  Альбом остаётся в исходном мире."),
        y.append(m),
        I("Сохранить", () => S({ name: m.value.trim() }), "rename"),
        I(
          h.favorite ? "\u2605 Снять" : "\u2606 В избранное",
          () => S({ favorite: !h.favorite }),
          "favorite",
        ),
        I(
          "Создать копию",
          () => {
            let x = {
              ...h,
              name: (h.name || Ol(h)).slice(0, 16) + " \xB7 копия",
              favorite: !1,
            };
            if (!Cs(t(), x)) return be("Недостаточно места для копии");
            s(), be("Копия создана. Прогресс теперь независимый.");
          },
          "copy",
        ),
        I("Скачать мир", () => downloadRealm(h), "export"),
        y.append(p),
        l.append(u, g, y),
        n.append(l);
    }
  }
  setupRealmImport(s);
  K("realms").addEventListener("click", s),
    (K("newRealm").onsubmit = (o) => {
      o.preventDefault();
      let a = K("seed").value.trim().normalize("NFC") || Iu(),
        c = t(),
        h = K("realmName").value.trim(),
        l = K("realmMode").value;
      if (!Cs(c, { version: 2, seed: a, name: h, mode: l }))
        return be("Не удалось создать мир. Проверьте свободное место.", 4e3);
      r(c);
    });
  try {
    let o = sessionStorage.getItem("dawn.enter");
    if ((sessionStorage.removeItem("dawn.enter"), o !== li)) return;
  } catch {
    return;
  }
  i();
}
var w1;
function O1() {
  return (w1 ??= new Promise((i, e) => {
    let t = indexedDB.open("Zarya-film", 1);
    (t.onupgradeneeded = () =>
      t.result
        .createObjectStore("shots", { keyPath: "id" })
        .createIndex("world", "world")),
      (t.onsuccess = () => i(t.result)),
      (t.onerror = t.onblocked = () => e(new Error("storage")));
  }));
}
async function Co(i, e) {
  let t = await O1();
  return new Promise((n, r) => {
    let s = t.transaction("shots", i === "list" ? "readonly" : "readwrite"),
      o = s.objectStore("shots"),
      a = i === "list" ? o.index("world").getAll(li) : o[i](e);
    (s.oncomplete = () => n(a.result)),
      (s.onabort = s.onerror = () => r(new Error("storage")));
  });
}
var Br = null;
async function Ta(i, e) {
  if (!Br)
    try {
      if (i === "add") {
        let { blob: t, ...n } = e;
        return await Co(i, { ...n, bytes: await t.arrayBuffer() });
      }
      return i === "delete"
        ? await Co(i, e)
        : (await Co("list")).map(({ bytes: t, ...n }) => ({
            ...n,
            blob: n.blob || new Blob([t], { type: "image/jpeg" }),
          }));
    } catch {
      if (((Br = []), i === "delete")) throw new Error("storage");
    }
  if (i === "list") return Br.slice();
  i === "add" && Br.push(e),
    i === "delete" && (Br = Br.filter((t) => t.id !== e));
}
function q1() {
  let i = K("wallpaper"),
    e = K("wallHint"),
    t = K("wallList"),
    n = null,
    r = 0,
    s = [],
    o = 0;
  function a(h) {
    n && URL.revokeObjectURL(n),
      (n = h ? URL.createObjectURL(h) : null),
      n ? (i.src = n) : i.removeAttribute("src"),
      (i.hidden = !n || K("menu").hidden);
  }
  Co("get", "backdrop")
    .then((h) => {
      h?.bytes && !r && a(new Blob([h.bytes], { type: "image/jpeg" }));
    })
    .catch(() => {});
  async function c(h) {
    let l = ++r;
    a(h);
    try {
      if (h) {
        let u = await h.arrayBuffer();
        if (l !== r) return;
        await Co("put", { id: "backdrop", world: "@menu", bytes: u });
      } else await Co("delete", "backdrop");
      l === r &&
        be(h ? "Снимок установлен на фон меню" : "Живой фон восстановлен");
    } catch {
      be("Хранилище недоступно. Изменение действует до перезагрузки.");
    }
  }
  return (
    (K("liveBackground").onclick = () => c(null)),
    (K("wallSettings").ontoggle = async (h) => {
      let l = ++o;
      t.replaceChildren();
      for (let f of s) URL.revokeObjectURL(f);
      if (((s = []), !h.target.open)) return;
      let u = await Ta("list");
      if (l === o) {
        e.textContent = u.length
          ? "Выберите снимок из альбома этого мира. Фон общий для всех миров."
          : "Сделайте первый снимок через паузу \u2192 Фоторежим.";
        for (let f of u.reverse()) {
          let d = document.createElement("button"),
            g = new Image();
          (g.src = URL.createObjectURL(f.blob)),
            s.push(g.src),
            (g.alt = f.title),
            (g.loading = "lazy"),
            d.append(g),
            (d.onclick = () => c(f.blob)),
            t.append(d);
        }
      }
    }),
    c
  );
}
var Cu = (i, e, t) => Math.min(t, Math.max(e, i)),
  Su = [
    ["Оригинал", "transparent"],
    ["Мёд", "#ff9e222a"],
    ["Иней", "#549aff32"],
    ["Плёнка", "#ae436123"],
    ["Сумрак", "#071d425a"],
  ],
  Wp = [
    ["Экран", 0],
    ["Кино", 2.39],
    ["16:9", 16 / 9],
    ["1:1", 1],
    ["9:16", 9 / 16],
  ],
  Vp = {
    fov: ["Зум", 19, 88, 0.5],
    height: ["Высота", 0.3, 22, 0.1],
    radius: ["Отлёт", 0, 20, 0.1],
    hour: ["Свет", 0, 23.99, 0.01],
    look: ["Цвет", Su],
    ratio: ["Кадр", Wp],
  },
  Up = (i) =>
    [Math.floor(i), Math.floor((i % 1) * 60)]
      .map((e) => String(e).padStart(2, "0"))
      .join(":");
