// Calendar and weather depend on world time, including sleep and fast travel.
const fieldText = (ru, en) => (english() ? en : ru);
function climate(player) {
  const season = Math.floor((player.day - 1) / 4) % 4;
  player.season = season;
  player.ice = season === 3;
  player.rain = (player.day + Math.floor(player.hour / 4)) % 4 === 0;
  player.mist = player.hour >= 4 && player.hour < 9 && season !== 1;
  player.wind = player.rain ? 1.8 : 0.7 + 0.36 * Math.sin(player.hour * 1.4);
}
function snowFloor(x, z) {
  const ground = Ne(x, z);
  return A.ice ? Math.max(Ye, ground) : ground;
}
function seasonLabel(p) {
  return (
    english()
      ? ["Spring", "Summer", "Autumn", "Winter"]
      : ["Весна", "Лето", "Осень", "Зима"]
  )[p.season];
}
function expedition({
  p,
  s,
  v,
  game,
  inv,
  near,
  plus,
  earn,
  clock,
  sound,
  distance,
}) {
  const log = (v.expedition ??= {
    water: 100,
    flasks: 2,
    chill: 0,
    shards: 0,
    year: 0,
  });
  let scan = 0,
    notice = 0,
    tracks = [],
    nextTrack = 0;
  const tr = fieldText;
  const weather = () =>
    p.rain
      ? p.ice
        ? tr("Метель", "Blizzard")
        : tr("Гроза", "Storm")
      : p.mist
        ? tr("Туман", "Fog")
        : tr("Ясно", "Clear");
  const drink = () => {
    log.water = Math.min(100, log.water + 55);
    p.action = 1;
    sound("water");
  };
  function tick(dt, time) {
    if (!tu) {
      const old = log.water;
      log.water = Math.max(
        0,
        old -
          dt *
            (p.anim === "Run" ? 0.38 : 0.19) *
            (p.season === 1 ? 1.35 : 1) *
            (log.charm ? 2 / 3 : 1),
      );
      if (old > 20 && log.water <= 20)
        be(
          tr(
            "Жажда · откройте дневник → Сезоны",
            "Thirsty · open Journal → Seasons",
          ),
          4000,
        );
      log.chill = fn(
        log.chill + dt * (s.temp < 34 ? 1 : p.warm ? -2 : -0.25),
        0,
        40,
      );
      if (log.chill >= 40 && !log.sick) {
        log.sick = true;
        be(
          tr(
            "Простуда · приготовьте отвар у огня",
            "A cold · brew tea by the fire",
          ),
          4000,
        );
      }
      if (p.warm && log.chill === 0) log.sick = false;
      if (log.water === 0 || s.temp < 32)
        p.life = Math.max(0, p.life - dt * 1.25);
    }
    if (time >= nextTrack) {
      nextTrack = time + 0.48;
      while (tracks.length && tracks[0].until < time) tracks.shift();
      for (const m of game.mobs) {
        if (
          !m.moving ||
          m.hidden ||
          m.dead ||
          m.npc ||
          m.hop ||
          m.type === "Bat" ||
          distance(m) > 18
        )
          continue;
        if (!p.ice && !p.rain && kn(m.x, m.z) !== 4) continue;
        tracks.push({ x: m.x, z: m.z, y: m.y, a: m.a, until: time + 10 });
        if (tracks.length > 48) tracks.shift();
      }
    }
    if ((scan -= dt) > 0) return;
    scan = 1;
    if (!tu && p.ice && !log.coat && !notice) {
      notice = 1;
      be(
        tr(
          "Зима · сшейте шубу в разделе «Сезоны»",
          "Winter · make a coat in Seasons",
        ),
        3500,
      );
    }
    for (const plot of game.world.builds) {
      if (
        plot.data.cistern &&
        p.rain &&
        !p.ice &&
        plot.data.rainHour !== Math.floor(clock())
      ) {
        plot.data.rainHour = Math.floor(clock());
        plot.data.reserve = Math.min(6, plot.data.reserve + 1);
      }
      if (plot.type !== "Plot" || !plot.data.crop || plot.data.wet) continue;
      if (plot.data.irrigated || (p.rain && !p.ice)) {
        plot.data.wet = true;
        plot.data.planted -= 2;
      }
    }
    if (p.day !== log.roll) {
      log.roll = p.day;
      log.visitor = null;
      if (p.day > 1 && cn(p.day, Mn, 137) < 0.32) {
        const camp = game.fires.find((f) => !f.dead && distance(f) < 60);
        if (camp) {
          log.visitor = { x: camp.x - 2, z: camp.z };
          be(
            tr(
              "У костра остановился странник · Сезоны",
              "A wanderer has arrived by the fire · Seasons",
            ),
            4200,
          );
        }
      }
    }
  }
  function draw(mesh, time) {
    for (const m of tracks)
      mesh("Track", m.x, m.y + 0.021, m.z, m.a, 0.59, 0, 0xab967f);
    const guest = log.visitor;
    if (guest && distance(guest) < 35)
      mesh(
        "Trader",
        guest.x,
        Ne(guest.x, guest.z),
        guest.z,
        Math.atan2(p.x - guest.x, p.z - guest.z),
        1,
        0,
        0xaad8ed,
      );
    for (const b of game.world.builds)
      if (b.type === "Plot" && b.data.irrigated && distance(b) < 22)
        mesh("Crystal", b.x + 0.62, b.y + 0.18, b.z, 0.2, 0.45, 0, 0x69ceff);
  }
  function menu(row, pay) {
    const fire = near("Fire", 5),
      lake = (!p.ice && Ne(p.x, p.z) < Ye + 0.15) || near("Well", 4);
    const year = Math.floor((p.day - 1) / 16) + 1;
    row(
      seasonLabel(p) + " · " + (((p.day - 1) % 4) + 1) + "/4 · " + weather(),
      tr("Год ", "Year ") +
        year +
        " · " +
        s.temp.toFixed(1) +
        " °C · " +
        tr("Вода ", "Hydration ") +
        Math.ceil(log.water) +
        "%" +
        (log.sick ? tr(" · Простуда", " · Cold") : ""),
    );
    row(
      tr("Запас воды", "Water supply") + " · " + log.flasks + "/3",
      tr(
        "Пополните у воды, под дождём или растопите снег у огня. Летом жажда сильнее.",
        "Refill at the shore, in rain or melt snow by a winter fire. Summer increases thirst.",
      ),
      tr("Выпить", "Drink"),
      () => {
        log.flasks--;
        drink();
        return true;
      },
      log.flasks > 0 && log.water < 100,
    );
    row(
      tr("Набрать воду", "Collect water"),
      tr("Три порции во фляге", "Three servings per flask"),
      tr("Набрать", "Fill"),
      () => {
        log.flasks = 3;
        p.action = 1;
        return true;
      },
      log.flasks < 3 &&
        (lake || (p.rain && !p.ice && !p.indoors) || (p.ice && fire)),
    );
    if (p.season !== 3) {
      const goal = [
        ["berry", 6, tr("Весенний сбор", "Spring gathering")],
        ["wheat", 4, tr("Летняя жатва", "Summer harvest")],
        ["wool", 2, tr("Осенняя ярмарка", "Autumn fair")],
      ][p.season];
      const id = year * 4 + p.season;
      if (log.contract !== id)
        pay(
          goal[2] + " · " + tr("15 монет и 40 опыта", "15 coins and 40 XP"),
          tr("Сдать", "Deliver"),
          { [goal[0]]: goal[1] },
          () => {
            log.contract = id;
            s.gold += 15;
            earn(40);
          },
        );
      else
        row(
          goal[2],
          tr(
            "Выполнено · следующий заказ в новом сезоне",
            "Complete · next order next season",
          ),
        );
    }
    if (!log.coat)
      pay(
        tr("Шуба · защита от мороза", "Winter coat · frost protection"),
        tr("Сшить", "Sew"),
        { wool: 3 },
        () => {
          log.coat = true;
          earn(20);
        },
      );
    else
      row(
        tr("Шуба надета", "Coat equipped"),
        tr("Зимой сохраняет тепло", "Keeps you warm in winter"),
      );
    if (fire) {
      pay(
        tr("Ягодный отвар · снимает простуду", "Berry tea · cures a cold"),
        tr("Вскипятить", "Brew"),
        { berry: 2, wood: 1 },
        () => {
          log.sick = false;
          log.chill = 0;
          s.temp = 36.8;
          drink();
          return true;
        },
      );
      pay(
        tr(
          "Рыбная похлёбка · +55 еды и вода",
          "Fish chowder · +55 food and water",
        ),
        tr("Сварить", "Cook"),
        { fish: 1, carrot: 1 },
        () => {
          p.food = Math.min(100, p.food + 55);
          drink();
          return true;
        },
      );
      pay(
        tr("Запас на зиму · 2 порции", "Winter stores · 2 portions"),
        tr("Заготовить", "Preserve"),
        { meat: 1, wood: 1 },
        () => {
          log.rations = (log.rations || 0) + 2;
        },
      );
    } else
      row(
        tr("Походная кухня", "Camp kitchen"),
        tr(
          "У костра доступны отвар, похлёбка и заготовки.",
          "Visit a fire for tea, chowder and preserved food.",
        ),
      );
    if (log.rations)
      row(
        tr("Сушёное мясо", "Dried meat") + " × " + log.rations,
        tr("Сытость +35", "Food +35"),
        tr("Съесть", "Eat"),
        () => {
          log.rations--;
          p.food = Math.min(100, p.food + 35);
          p.action = 1;
          sound("eat");
          return true;
        },
        p.food < 100,
      );
    if (log.visitor)
      row(
        tr("Странник у огня", "Camp wanderer") +
          " · " +
          Math.round(distance(log.visitor)) +
          " m",
        tr(
          "До полуночи · 3 ягоды за 2 шерсти",
          "Until midnight · trade 3 berries for 2 wool",
        ),
        tr("Обмен", "Trade"),
        () => {
          inv.berry -= 3;
          plus("wool", 2);
          log.visitor = null;
        },
        distance(log.visitor) < 5 && inv.berry >= 3,
      );
    row(
      tr("Осколки льда", "Frost shards") + " × " + log.shards,
      tr(
        "Ищите сундуки подземелий. Осколок питает автополив грядки в разделе «Ферма».",
        "Find dungeon chests. A shard powers irrigation in the Farm tab.",
      ),
    );
    if (!log.charm)
      row(
        tr("Оберег от жажды", "Thirst charm"),
        tr(
          "1 осколок · замедляет потерю воды на треть",
          "1 shard · reduces water loss by a third",
        ),
        tr("Создать", "Craft"),
        () => {
          log.shards--;
          log.charm = true;
          earn(35);
        },
        log.shards > 0,
      );
    row(
      tr("Хранитель зимы", "Winter keeper") + " · " + log.year,
      tr(
        "В конце зимы сдайте 2 порции сушёного мяса в шубе. Награда 100 опыта и 30 монет.",
        "On winter's last day, deliver 2 rations wearing a coat for 100 XP and 30 coins.",
      ),
      tr("Сдать", "Deliver"),
      () => {
        log.rations -= 2;
        log.year = year;
        s.gold += 30;
        earn(100);
      },
      p.day % 16 === 0 && log.year < year && !!log.coat && log.rations >= 2,
    );
  }
  return { tick, draw, menu };
}
