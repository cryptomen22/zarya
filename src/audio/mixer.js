function m1(i) {
  let layers = {},
    nextCall = 0,
    nextPaw = 0;
  function layer(id, level, pan = 0) {
    let track = layers[id];
    if (!track && level > 0.001) {
      const source = e.createBufferSource(),
        gain = x(r),
        stereo = e.createStereoPanner?.();
      source.buffer = V(id);
      source.loop = true;
      if (stereo) source.connect(stereo).connect(gain);
      else source.connect(gain);
      source.start(0, Math.random() * source.buffer.duration);
      track = layers[id] = { gain, stereo };
    }
    if (track) {
      R(track.gain, level, 0.46);
      track.stereo?.pan.setTargetAtTime(pan, e.currentTime, 0.32);
    }
  }
  function landscape(now, hero, nodes, water, heat) {
    const outside = !hero?.indoors && !hero?.dive,
      herd = hero?.valley?.v?.herd || [];
    let trees = 0,
      closest = 9,
      firePan = 0,
      walkers = [],
      calls = [];
    if (hero)
      for (const animal of [...nodes, ...herd]) {
        if (animal.dead || animal.hidden) continue;
        const dx = animal.x - hero.x,
          dz = animal.z - hero.z,
          dist = Math.hypot(dx, dz);
        if (dist > 19 || animal === hero.mount) continue;
        const pan =
          (dx * Math.cos(hero.yaw) - dz * Math.sin(hero.yaw)) /
          Math.max(1, dist);
        if (animal.drop === "wood") trees += 1 - dist / 19;
        if (animal.type === "Fire" && dist < closest) {
          closest = dist;
          firePan = pan;
        }
        const farm = jp[animal.id],
          kind = farm ? animal.id : animal.type;
        if (farm) calls.push({ kind, dist, pan, baby: animal.baby });
        if (
          dist < 8 &&
          (farm
            ? animal.rest > 0.65
            : animal.moving &&
              [
                "Wolf",
                "Fox",
                "Deer",
                "Boar",
                "Hare",
                "Bat",
                "Spinner",
                "Cinder",
              ].includes(kind))
        )
          walkers.push({ dist, kind, pan });
      }
    layer("fire", heat * 0.54, firePan);
    layer("stream", hero?.dive ? 0.12 : water * 0.44);
    layer(
      "leaves",
      outside
        ? (hero ? Math.min(0.28, trees * 0.034) : 0.14) *
            (0.76 + 0.24 * Math.sin(now * 0.53))
        : 0,
    );
    layer(
      "rain",
      hero?.rain && hero.season !== 3 ? (outside ? 0.41 : 0.095) : 0,
    );
    if (!hero || !outside) return;
    if (calls.length && now > nextCall) {
      let a = calls[Math.floor(Math.random() * calls.length)];
      nextCall = now + 4 + Math.random() * 5;
      q(
        a.kind,
        0.54 * (1 - a.dist / 20),
        (0.92 + Math.random() * 0.14) * (a.baby ? 1.22 : 1),
        0,
        r,
        a.pan,
      );
    }
    if (walkers.length && now > nextPaw) {
      let a = walkers.sort((a, b) => a.dist - b.dist)[0],
        kind = a.kind;
      const bat = kind === "Bat",
        heavy = ["Deer", "Cow", "Boar", "Ewe"].includes(kind);
      let gain = (1 - a.dist / 8) * (heavy ? 0.23 : 0.15);
      nextPaw = now + 0.44 + Math.random() * 0.41;
      q(
        bat ? "flutter" : heavy ? "hoof0" : "grass0",
        gain,
        0.91 + Math.random() * 0.21,
        0,
        r,
        a.pan,
      );
      if (!bat) q(heavy ? "hoof1" : "grass1", gain * 0.7, 1.1, 0.16, r, a.pan);
    }
  }
  function texture(key, rate) {
    const play = (name, volume, pitch, delay = 0) =>
      q(name, volume, pitch * rate, delay, t);
    switch (key) {
      case "smelt":
        play("metal", 0.33, 0.77);
        play("sizzle", 0.55, 0.9, 0.08);
        break;
      case "roasting":
        play("sizzle", 0.56, 1.16);
        play("pop", 0.27, 0.83, 0.23);
        break;
      case "hammer":
        play("metal", 0.31, 1.2);
        play("metal", 0.24, 1.43, 0.145);
        break;
      case "toolbox":
        play("wood1", 0.29, 0.85);
        play("chop", 0.22, 1.27, 0.09);
        break;
      case "packOpen":
        play("cloth", 0.41, 1);
        play("wood0", 0.15, 1.44, 0.09);
        break;
      case "paper":
        play("cloth", 0.29, 1.35);
        break;
      case "land":
        play("thud", 0.51, 0.92);
        play("cloth", 0.2, 0.91, 0.07);
        break;
      case "jump":
      case "swing":
        play("cloth", 0.18, 1.05);
        break;
      case "build":
        play("thud", 0.46, 0.79);
        play("wood1", 0.24, 1.32, 0.135);
        break;
      case "chop":
        play("dig", 0.22, 1.34, 0.064);
        break;
      case "rock":
        play("dig", 0.34, 0.82, 0.049);
        break;
      case "door":
        play("wood1", 0.26, 0.67, 0.19);
        break;
      case "bite":
        play("water1", 0.26, 1.45);
        break;
      case "thunderRoll":
        q(
          "thunder",
          0.77,
          0.9 + Math.random() * 0.17,
          0.48 + Math.random() * 0.75,
          r,
          Math.random() - 0.5,
        );
        break;
    }
  }
  let e,
    t,
    n,
    r,
    s,
    o,
    a,
    c = [],
    h = new Map(),
    l = 0,
    u = 0,
    f = 0,
    d = 0,
    g = 0,
    y = 0,
    m = 0,
    p = "",
    S = 0,
    I = new Map(),
    x = (w, E = 0) => {
      let P = e.createGain();
      return (P.gain.value = E), P.connect(w), P;
    };
  function R(w, E, P = 0.035) {
    w.gain.setTargetAtTime(E, e.currentTime, P);
  }
  let M = !1;
  function T(w) {
    (M = w), v();
  }
  function v() {
    e &&
      (R(t, i.muted ? 0 : i.sfx * 0.009),
      R(r, i.muted ? 0 : i.ambience * 0.008 * (M ? 0.12 : 1)),
      R(n, i.muted ? 0 : i.music * 0.006 * (M ? 0.25 : 1)));
  }
  function b(w, E) {
    let P = e.createBufferSource(),
      B = e.createBiquadFilter(),
      F = e.createBiquadFilter(),
      Z = x(r);
    return (
      (P.buffer = a),
      (P.loop = !0),
      (F.type = "highpass"),
      (F.frequency.value = w),
      (B.type = "lowpass"),
      (B.frequency.value = E),
      P.connect(F).connect(B).connect(Z),
      P.start(0, Math.random()),
      Z
    );
  }
  function C() {
    let w = window.AudioContext || window.webkitAudioContext;
    if (w) {
      if (!e || e.state === "closed") {
        try {
          e = new w({ latencyHint: "interactive" });
        } catch {
          try {
            e = new w();
          } catch {
            return;
          }
        }
        try {
          navigator.audioSession && (navigator.audioSession.type = "playback");
        } catch {}
        (layers = {}),
          h.clear(),
          I.clear(),
          (c = []),
          (l = u = f = d = g = y = m = 0);
        let E = e.createDynamicsCompressor();
        (E.threshold.value = -10),
          (E.knee.value = 7),
          (E.ratio.value = 5),
          (E.attack.value = 0.004),
          (E.release.value = 0.17),
          E.connect(e.destination),
          (t = x(E)),
          (n = x(E)),
          (r = x(E)),
          v(),
          (a = e.createBuffer(1, 44100, 22050));
        let P = a.getChannelData(0);
        for (let B = 0; B < P.length; B++) P[B] = Math.random() * 2 - 1;
        (s = b(75, 455)), (o = b(380, 2650));
        for (const id of ["chop", "rock", "swing", "grass0", "hit", "get"])
          if (Qf[id]) V(id);
      }
      if (e.state !== "running") {
        e.resume().catch(() => {});
        let E = e.createBufferSource();
        (E.buffer = e.createBuffer(1, 64, e.sampleRate)),
          E.connect(e.destination),
          E.start();
      }
      return e;
    }
  }
  function V(w) {
    if (h.has(w)) return h.get(w);
    let E = atob(Qf[w]),
      P = e.createBuffer(1, E.length, 22050),
      B = P.getChannelData(0);
    for (let F = 0; F < E.length; F++) B[F] = Xb[E.charCodeAt(F)];
    return h.set(w, P), P;
  }
  function q(w, E, P = 1, B = 0, F = t, Z = 0) {
    if (
      !e ||
      i.muted ||
      !Qf[w] ||
      E < 0.004 ||
      !i[F === t ? "sfx" : F === n ? "music" : "ambience"]
    )
      return;
    let ee = e.currentTime,
      z = c.find((j) => j.free <= ee);
    if (!z) {
      if (c.length >= (F === t ? 16 : 12)) return;
      let j = e.createGain(),
        D = e.createStereoPanner?.();
      D && j.connect(D), (z = { gain: j, stereo: D, out: D || j }), c.push(z);
    }
    z.bus !== F && (z.out.disconnect(), z.out.connect(F), (z.bus = F)),
      (z.gain.gain.value = E),
      z.stereo && (z.stereo.pan.value = Math.max(-1, Math.min(1, Z)));
    let O = e.createBufferSource();
    (O.buffer = V(w)),
      (O.playbackRate.value = P),
      O.connect(z.gain),
      O.start(ee + B),
      (O.onended = () => O.disconnect()),
      (z.free = ee + B + O.buffer.duration / P + 0.012);
  }
  function L(w, pan = 0, volume = 1) {
    if (w.startsWith("hunt:")) {
      const [main, layer, rate] = huntKinds[w.slice(5)].sounds;
      q(main, 0.75 * volume, rate, 0, t, pan);
      q(layer, 0.57 * volume, rate * 1.13, 0.085, t, pan);
      return;
    }
    if (w === "timber") {
      q("chop", volume * 0.86, 0.59, 0, t, pan);
      q("grass0", volume * 0.76, 0.52, 0.07, t, pan);
      q("rock", volume * 0.57, 0.66, 0.12, t, pan);
      return;
    }
    if (!e || i.muted || (!i.sfx && w !== "thunderRoll")) return;
    let E = e.currentTime;
    if (E - (I.get(w) ?? -1) < (w === "click" ? 0.07 : 0.045)) return;
    I.set(w, E);
    let P = Pb.has(w) ? 1 : 0.925 + Math.random() * 0.15;
    texture(w, P);
    if (Zb.has(w)) {
      (S = 1 - S),
        q(w + S, w === "hoof" ? 0.85 : 0.63, P, 0, t, S ? 0.12 : -0.12),
        w === "hoof" && q("hoof" + (1 - S), 0.42, P * 1.08, 0.096);
      return;
    }
    q(
      Jb[w] || w,
      {
        click: 0.53,
        swing: 0.51,
        jump: 0.45,
        blade: 0.68,
        get: 0.46,
        craft: 0.52,
        reward: 0.64,
        trade: 0.48,
        pop: 0.33,
      }[w] ?? 0.88,
      w === "get" ? 1.5 : P,
    ),
      (w === "craft" || w === "trade") &&
        q("bell", 0.38, w === "trade" ? 1.5 : 1.26, 0.083),
      w === "reward" &&
        (q("pluck", 0.57, 1.26, 0.106),
        q("pluck", 0.54, 1.5, 0.212),
        q("bell", 0.36, 0.944, 0.322));
  }
  function U(w, E) {
    if (
      !i.music ||
      (p !== E && ((p = E), (m = 0), (d = w + 0.04)), w + 0.12 < d)
    )
      return;
    let P = Bb[p],
      B = p === "fight",
      F = p === "town",
      Z = Math.max(0, d - w),
      ee = m % P.length,
      z = 2 ** (P[ee] / 12);
    B
      ? (q("lute", 0.56, z * 0.76, Z, n),
        ee % 2 === 0 && q("drum", 0.88, ee === 4 ? 1.22 : 1, Z, n))
      : (q("lute", 0.61, z, Z, n, ee % 2 ? 0.22 : -0.22),
        ee % 4 === 0 && q("lute", 0.45, z * 0.5, Z + 0.018, n),
        (ee === 3 || ee === 11) &&
          q("pluck", 0.27, z * 0.75, Z + 0.29, n, -0.25),
        F && ee % 2 === 0 && q("drum", 0.3, 1.27, Z, n)),
      (d =
        Math.max(w, d) +
        (B
          ? 0.307
          : (F ? 0.48 : p === "night" ? 0.92 : 0.72) * (ee % 4 === 3 ? 2 : 1))),
      ee === P.length - 1 && !B && (d += 2.8 + Math.random() * 4),
      m++;
  }
  function G(w, E, P, B) {
    if (!e || e.state !== "running" || i.muted) return;
    let F = e.currentTime;
    if (
      (U(F, P?.battle ? "fight" : w ? "night" : P?.village ? "town" : "day"),
      !i.ambience)
    )
      return;
    let Z = P?.indoors;
    if (F >= g) {
      g = F + 0.36;
      let ee = 0;
      if (P && !Z && !P.ice)
        for (let [z, O] of [
          [0, 0],
          [4, 0],
          [-4, 0],
          [0, 4],
          [0, -4],
        ])
          ee = Math.max(ee, Hb((Ye + 0.48 - Mt(P.x + z, P.z + O)) * 0.92));
      landscape(F, P, B, ee, E);
      R(
        s,
        (Z ? 0.019 : 0.066 + 0.023 * Math.sin(F * 0.45)) *
          (P?.y > 12 ? 1.35 : 1) *
          (Z ? 1 : (P?.wind ?? 1)),
        0.28,
      ),
        R(o, ee * (0.047 + 0.022 * Math.sin(F * 2.2)), 0.34);
    }
    if (
      (E > 0 &&
        F >= l &&
        ((l = F + 0.112 + Math.random() * 0.31),
        q(
          "pop",
          E * (0.15 + Math.random() * 0.31),
          0.59 + Math.random() * 0.81,
          0,
          r,
        )),
      !Z && F >= u)
    ) {
      u = F + 2.2 + Math.random() * 4;
      let ee = Math.random() * 1.6 - 0.8;
      if (w && Math.random() < 0.25) q("owl", 0.16, 0.84, 0, r, ee);
      else
        for (let z = 0; z < (w ? 4 : 3); z++)
          q(
            w ? "cricket" : "bird" + z,
            w ? 0.061 : 0.092,
            0.92 + Math.random() * 0.12,
            z * (w ? 0.113 : 0.22),
            r,
            ee,
          );
    }
    if (
      (P?.village &&
        !w &&
        F >= y &&
        ((y = F + 6 + Math.random() * 6),
        q("metal", 0.115, 0.88, 0, r, -0.48),
        q("metal", 0.09, 0.94, 0.43, r, -0.48)),
      P && F >= f)
    ) {
      f = F + 2.6 + Math.random() * 2;
      let ee = 19,
        z;
      for (let O of B) {
        if (!p1[O.type] || O === P.mount || O.dead || O.hidden) continue;
        let j = Math.hypot(O.x - P.x, O.z - P.z);
        j < ee && ((z = O), (ee = j));
      }
      if (z) {
        let O =
          ((z.x - P.x) * Math.cos(P.yaw) - (z.z - P.z) * Math.sin(P.yaw)) /
          Math.max(0.5, ee);
        q(
          p1[z.type],
          (0.05 + 0.27 * (1 - ee / 19)) * (Z ? 0.48 : 1),
          0.93 + Math.random() * 0.14,
          0,
          r,
          O,
        );
      }
    }
  }
  document.addEventListener("visibilitychange", () => {
    !e ||
      e.state === "closed" ||
      (document.hidden
        ? e.suspend().catch(() => {})
        : e.resume().catch(() => {}));
  });
  function k(w) {
    let E = C();
    if (!E) return w("Web Audio недоступен");
    if (i.muted || !i.sfx) return w("Включите звуки и поднимите громкость.");
    q("Hen", 0.57, 1, 0, t, -0.77),
      q("Cow", 0.72, 1, 1.15, t, 0.77),
      setTimeout(
        () =>
          w(
            E.state === "running"
              ? english()
                ? "Hen on the left · Cow on the right"
                : "Курица слева · Корова справа"
              : "Коснитесь кнопки ещё раз для включения звука.",
          ),
        430,
      );
  }
  return (
    document.addEventListener("click", C, !0),
    window.addEventListener("pageshow", () => {
      e && C();
    }),
    { volume: v, unlock: C, sound: L, ambient: G, test: k, pauseMix: T }
  );
}
