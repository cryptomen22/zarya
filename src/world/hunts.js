// Trophies stay in the journal so they do not consume any backpack slots.
const huntKinds = {
  leshy: {
    title: ["Леший", "Leshy"],
    loot: ["Сердцевина леса", "Heartwood"],
    hint: [
      "Ищите среди деревьев. Оживает рядом с вами.",
      "In the forest. Wakes when approached.",
    ],
    hp: 16,
    speed: 1.9,
    damage: 10,
    mask: "Fir",
    drop: "planks",
    sounds: ["chop", "leaves", 0.65],
  },
  watcher: {
    title: ["Наблюдатель", "Watcher"],
    loot: ["Стеклянный глаз", "Glass eye"],
    hint: [
      "После заката. Смотрите прямо на него, чтобы остановить.",
      "After dusk. Keep it in view to stop it.",
    ],
    hp: 12,
    speed: 4,
    damage: 12,
    drop: "ore",
    sounds: ["owl", "bell", 0.61],
  },
  mimic: {
    title: ["Мимик", "Mimic"],
    loot: ["Зуб замка", "Lock fang"],
    hint: [
      "Среди руин и в подземельях. Сундук с клыками.",
      "In ruins and dungeons. A chest with fangs.",
    ],
    hp: 15,
    speed: 2.6,
    damage: 11,
    mask: "Chest",
    drop: "ironBar",
    sounds: ["door", "bite", 1.32],
  },
  archer: {
    title: ["Скелет-лучник", "Skeleton archer"],
    loot: ["Костяная тетива", "Bone bowstring"],
    hint: [
      "Охраняет руины. Уходите в сторону после выстрела.",
      "Guards ruins. Sidestep after the shot.",
    ],
    hp: 13,
    speed: 1.9,
    damage: 8,
    drop: "arrow",
    sounds: ["bow", "stone1", 1.16],
  },
  yeti: {
    title: ["Йети", "Yeti"],
    loot: ["Белая шкура", "Snow pelt"],
    hint: [
      "В снежных горах. Бросает валуны по дуге.",
      "Snowy mountains. Throws boulders in an arc.",
    ],
    hp: 26,
    speed: 2.25,
    damage: 14,
    drop: "wool",
    sounds: ["guardian", "rock", 0.74],
  },
  drowned: {
    title: ["Топляк", "Drowner"],
    loot: ["Жемчуг глубин", "Deep pearl"],
    hint: [
      "В открытой воде. Уклонитесь от захвата или плывите к берегу.",
      "Open water. Dodge its grasp or swim ashore.",
    ],
    hp: 13,
    speed: 2.5,
    damage: 7,
    drop: "fish",
    sounds: ["water1", "boar", 0.78],
  },
  basalt: {
    title: ["Каменный паук", "Stone spider"],
    loot: ["Базальтовый шёлк", "Basalt silk"],
    hint: [
      "Прячется у руды и в гротах. Замедляет паутиной.",
      "Hides near ore and in caves. Webs slow you.",
    ],
    hp: 11,
    speed: 3,
    damage: 6,
    mask: "Stone",
    drop: "copper",
    sounds: ["rock", "bat", 1.38],
  },
  wendigo: {
    title: ["Вендиго", "Wendigo"],
    loot: ["Чёрный рог", "Black antler"],
    hint: [
      "Ночью в лесах. Боится костра и зажжённого факела.",
      "Night forests. Fears fire and lit torches.",
    ],
    hp: 21,
    speed: 3.25,
    damage: 13,
    drop: "meat",
    sounds: ["deer", "wolf", 0.68],
  },
  titan: {
    title: ["Лесной титан", "Forest titan"],
    loot: ["Семя исполина", "Titan seed"],
    hint: [
      "Сначала победите Королеву пауков. Титан призывает живые деревья.",
      "Defeat the Spider Queen first. The titan summons living trees.",
    ],
    hp: 74,
    speed: 1.6,
    damage: 18,
    site: "maples",
    drop: "turquoiseBar",
    sounds: ["guardian", "chop", 0.52],
  },
  dragon: {
    title: ["Ледяной дракон", "Ice dragon"],
    loot: ["Ледяная чешуя", "Frost scale"],
    hint: [
      "Ледяное дыхание замораживает землю. Двигайтесь поперёк атаки.",
      "Frost breath freezes the ground. Move across its path.",
    ],
    hp: 86,
    speed: 2.35,
    damage: 14,
    site: "snow",
    drop: "starBar",
    sounds: ["wolf", "flutter", 0.56],
  },
  eclipse: {
    title: ["Пожиратель Зари", "Dawn devourer"],
    loot: ["Ядро рассвета", "Dawn core"],
    hint: [
      "Победите титана и дракона. Три фазы боя у Южного огня.",
      "Defeat the titan and dragon. Three phases at Southern Light.",
    ],
    hp: 124,
    speed: 2.65,
    damage: 17,
    site: "lighthouse",
    drop: "starBar",
    sounds: ["thunder", "guardian", 1.19],
  },
};
function createHunts({ p, game, v, earn, sound, near, distance, s: journey }) {
  const state = (v.huntBook ??= { kills: {}, spent: {} });
  const { hunts, shots, frost } = game.world;
  const tr = fieldText,
    night = () => p.hour < 6 || p.hour >= 18;
  let scan = 0,
    spawnDelay = 3,
    serial = 0,
    pull = 0;
  function voice(m) {
    const dx = m.x - p.x,
      dz = m.z - p.z,
      d = Math.max(1, distance(m));
    sound(
      "hunt:" + m.type,
      (dx * Math.cos(p.yaw) - dz * Math.sin(p.yaw)) / d,
      Math.min(1, 6 / d),
    );
  }
  function spawn(type, x, z, summon = false) {
    const spec = huntKinds[type];
    if (hunts.length >= 5 || (spec.site && state.kills[type])) return;
    const maxHP = summon ? 6 : spec.hp;
    const m = {
      id: "hunt:" + ++serial,
      hunt: true,
      mob: true,
      hostile: true,
      boss: !!spec.site,
      summon,
      type,
      x,
      z,
      y: type === "drowned" ? Ye - 0.85 : snowFloor(x, z),
      a: Math.atan2(p.x - x, p.z - z),
      homeX: x,
      homeZ: z,
      r: spec.site ? 0.8 : 0.34,
      s: summon ? 0.73 : spec.site ? 1.52 : 1,
      hp: maxHP,
      maxHP,
      drop: spec.drop,
      count: summon ? 0 : spec.site ? 4 : type === "archer" ? 6 : 2,
      phase: 1,
      cooldown: 1,
      windup: 0,
      special: 3,
      strike: 0,
      walk: 0,
      awake: summon || !spec.mask,
    };
    m.name = m.awake ? tr(...spec.title) : jn[spec.mask][0];
    hunts.push(m);
    game.nodes.push(m);
    game.mobs.push(m);
    if (m.boss) {
      voice(m);
      be(m.name, 2600);
    }
    return m;
  }
  function remove(m) {
    m.hidden = true;
    for (const list of [hunts, game.nodes, game.mobs]) {
      const index = list.indexOf(m);
      if (index >= 0) list.splice(index, 1);
    }
  }
  function kill(m) {
    if (!m.hunt || m.summon) return;
    state.kills[m.type] = (state.kills[m.type] || 0) + 1;
    if (m.type === "eclipse") {
      journey.gold += 100;
      earn(180);
    }
    spawnDelay = 18;
  }
  function habitat() {
    if (p.indoors || p.sheltered || near("Fire", 6)) return [];
    if (p.swim && !p.ice) return ["drowned"];
    if (p.boat || p.village || Math.hypot(p.x, p.z) < 20) return [];
    const site = pn(p.x, p.z),
      options = [];
    if (site && distance(site) < 24 && site.kind > 0)
      options.push("mimic", "archer");
    if (p.ice || kn(p.x, p.z) === 4 || p.y > 16) options.push("yeti");
    if (
      game.nodes.some(
        (n) =>
          !n.dead &&
          (n.mineral || n.type === "Ore" || n.type === "Vein") &&
          distance(n) < 13,
      )
    )
      options.push("basalt");
    if (
      game.nodes.some((n) => n.drop === "wood" && !n.dead && distance(n) < 14)
    ) {
      options.push("leshy");
      if (night()) options.push("wendigo");
    }
    if (night()) options.push("watcher");
    return options;
  }
  function findSpot(type, center = p, range = 10) {
    const wet = type === "drowned";
    const anchor =
      type === "basalt"
        ? game.nodes.find(
            (n) =>
              !n.dead &&
              (n.mineral || n.type === "Ore" || n.type === "Vein") &&
              distance(n) < 13,
          )
        : null;
    for (let k = 0; k < 16; k++) {
      const angle = p.yaw + Math.PI + k * 2.4;
      const r = anchor ? 1.45 : wet ? 4 : range + (k % 3);
      const x = (anchor || center).x + Math.sin(angle) * r,
        z = (anchor || center).z + Math.cos(angle) * r;
      if (Math.hypot(x - p.x, z - p.z) < 2.6) continue;
      if (
        wet
          ? Ne(x, z) < Ye - 0.7
          : Ne(x, z) > Ye &&
            ms(x, z, 0.53) &&
            !Ua(x, z) &&
            Math.abs(Ne(x, z) - center.y) < 4
      )
        return { x, z };
    }
  }
  function track(type) {
    if (hunts.some((m) => m.type === type) || hunts.length >= 2) return;
    const spot = findSpot(type);
    if (!spot) {
      be(tr("Мало места для охоты", "No clear ground for a hunt"));
      return;
    }
    spawn(type, spot.x, spot.z);
    spawnDelay = 26;
    return true;
  }
  function discover(dt) {
    spawnDelay -= dt;
    if ((scan -= dt) > 0) return;
    scan = 1;
    if (p.indoors || p.village || hunts.some((m) => m.boss)) return;
    for (const key of ["titan", "dragon", "eclipse"]) {
      if (
        state.kills[key] ||
        (key === "eclipse" && !(state.kills.titan && state.kills.dragon))
      )
        continue;
      const site = tn.find((n) => n.id === huntKinds[key].site);
      if (!site || distance(site) > 19) continue;
      if (
        key === "titan" &&
        game.mobs.some((m) => m.boss && !m.dead && distance(m) < 30)
      )
        continue;
      const spot = findSpot(key, site, 7);
      if (spot) {
        spawn(key, spot.x, spot.z);
        return;
      }
    }
    if (spawnDelay > 0 || hunts.length) return;
    const options = habitat();
    if (!options.length) return;
    const type = options[Math.floor(Math.random() * options.length)];
    if (!track(type)) spawnDelay = 4;
  }
  function damage(amount) {
    if (p.evade > 0 || p.sheltered || tu) return false;
    const block = p.guard && p.shield && p.energy >= 6;
    if (block) {
      p.energy -= 6;
      p.shieldImpact = 1;
    }
    p.life = Math.max(
      0,
      p.life -
        amount *
          (p.ward ? 0.7 : 1) *
          (p.plate ? 0.82 - 0.08 * (p.armor || 0) : 1) *
          (block ? 0.12 : 1),
    );
    sound(block ? "block" : "hurt");
    return !block;
  }
  function launch(m, offset = 0) {
    if (shots.length >= 10) return;
    const rock = m.type === "yeti",
      ice = m.type === "dragon";
    const d = Math.max(1, distance(m)),
      angle = Math.atan2(p.x - m.x, p.z - m.z) + offset;
    const span = d + (ice ? 1 : 0);
    shots.push({
      type: m.type,
      x: m.x,
      y: m.y + 1.25 * m.s,
      z: m.z,
      dx: Math.sin(angle) * span,
      dz: Math.cos(angle) * span,
      end: p.y + 0.85,
      age: 0,
      duration: Math.max(0.43, span / (rock ? 7 : ice ? 9 : 13)),
      arc: rock ? 2.6 : 0.24,
      hit: huntKinds[m.type].damage,
    });
  }
  function effects(dt) {
    for (let i = shots.length - 1; i >= 0; i--) {
      const b = shots[i];
      b.age += dt;
      const t = Math.min(1, b.age / b.duration),
        x = b.x + b.dx * t,
        z = b.z + b.dz * t,
        y = b.y + (b.end - b.y) * t + 4 * b.arc * t * (1 - t);
      b.pos ??= {};
      b.pos.x = x;
      b.pos.y = y;
      b.pos.z = z;
      const hit = distance(b.pos) < 0.69 && y >= p.y && y < p.y + 1.96;
      if (hit || t >= 1 || y < Ne(x, z) || jl(x, z, 0.06)) {
        if (hit) damage(b.hit);
        if (b.type === "dragon") {
          if (frost.length >= 5) frost.shift();
          frost.push({ x, z, y: snowFloor(x, z) + 0.06, life: 6 });
          sound("snow");
        }
        shots.splice(i, 1);
      }
    }
    p.frozen = false;
    for (let i = frost.length - 1; i >= 0; i--) {
      const b = frost[i];
      if ((b.life -= dt) <= 0) frost.splice(i, 1);
      else if (distance(b) < 2.45 && Math.abs(p.y - b.y) < 0.65) {
        p.frozen = true;
        journey.temp = Math.max(32, journey.temp - dt * 0.5);
      }
    }
    if (pull > 0) {
      pull -= dt;
      if (p.swim && !p.boat) {
        p.dive = true;
      } else pull = 0;
    }
    if (p.forcedDive && pull <= 0) {
      p.dive = false;

      p.forcedDive = false;
    }
  }
  function tick(dt) {
    effects(dt);
    discover(dt);
    for (let i = hunts.length - 1; i >= 0; i--) {
      const m = hunts[i],
        kind = m.type,
        spec = huntKinds[kind],
        d = distance(m);
      if (
        m.dead ||
        d > 32 ||
        (!night() && ["watcher", "wendigo"].includes(kind)) ||
        (kind === "drowned" && p.ice) ||
        (m.boss && Math.hypot(m.x - m.homeX, m.z - m.homeZ) > 24)
      ) {
        if (kind === "titan")
          for (const guard of hunts) if (guard.summon) guard.dead = true;
        remove(m);
        continue;
      }
      if (!m.awake) {
        if (d > 3 && m.hp === m.maxHP) continue;
        m.awake = true;
        m.name = tr(...spec.title);
        voice(m);
        m.cooldown = 0.35;
      }
      m.name = tr(...spec.title);
      const dx = p.x - m.x,
        dz = p.z - m.z;
      m.watched =
        kind === "watcher" &&
        dx * Math.sin(p.yaw) + dz * Math.cos(p.yaw) > 0.48 * d &&
        Math.abs(p.pitch || 0) < 1.1 &&
        Sr(m, p);
      if (m.watched) {
        m.moving = false;
        continue;
      }
      m.a = Math.atan2(dx, dz);
      m.bump = Math.max(0, (m.bump || 0) - dt);
      m.strike = Math.max(0, m.strike - dt * 3);
      m.moving = false;
      if (kind === "eclipse") {
        const phase = m.hp > (m.maxHP * 2) / 3 ? 1 : m.hp > m.maxHP / 3 ? 2 : 3;
        if (phase !== m.phase) {
          m.phase = phase;
          m.windup = 0;
          m.cooldown = 0.65;
          be(m.name + " · " + ["", "I", "II", "III"][phase]);
          voice(m);
        }
      }
      if (kind === "titan" && (m.special -= dt) <= 0) {
        m.special = 10;
        for (let n = hunts.filter((b) => b.summon).length; n < 2; n++) {
          const spot = findSpot("leshy", m, 2);
          if (spot) spawn("leshy", spot.x, spot.z, true);
        }
      }
      const flee = kind === "wendigo" && (p.lit || near("Fire", 6)) && d < 10;
      const ranged =
        ["archer", "yeti", "dragon"].includes(kind) || m.phase === 2;
      const range = ranged ? 14 : m.boss ? 2.65 : 1.76;
      m.cooldown -= dt;
      if (flee || p.sheltered) m.windup = 0;
      if (m.windup > 0) {
        m.windup = Math.max(0, m.windup - dt);
        if (!m.windup) {
          m.strike = 1;
          if (Sr(m, p)) {
            if (ranged) {
              launch(m);
              if (m.boss) {
                launch(m, -0.25);
                launch(m, 0.25);
              }
            } else if (
              d < range + 0.38 &&
              Math.abs(m.y - p.y) < 2.5 &&
              damage(spec.damage)
            ) {
              if (kind === "basalt") p.snared = 1.1;
              if (kind === "drowned" && p.swim && !p.dive) {
                pull = 1.6;
                p.forcedDive = true;
              }
            }
          }
          m.cooldown = ranged ? 2.45 : m.phase === 3 ? 0.67 : 1.52;
        }
        continue;
      }
      if (!flee && !p.sheltered && d <= range && m.cooldown <= 0 && Sr(m, p)) {
        m.windup = kind === "mimic" ? 0.28 : m.boss ? 0.76 : 0.5;
        voice(m);
        continue;
      }
      const sign = flee || (ranged && d < 4) ? -1 : d > range * 0.79 ? 1 : 0;
      if (!sign || p.sheltered) continue;
      const speed = spec.speed * (m.phase === 3 ? 1.85 : 1);
      if (flee) m.a += Math.PI;
      for (const angle of [0, 0.88, -0.88, 1.5, -1.5]) {
        const yaw = m.a + angle + (sign < 0 && !flee ? Math.PI : 0);
        const x = m.x + Math.sin(yaw) * speed * dt,
          z = m.z + Math.cos(yaw) * speed * dt;
        if (
          kind === "drowned"
            ? Ne(x, z) > Ye - 0.38
            : !ms(x, z, 0.22, m) ||
              Math.abs(snowFloor(x, z) - m.y) > speed * dt * 2 + 0.06
        )
          continue;
        m.x = x;
        m.z = z;
        m.y = kind === "drowned" ? Ye - 0.85 : snowFloor(x, z);
        m.moving = true;
        m.walk += dt * speed * 3;
        break;
      }
    }
  }
  function menu(row) {
    const available = habitat();
    row(
      tr("Охота", "Hunt"),
      tr(
        "Следы доступны в подходящей местности. Трофеи хранятся здесь. Обменяйте их у верстака.",
        "Track creatures in their habitat. Trophies stay here. Redeem them at a workbench.",
      ),
    );
    for (const [key, spec] of Object.entries(huntKinds)) {
      const kills = state.kills[key] || 0,
        left = kills - (state.spent[key] || 0);
      const site = spec.site && tn.find((n) => n.id === spec.site);
      const label = tr(...spec.title) + " · " + kills;
      const info =
        (site ? site.name + " · X " + site.x + " Z " + site.z + " · " : "") +
        tr(...spec.hint);
      const active = hunts.find((m) => m.type === key);
      if (active)
        row(label, info + " · " + Math.round(distance(active)) + " m");
      else if (available.includes(key) && hunts.length < 2)
        row(label, info, tr("По следу", "Track"), () => track(key));
      else row(label, info);
      if (left)
        row(
          tr(...spec.loot) + " × " + left,
          spec.site
            ? tr("Легендарный трофей", "Legendary trophy")
            : tr(
                "Верстак · 15 монет и 20 опыта",
                "Workbench · 15 coins and 20 XP",
              ),
          spec.site ? "" : tr("Обменять", "Redeem"),
          () => {
            state.spent[key] = (state.spent[key] || 0) + 1;
            journey.gold += 15;
            earn(20);
          },
          near("Bench", 4),
        );
    }
  }
  return { tick, menu, kill };
}
