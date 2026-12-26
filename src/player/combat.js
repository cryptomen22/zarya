function pa() {
  if (pr || co > 0 || Pe || Ke || Zt || on) return;
  if (Kt) {
    let e = lp();
    if (!e.ok)
      return be(
        e.type === "Roof"
          ? "Нужна стена со свободным местом перед ней"
          : "Нужно свободное ровное место",
      );
    let t =
      !Kt.moving &&
      ["Fence", "Deck", "WindowWall", "Wall"].includes(e.type) &&
      Kn[e.type] > 1;
    if (Kt.moving) {
      let n = Kt.moving,
        r = _n?.id === "home" && n.x === _n.x && n.z === _n.z;
      n.type === "FarmGate" && (n.data.open = !1),
        (gn(e.type) || e.type === "Deck" || e.type === "Table") &&
          (n.data.level = e.y),
        Object.assign(n, { x: e.x, y: e.y, z: e.z, a: e.a }),
        Je.world.touch(),
        r && lu(cu(n));
    } else
      Je.add(e.type, e.x, e.z, 1, e.a, {
        open: e.type !== "FarmGate",
        level:
          gn(e.type) || e.type === "Deck" || e.type === "Table" ? e.y : void 0,
      }),
        Kn[e.type]--,
        et.earn(8, e.type === "Cabin" ? "house" : null);
    A.action = 1;
    Ki(),
      Pt("build"),
      (yi = !1),
      (en.KeyE = !1),
      (!t || Je.world.builds.length >= 96) && fr(),
      be("Построено \u2022 " + jn[e.type][0]),
      (co = 0.46);
    return;
  }
  if (Qe.item === "rod") return (yi = !1), (en.KeyE = !1), U1();
  if (Qe.wear[Qe.item] === 0 && Qe.item !== "bow" && fa()?.drop)
    return (
      (yi = !1),
      (en.KeyE = !1),
      be("Нужен ремонт \xB7 Дневник \u2192 Снаряжение")
    );
  let i = fa();
  if (
    An[i?.type] ||
    i?.type === "FarmGate" ||
    i?.townProp ||
    i?.npc ||
    i?.pet ||
    ["Plot", "Cabin"].includes(i?.type)
  )
    return (yi = !1), (en.KeyE = !1), sp();
  if (["crossbow", "bow"].includes(Qe.item) && (!i || i.drop)) {
    let e = Qe.item === "crossbow";
    if (!e && Qe.wear.bow === 0)
      return (
        (yi = !1),
        (en.KeyE = !1),
        be("Нужен ремонт \xB7 Дневник \u2192 Снаряжение")
      );
    (yi = !1), (en.KeyE = !1);
    let t = e ? "bolt" : Kn.pierce ? "pierce" : Kn.flare ? "flare" : "arrow";
    if (!Kn[t])
      return be(e ? "Нужны болты из кузницы" : "Создайте стрелы в рюкзаке");
    if (A.energy < 5) return;
    Kn[t]--,
      (A.energy -= 5),
      (Pe = {
        n: i?.mob ? i : null,
        t: 0,
        struck: !1,
        item: "bow",
        cross: e,
        ammo: t,
        anim: "Attack",
        duration: e ? 1 : 0.68 - 0.036 * (Qe.levels.bow - 1),
        obstacle: i,
      }),
      e ? Ki() : et.wear("bow");
    return;
  }
  if (i && !i.drop) {
    if (((yi = !1), (en.KeyE = !1), (co = 0.5), i.type === "Beacon"))
      return (Ii = $n.findIndex((e) => e[0] === i.site.name)), Yt("atlas");
    if (i.type === "Chest") {
      let { loot: e, amount: t } = i.site;
      if (i.site.dungeon) et.valley.v.expedition.shards++;
      A.action = 1;
      return (
        Kn[e] && ["pick", "sword"].includes(e) && ((e = "ore"), (t = 4)),
        Je.world.harvest(i, A),
        Je.burst(i),
        (Kn[e] = (Kn[e] || 0) + t),
        Ki(),
        Pt("get"),
        be(
          "Сундук \u2022 " +
            De[e] +
            " \xD7 " +
            t +
            (i.site.dungeon
              ? fieldText(" · Осколок льда", " · Frost shard")
              : ""),
        )
      );
    }
    return i.type === "Deck" || i.type === "WindowWall"
      ? et.open(2, i)
      : i.type === "Tent"
        ? uo()
          ? (A.hour >= 18 && Fl(),
            (et.s.temp = 36.8),
            (A.sleep = 1.35),
            (A.hour = 7.3),
            (A.life = Un(100, A.life + 34)),
            (A.food = Xt(0, A.food - 10)),
            an(),
            be("Доброе утро!"))
          : be("Здесь можно поспать ночью")
        : i.type === "Fire" || i.type === "Furnace"
          ? openShop(i.type, i)
          : i.type === "Bench"
            ? openShop(i.type, i)
            : i.type === "MineArch" || i.type === "Keep"
              ? be("Ищите сундук поблизости")
              : i.type === "Fence" || i.type === "Table"
                ? be("Управление \xB7 Дневник \u2192 Дом")
                : i.type === "Roof"
                  ? be("Навес защищает от холода")
                  : be(
                      gn(i.type)
                        ? "У стены можно поставить навес"
                        : "Через бревно можно перепрыгнуть",
                    );
  }
  if (i?.mineral && Qe.item === "pick" && Qe.levels.pick < i.mineral - 1)
    return (
      (co = 0.65),
      (yi = !1),
      (en.KeyE = !1),
      be("Нужна кирка \xB7 " + xr[i.mineral - 1] + " или выше")
    );
  if (i?.mineral && !i.mob && Qe.item !== "pick")
    return (co = 0.8), be("Выберите кирку для добычи руды");
  if (A.energy < 5) {
    co = 0.4;
    return;
  }
  (A.energy -= 4),
    (Pe = {
      n: i,
      t: 0,
      struck: !1,
      item: Qe.item,
      anim: i && !i.mob ? "Mine" : "Attack",
      duration:
        { knife: 0.28, mallet: 1.05, spear: 0.58 }[Qe.item] ||
        fp(Qe.item, Qe.levels[Qe.item], i),
    }),
    (A.facing = i ? Math.atan2(i.x - A.x, i.z - A.z) : A.yaw + Vt),
    Pt(Qe.item === "sword" ? "blade" : "swing");
}
function tM(i) {
  if (
    !i ||
    !i.drop ||
    i.dead ||
    i.hidden ||
    Fn(i) > i.r + (Pe.item === "bow" ? 25 : Pe.item === "spear" ? 4.9 : 3.65) ||
    !Sr(A, i)
  )
    return;
  let e = pu(Pe.item, Qe.levels[Pe.item], i),
    t = et.valley.v.magic;
  if (
    (i.mob && Zr[Pe.item] && (e = Zr[Pe.item]),
    i.drop === "wood" && Pe.item === "saw" && (e = 4),
    i.drop === "stone" &&
      Pe.item === "bomb" &&
      Kn.bomb &&
      ((e = i.hp), Kn.bomb--),
    Pe.item === "axe" && t.split && i.drop === "wood" && e++,
    Pe.item === "pick" && t.quarry && !i.mob && e++,
    Pe.item === "sword" && t.edge && i.mob && (e += 2),
    Pe.item === "bow" &&
      ((e =
        (Pe.cross ? 11 : 4 + Qe.levels.bow) +
        (t.quiver ? 2 : 0) +
        (Pe.ammo === "pierce" ? 5 : Pe.ammo === "flare" ? 3 : 0)),
      i.mob && et.town.progress("bow")),
    i.mob &&
      (e +=
        (A.elixir ? 2 : 0) +
        (Pe.item === "sword" ? (A.rune || 0) + (A.relic ? 3 : 0) : 0)),
    i.mob &&
      (e +=
        (et.s.skills.strength || 0) +
        (Pe.item === "sword" && et.s.legend ? 3 : 0)),
    Pe.item !== "bow" && et.wear(Pe.item, i.hp <= e),
    !i.mob &&
      (i.drop === "wood" || i.mineral || i.type === "Stone") &&
      (i.integrity ??= i.hp),
    (i.hp -= e),
    (i.bump = 0.19),
    Pt(
      i.mineral
        ? "metal"
        : i.drop === "stone"
          ? "rock"
          : i.drop === "wood"
            ? "chop"
            : i.type === "Berry"
              ? "grass"
              : "hit",
    ),
    Je.burst(i),
    i.hp <= 0)
  ) {
    if (i.hunt) {
      i.dead = true;
      if (!i.summon) {
        for (const hook of et.valley.hooks) hook.kill?.(i);
        et.town.victory();
        Kn[i.drop] = (Kn[i.drop] || 0) + i.count;
        et.earn(i.boss ? 70 : 18, i.boss ? "boss" : "victory");
        be(
          fieldText(...huntKinds[i.type].loot) +
            " · +" +
            i.count +
            " " +
            De[i.drop],
          2800,
        );
        Pt(i.boss ? "reward" : "get");
      }
      Ki();
      return;
    }
    Je.world.harvest(i, A);
    for (let r of et.valley.hooks) r.kill?.(i);
    i.hostile && et.town.victory();
    let n =
      i.count +
      ((["wood", "stone"].includes(i.drop) && et.s.skills.forage) || 0);
    (Kn[i.drop] = (Kn[i.drop] || 0) + n),
      i.boss
        ? ((et.s.gold += 30), (et.s.legend = !0), et.earn(55, "boss"))
        : et.earn(i.hostile ? 18 : i.mob ? 8 : 4, i.hostile ? "victory" : null),
      Ki(),
      be(
        i.boss
          ? "Победа \xB7 +30 монет \xB7 Клинок \xABЗаря\xBB"
          : "+" + n + "  " + De[i.drop],
        2e3,
      ),
      Pt("get");
  }
}
function ms(i, e, t = 0.32, actor = null) {
  if (
    (tt(i - 144) < 12 + t && tt(tt(e) - 1.34) < t + 0.09) ||
    jl(i, e, t) ||
    (!A.ice && (t !== 0.32 || A.mount) && Ne(i, e) < Ye - 0.35) ||
    E1(i, e, t)
  )
    return !1;
  for (let n of collisionCandidates(Je.world, i, e)) {
    if (n === actor) continue;
    if (n.type === "Cabin") {
      if (ku(n, i, e, t, A.up || !!A.mount)) return !1;
      continue;
    }
    if (n.hidden || n.dead || tt(i - n.x) > 3 || tt(e - n.z) > 3) continue;
    if (n.type === "Posts") {
      if (
        tt(e - n.z) < t + 0.19 &&
        tt(i - n.x) < t + 2.32 &&
        (!n.town.open || tt(i - n.x) > 1.11 - t)
      )
        return !1;
      continue;
    }
    if (n.type === "Roof") {
      let o = i - n.x,
        a = e - n.z;
      if (
        tt(tt(o * Ue(n.a) - a * pe(n.a)) - 0.87) < t + 0.09 &&
        tt(o * pe(n.a) + a * Ue(n.a) - 2.15) < t + 0.09
      )
        return !1;
      continue;
    }
    if (n.type === "Deck" || n.type === "Fire" || !n.r) continue;
    let r = i - n.x,
      s = e - n.z;
    if (!(n.type === "Log" && A.y > n.y + 0.32 && t === 0.32)) {
      if (
        ["Fence", "FarmGate"].includes(n.type) ||
        gn(n.type) ||
        n.type === "Log" ||
        n.type === "Bench" ||
        n.type === "Tent"
      ) {
        let o = tt(r * Ue(n.a) - s * pe(n.a)),
          a = tt(r * pe(n.a) + s * Ue(n.a));
        if (
          o < (n.type === "Tent" ? 1.51 * n.s : 1) + t &&
          a <
            (n.type === "Tent"
              ? 1.25 * n.s
              : ["Fence", "FarmGate"].includes(n.type)
                ? 0.1
                : gn(n.type) || n.type === "Log"
                  ? 0.22
                  : 0.47) +
              t
        )
          return !1;
      } else if (r * r + s * s < (t + n.r) ** 2) return !1;
    }
  }
  return !0;
}

// Each static collider is registered in every 8 m cell its broad phase touches.
// Moving actors stay separate so a step cannot invalidate the static grid.
const collisionGrid = new Map(),
  mobileColliders = [],
  nearbyColliders = [];
let collisionVersion = -1,
  collisionRevision = -1,
  collisionLength = -1;
function collisionCandidates(world, x, z) {
  if (
    world.localVersion !== collisionVersion ||
    world.revision !== collisionRevision ||
    collisionLength !== world.local.length
  ) {
    collisionVersion = world.localVersion;
    collisionRevision = world.revision;
    collisionLength = world.local.length;
    collisionGrid.clear();
    mobileColliders.length = 0;
    for (const b of world.local) {
      if (b.mob || b.pet || b.npc) {
        mobileColliders.push(b);
        continue;
      }
      const radius = b.type === "Cabin" ? 7 : 3;
      for (
        let i = Math.floor((b.x - radius) / 8);
        i <= Math.floor((b.x + radius) / 8);
        i++
      )
        for (
          let j = Math.floor((b.z - radius) / 8);
          j <= Math.floor((b.z + radius) / 8);
          j++
        ) {
          const key = i + "," + j;
          if (!collisionGrid.has(key)) collisionGrid.set(key, []);
          collisionGrid.get(key).push(b);
        }
    }
  }
  nearbyColliders.length = 0;
  const list = collisionGrid.get(Math.floor(x / 8) + "," + Math.floor(z / 8));
  if (list) nearbyColliders.push(...list);
  for (const b of mobileColliders)
    if (Math.abs(b.x - x) <= 3 && Math.abs(b.z - z) <= 3)
      nearbyColliders.push(b);
  return nearbyColliders;
}
