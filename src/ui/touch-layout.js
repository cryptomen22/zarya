function installTouchLayout() {
  const ids = ["joy", "hit", "jump", "use", "eye", "sprint", "guard", "dodge"];
  const apply = (el, pos) => {
    if (!pos) {
      for (const prop of [
        "left",
        "right",
        "top",
        "bottom",
        "translate",
        "scale",
      ])
        el.style[prop] = "";
      return;
    }
    const margin = Math.round(
      (el.id === "joy" ? 81 : el.id === "hit" ? 57 : 39) * pos.size,
    );
    Object.assign(el.style, {
      left: "clamp(" + margin + "px," + pos.x + "%,100% - " + margin + "px)",
      top: "clamp(" + margin + "px," + pos.y + "%,100% - " + margin + "px)",
      right: "auto",
      bottom: "auto",
      translate: "-50% -50%",
      scale: String(pos.size),
    });
  };
  const refresh = () => ids.forEach((id) => apply(K(id), pref.layout?.[id]));
  refresh();
  K("hydration").onclick = () => et.open(11);
  K("arrangeKeys").onclick = () => {
    let layout = JSON.parse(JSON.stringify(pref.layout || {})),
      active;
    const tr = fieldText,
      dialog = document.createElement("dialog");
    dialog.id = "layoutEditor";
    dialog.innerHTML =
      '<section></section><nav><span></span><input type="range" min="80" max="140" step="5" value="100"><button></button><button></button><button></button></nav>';
    const board = dialog.querySelector("section"),
      label = dialog.querySelector("span"),
      slider = dialog.querySelector("input");
    const [reset, cancel, save] = dialog.querySelectorAll("button");
    slider.ariaLabel = tr("Размер", "Size");
    reset.textContent = tr("Сброс", "Reset");
    cancel.textContent = tr("Назад", "Back");
    save.textContent = tr("Готово", "Done");
    label.textContent = tr("Перетащите кнопку", "Drag a control");
    slider.disabled = true;
    document.body.append(dialog);
    dialog.showModal();
    const defaults = {
      joy: [14, 75],
      hit: [91, 79],
      jump: [91, 48],
      use: [78, 78],
      eye: [69, 46],
      sprint: [28, 50],
      guard: [56, 72],
      dodge: [41, 72],
    };
    function render() {
      board.replaceChildren();
      for (const id of ids) {
        const item = document.createElement("button");
        const [x, y] = defaults[id],
          pos = (layout[id] ??= { x, y, size: 1 });
        item.textContent =
          id === "joy" ? tr("Ход", "Move") : K(id).ariaLabel || id;
        item.className = id;
        item.dataset.key = id;
        board.append(item);
        function place() {
          const margin = Math.round(
            (id === "joy" ? 81 : id === "hit" ? 57 : 39) * pos.size,
          );
          item.style.left =
            "clamp(" + margin + "px," + pos.x + "%,100% - " + margin + "px)";
          item.style.top =
            "clamp(" + margin + "px," + pos.y + "%,100% - " + margin + "px)";
          item.style.scale = pos.size;
        }
        place();
        item.onpointerdown = (e) => {
          active?.classList.remove("selected");
          active = item;
          item.classList.add("selected");
          item.setPointerCapture(e.pointerId);
          slider.disabled = false;
          slider.value = pos.size * 100;
          const show = () =>
            (label.textContent = item.textContent + " " + slider.value + "%");
          show();
          slider.oninput = () => {
            pos.size = slider.value / 100;
            place();
            show();
          };
        };
        item.onpointermove = (e) => {
          if (!item.hasPointerCapture(e.pointerId)) return;
          const rect = board.getBoundingClientRect();
          pos.x = fn((100 * (e.clientX - rect.left)) / rect.width, 4, 96);
          pos.y = fn((100 * (e.clientY - rect.top)) / rect.height, 10, 90);
          place();
        };
      }
    }
    render();
    reset.onclick = () => {
      K("padReset").click();
      dialog.close();
    };
    cancel.onclick = () => dialog.close();
    save.onclick = () => {
      pref.layout = layout;
      savePrefs();
      refresh();
      dialog.close();
    };
    dialog.onclose = () => dialog.remove();
    dialog.onkeydown = (e) => e.stopPropagation();
  };
}
