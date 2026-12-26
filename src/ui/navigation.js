function Yt(i = "", e = !1) {
  if (i === "inventory") Pt("packOpen");
  if (i === "journal" || i === "atlas") Pt("paper");
  delete K("overlay").dataset.shop;
  K("handGrid")?.remove();
  if (i && locked()) document.exitPointerLock();
  if (Ke === "journal" && i !== "journal") et.valley.hooks[3].station("");
  if ((pr && i && V1(2), i === "studio")) {
    rp(),
      an(),
      g1(!0),
      (Ke = i),
      (K("overlay").hidden = K("hud").hidden = !0),
      Nl.open();
    return;
  }
  (ap = i === "atlas" && e),
    Ke === "inventory" && ma.stop(),
    Ke === "settings" && i !== "settings" && (K("wallSettings").open = !1),
    Ke === "worlds" && document.activeElement?.blur(),
    rp(),
    (Ke = i),
    g1(!!Ke && !Zt),
    (K("menu").hidden = !Zt || !!Ke),
    (K("wallpaper").hidden =
      !Zt || !!Ke || !K("wallpaper").hasAttribute("src")),
    (K("skyDemo").hidden = Ke !== "skyDemo"),
    (K("overlay").hidden = !Ke || Ke === "skyDemo"),
    (K("hud").hidden = Zt || !!Ke),
    (K("toast").hidden = !0),
    Ke !== "skyDemo" &&
      Ke &&
      (an(),
      (document.querySelector("#overlay h2").textContent = _b[Ke]),
      (K("close").hidden = Ke === "dead"),
      document.querySelectorAll("article").forEach((t) => {
        (t.hidden = t.id !== i), (t.scrollTop = 0);
      }),
      Ke === "atlas" && $b(),
      Ke === "inventory" && (fr(), ma.open()));
}
function tp() {
  if (eu && ["settings", "advice"].includes(Ke)) return K("proceed").click();
  if (Ke === "studio") return Nl.back();
  if (ap) return Yt();
  if (Ke === "skyDemo") return Zt || Je.arrive(A), Yt("settings");
  if (!(Ke === "dead" || (Zt && !Ke))) {
    if (!Ke && Kt) {
      fr();
      return;
    }
    Yt(
      !Ke || (!Zt && ["settings", "about", "atlas"].includes(Ke))
        ? "paused"
        : "",
    );
  }
}
function lo() {
  Db(),
    Cs("config", ft),
    (K("sound").innerHTML = Zi(ft.muted ? "mute" : "volume"));
}
