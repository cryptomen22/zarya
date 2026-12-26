function initializeInterface() {
  installTouchLayout();
  setupControls();
  K("itemClose").onclick = () => K("detail").close();
  K("detail").onclick = (e) => {
    if (e.target === K("detail")) K("detail").close();
  };
  for (const el of document.querySelectorAll(".dress"))
    el.onclick = () => dress(true);
  K("applyDress").onclick = () => dress(false, true);
  K("undoDress").onclick = () => dress(false);
  K("randomDress").onclick = () => {
    draft = Object.values(palettes).map((list) =>
      Math.floor(Math.random() * list.length),
    );
    choices();
    repaint();
  };
  K("language").onclick = () => {
    pref.locale = english() ? "ru" : "en";
    languageChange();
    savePrefs();
  };
  K("defaults").onclick = () => {
    Object.assign(pref, defaultExtra);
    syncExtra();
    savePrefs();
    K("quality").selectedIndex = 1;
    K("quality").oninput();
    K("adaptive").checked = true;
    K("adaptive").oninput();
  };
  syncExtra();
  languageChange();
  observerUI.observe(K("app"), {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["title", "placeholder", "aria-label", "alt"],
  });
}
let nextRender = 0;
