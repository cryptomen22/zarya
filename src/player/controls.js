let eyeId = null,
  eyeStart = null,
  eyeReturn = false,
  headTurn = 0,
  mouseActive = false,
  lockFailed = false,
  lockPending = false;
const pcMode = () => document.body.classList.contains("pc");
const locked = () => document.pointerLockElement === K("hud");
function beginLook() {
  if (!eyeStart) eyeStart = { yaw: A.yaw, pitch: A.pitch };
  eyeReturn = false;
  K("eye").setAttribute("aria-pressed", "true");
}
function endLook() {
  eyeReturn = !!eyeStart;
  K("eye").setAttribute("aria-pressed", "false");
}
function resetLook() {
  if (eyeStart) {
    A.yaw = eyeStart.yaw;
    A.pitch = eyeStart.pitch;
  }
  eyeStart = null;
  eyeId = null;
  eyeReturn = false;
  mouseActive = false;
  K("eye").setAttribute("aria-pressed", "false");
}
function lookAround(dx, dy, scale) {
  if (eyeReturn && eyeStart) resetLook();
  A.yaw -= dx * scale;
  A.pitch = fn(
    A.pitch + dy * scale,
    A.fpp ? -1.52 : -1.29,
    A.fpp ? 1.39 : 1.04,
  );
  if (eyeStart) A.yaw = fn(A.yaw, eyeStart.yaw - 1.95, eyeStart.yaw + 1.95);
}
function followHead(dt) {
  if (eyeStart && eyeReturn) {
    A.yaw = gi.damp(A.yaw, eyeStart.yaw, 19, dt);
    A.pitch = gi.damp(A.pitch, eyeStart.pitch, 19, dt);
    if (
      Math.abs(A.yaw - eyeStart.yaw) + Math.abs(A.pitch - eyeStart.pitch) <
      0.005
    )
      resetLook();
  }
  let delta = A.yaw + Math.PI - A.facing;
  headTurn = gi.damp(
    headTurn,
    fn(Math.atan2(Math.sin(delta), Math.cos(delta)), -1.03, 1.03),
    13,
    dt,
  );
}
function mouseDown(ev) {
  if (ev.pointerType !== "mouse" || !pcMode() || ev.target.closest("button"))
    return false;
  if (ev.button === 2) {
    sp();
    return true;
  }
  if (ev.button !== 0) return false;
  const hud = K("hud");
  if (locked()) {
    mouseActive = yi = true;
    pa();
    return true;
  }
  if (!hud.requestPointerLock || lockFailed) {
    if (ev.shiftKey) {
      mouseActive = yi = true;
      pa();
      return true;
    }
    return false;
  }
  if (!lockPending) {
    lockPending = true;
    try {
      hud.requestPointerLock()?.catch(() => {
        lockFailed = true;
        lockPending = false;
      });
    } catch {
      lockFailed = true;
      lockPending = false;
    }
  }
  return true;
}
function setupControls() {
  const eye = K("eye"),
    hud = K("hud"),
    figure = K("figure");
  let lastX = 0,
    lastY = 0,
    drag = null;
  figure.onpointerdown = (e) => {
    figure.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX };
  };
  figure.onpointermove = (e) => {
    if (drag?.id === e.pointerId) {
      editorYaw += (e.clientX - drag.x) * 0.015;
      drag.x = e.clientX;
      dirtyFigure = true;
    }
  };
  figure.onlostpointercapture = () => (drag = null);
  eye.onpointerdown = (e) => {
    if (eyeId !== null) return;
    eye.setPointerCapture(e.pointerId);
    eyeId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    beginLook();
  };
  eye.onpointermove = (e) => {
    if (e.pointerId === eyeId) {
      lookAround(e.clientX - lastX, e.clientY - lastY, ft.sens * 0.000105);
      lastX = e.clientX;
      lastY = e.clientY;
    }
  };
  eye.onpointerup =
    eye.onpointercancel =
    eye.onlostpointercapture =
      (e) => {
        if (e.pointerId === eyeId) {
          eyeId = null;
          endLook();
        }
      };
  document.addEventListener("pointerlockerror", () => {
    lockPending = false;
    lockFailed = true;
  });
  document.addEventListener("pointerlockchange", () => {
    lockPending = false;
    if (locked() && (Ke || Zt)) document.exitPointerLock();
    else if (!locked() && !Ke && !Zt) Yt("paused");
  });
  document.addEventListener("mousemove", (e) => {
    if (locked() && !Ke && !Zt)
      lookAround(e.movementX, e.movementY, ft.sens * 0.000034);
  });
  document.addEventListener("mouseup", (e) => {
    if (mouseActive && e.button === 0) mouseActive = yi = false;
  });
  hud.addEventListener(
    "wheel",
    (e) => {
      if (!Ke && !Zt) {
        e.preventDefault();
        Ki((Qe.selected + (e.deltaY > 0 ? 1 : 8)) % 9, true);
      }
    },
    { passive: false },
  );
  window.addEventListener(
    "keydown",
    (e) => {
      if (K("detail").open) {
        e.stopImmediatePropagation();
        return;
      }
      if (editorOpen) {
        if (e.code === "Escape") dress(false);
        e.stopImmediatePropagation();
        return;
      }
      if (
        e.code === "Escape" &&
        Ke &&
        ["INPUT", "SELECT"].includes(e.target.tagName)
      ) {
        e.target.blur();
        tp();
        e.stopImmediatePropagation();
        return;
      }
      if (Ke || Zt) return;
      if (e.code === "AltLeft" || e.code === "AltRight") {
        e.preventDefault();
        beginLook();
      }
      if (e.code === "KeyI" && !e.repeat) {
        Yt("inventory");
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  window.addEventListener(
    "keyup",
    (e) => {
      if (e.code === "AltLeft" || e.code === "AltRight") {
        e.preventDefault();
        endLook();
      }
    },
    true,
  );
  window.addEventListener("blur", resetLook);
  matchMedia("(pointer:coarse)").addEventListener("change", applyExtra);
}
