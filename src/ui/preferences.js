const defaultExtra = {
  view: 0,
  distance: 5.16,
  limit: 0,
  bobbing: true,
  reflect: "auto",
  trees: 0,
  luma: 100,
  chroma: 100,
};
const pref = {
  locale: "ru",
  scheme: "auto",
  ...defaultExtra,
  ...Io("interface3"),
};
const english = () => pref.locale === "en";
const translate = (value) =>
  english()
    ? value.replace(phraseRx, (x) => wordsEN[x.replace(/\s+/g, " ")] || x)
    : value;
const originals = new WeakMap();
function localizeNode(node) {
  if (node.nodeType === 3) {
    if (
      !node.parentElement ||
      node.parentElement.closest(".enterRealm b,.keepName,script,style")
    )
      return;
    let old = originals.get(node),
      source = old?.last === node.data ? old.source : node.data;
    if (!/[а-яё]/i.test(source)) return;
    const next = translate(source);
    if (node.data !== next) {
      if (
        node.parentElement.tagName === "OPTION" &&
        !node.parentElement.hasAttribute("value")
      )
        node.parentElement.value = source;
      originals.set(node, { source, last: next });
      node.data = next;
    }
  } else if (node.nodeType === 1) {
    for (const key of ["aria-label", "placeholder", "title", "alt"]) {
      if (!node.hasAttribute(key)) continue;
      const raw = node.getAttribute(key),
        attr = node.getAttributeNode(key),
        old = originals.get(attr);
      const orig = old?.last === raw ? old.source : raw,
        next = translate(orig);
      if (raw !== next) {
        originals.set(attr, { source: orig, last: next });
        node.setAttribute(key, next);
      }
    }
  }
}
function localizeTree(root) {
  localizeNode(root);
  const walker = document.createTreeWalker(root, 5);
  while (walker.nextNode()) localizeNode(walker.currentNode);
}
const observerUI = new MutationObserver((changes) => {
  if (!english()) return;
  for (const change of changes) {
    if (change.type === "childList") {
      for (const node of change.addedNodes)
        if (node.isConnected) localizeTree(node);
    } else localizeNode(change.target);
  }
});
function languageChange() {
  document.documentElement.lang = pref.locale;
  document.title = translate("Заря · Долина ветров");
  K("language").textContent = english() ? "RU" : "EN";
  K("language").ariaLabel = english() ? "Русский" : "English";
  K("locale").value = pref.locale;
  localizeTree(K("app"));
  observerUI.takeRecords();
}
function savePrefs() {
  if (!Cs("interface3", pref)) be("Не удалось сохранить настройки");
}
function syncExtra() {
  for (const key of [...Object.keys(defaultExtra), "scheme", "locale"]) {
    let el = K(key);
    if (el.type === "checkbox") el.checked = pref[key];
    else el.value = String(pref[key]);
    el.oninput = () => {
      pref[key] =
        el.type === "checkbox"
          ? el.checked
          : typeof defaultExtra[key] === "number"
            ? +el.value
            : el.value;
      if (key === "locale") languageChange();
      applyExtra();
      savePrefs();
    };
  }
  applyExtra();
}
function applyExtra() {
  K("world").style.filter =
    pref.luma === 100 && pref.chroma === 100
      ? "none"
      : "brightness(" + pref.luma + "%) saturate(" + pref.chroma + "%)";
  document.body.classList.toggle(
    "pc",
    pref.scheme === "pc" ||
      (pref.scheme === "auto" && !matchMedia("(pointer:coarse)").matches),
  );
}
