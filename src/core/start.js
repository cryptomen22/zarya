initializeInterface();
sM().catch((i) => {
  (K("load").textContent =
    "Не удалось загрузить долину. Откройте игру через HTTP или HTTPS в браузере с WebGL 2. " +
    i.message),
    console.error(i);
});
!document.getElementById("modelData") &&
  "serviceWorker" in navigator &&
  window.isSecureContext &&
  navigator.serviceWorker.register("./sw.js").catch(() => {});
