function G0(i, e, t, n, r) {
  let s = 0;
  return function (a, c) {
    let h = (l, u) => i.fires.some((f) => nt(f.x - l, f.z - u) < 5);
    s = Math.max(0, s - a);
    for (let l of i.mobs) {
      if (l.hunt) continue;
      (l.moving = !1), (l.speed = 0);
      let u = e.x - l.x,
        f = e.z - l.z,
        d = nt(u, f),
        g = l.type === "Bat";
      g && !l.hidden && (l.y = Ne(l.x, l.z) + 1.26 + 0.15 * pe(e.hour * 90));
      if (!g && !l.npc && !l.hidden && !l.dead && l !== e.mount) {
        if (e.ice && l.y < Ye) {
          l.y = Ye;
          l.onIce = true;
        }
        if (!e.ice && l.onIce) {
          l.onIce = false;
          if (Ne(l.x, l.z) < Ye) {
            // Stop stranded wildlife at the closest bank after thaw.
            for (let radius = 1; radius <= 32; radius += 2) {
              let dry = false;
              for (let side = 0; side < 8; side++) {
                const x = l.x + pe((side * Vt) / 4) * radius,
                  z = l.z + Ue((side * Vt) / 4) * radius;
                if (Ne(x, z) > Ye && t(x, z, 0.24)) {
                  Object.assign(l, { x, z, y: Ne(x, z) });
                  dry = true;
                  break;
                }
              }
              if (dry) break;
            }
          }
          continue;
        }
      }
      let y = 0;
      if (l.npc) {
        if (l.scout) {
          (l.hidden = l.site.stage >= 4),
            l.site.stage === 3 &&
              d > 1.5 &&
              ((l.speed = Math.min(6, d)),
              (l.moving = !0),
              (l.x += (a * l.speed * u) / d),
              (l.z += (a * l.speed * f) / d),
              (l.y = Ne(l.x, l.z))),
            (l.a = Math.atan2(u, f));
          continue;
        }
        let m = l.site,
          p = e.hour;
        if (
          ((l.hidden = l.role !== 6 && (p < 6 || p >= 22)), l.hidden || d > 35)
        )
          continue;
        let S =
          !m.own &&
          l.role < 3 &&
          Math.hypot(l.x - m.x, l.z - m.z) > 4.65 &&
          Math.hypot(l.x - m.x, l.z - m.z) < 7.5;
        if (d < 2.35 && !S) {
          if (((l.a = Math.atan2(u, f)), d < 1.18)) {
            let U = a * 1.2;
            for (let G of [l.a + Math.PI, l.a + 1.57, l.a - 1.57]) {
              let k = l.x + pe(G) * U,
                w = l.z + Ue(G) * U;
              if (t(k, w, 0.24)) {
                (l.x = k),
                  (l.z = w),
                  (l.y = Ne(k, w)),
                  (l.moving = !0),
                  (l.speed = 1.2);
                break;
              }
            }
          }
          continue;
        }
        if (((l.rest -= a), l.rest > 0)) continue;
        let I = l.route,
          x = () => {
            (l.leg = (l.leg + 1) % I.length),
              (l.walkSeed = (l.walkSeed * 17.31 + 0.217) % 1),
              (l.rest = S ? 0 : 0.32 + l.walkSeed * 2.6);
          },
          [R, M] = I[(l.leg + 1) % I.length],
          T = m.x + R - l.x,
          v = m.z + M - l.z,
          b = nt(T, v);
        if (b < 0.11) {
          x();
          continue;
        }
        let C = Math.min(b, l.pace * a),
          V = l.x + (T / b) * C,
          q = l.z + (v / b) * C;
        if (
          i.mobs.some(
            (U) =>
              U !== l &&
              U.npc &&
              !U.hidden &&
              Math.abs(V - U.x) < 0.69 &&
              Math.abs(q - U.z) < 0.69 &&
              (V - U.x) ** 2 + (q - U.z) ** 2 <
                Math.min(0.47, (l.x - U.x) ** 2 + (l.z - U.z) ** 2),
          ) ||
          !t(V, q, 0.24)
        ) {
          x();
          continue;
        }
        (l.x = V),
          (l.z = q),
          (l.y = Ne(V, q)),
          (l.moving = !0),
          (l.speed = l.pace),
          (l.a = Math.atan2(T, v));
        continue;
      }
      if (l === e.mount) {
        (l.x = e.x),
          (l.y = e.y),
          (l.z = e.z),
          (l.a = e.facing),
          (l.speed = e.anim === "Run" ? 8 : 5),
          (l.moving = ["Walk", "Run"].includes(e.anim));
        continue;
      }
      if (((l.timer -= a), l.hostile)) {
        if (l.boss || l.keeper) {
          if (l.dead) continue;
          if (d > 26 || nt(l.x - l.homeX, l.z - l.homeZ) > 23) {
            (l.x = l.homeX),
              (l.z = l.homeZ),
              (l.y = Ne(l.x, l.z)),
              (l.windup = 0),
              (l.lunge = 0),
              (l.hp = l.maxHP);
            continue;
          }
        } else if (!c) {
          (l.hidden = !0), (l.dead = !1), (l.timer = 0);
          continue;
        }
        if (l.dead) continue;
        if (l.hidden || d > 45) {
          if (((l.hidden = !0), l.timer > 0)) continue;
          l.timer = 1;
          for (let I = 0; I < 16; I++) {
            let x =
                e.yaw + (g ? 2.4 : l.type === "Wolf" ? -0.56 : 0.64) + I * 2.4,
              R = St(11, 18),
              M = e.x - R * pe(x),
              T = e.z - R * Ue(x);
            if (!(!t(M, T, 0.43) || h(M, T))) {
              Object.assign(l, {
                x: M,
                z: T,
                y: Ne(M, T) + (g ? 1.26 : 0),
                hp: l.maxHP,
                hidden: !1,
                heading: void 0,
                windup: 0,
                lunge: 0,
              }),
                i.nodes.includes(l) || i.nodes.push(l);
              break;
            }
          }
          continue;
        }
        l.lunge = Math.max(0, (l.lunge || 0) - a);
        let m = l.type === "Wolf",
          p = e.sheltered || (!l.boss && h(e.x, e.z));
        if (
          ((l.a = Math.atan2(u, f)),
          (m || l.type === "Cinder") && !l.boss && d > 8 && i.world)
        ) {
          let I = i.mobs.find(
            (x) =>
              x.mob &&
              !x.dead &&
              !x.hidden &&
              !x.pet &&
              !x.npc &&
              !x.hostile &&
              nt(x.x - l.x, x.z - l.z) < 7,
          );
          I &&
            ((u = I.x - l.x),
            (f = I.z - l.z),
            (d = nt(u, f)),
            (l.a = Math.atan2(u, f)),
            (I.flee = 1.4),
            (I.predator = l),
            d < 1.12 &&
              Sr(l, I) &&
              (i.world.harvest(I, l), (l.lunge = 0.32), (l.timer = 1)),
            (y = 3.7));
        }
        let S =
          l.type === "Cinder"
            ? 1.46
            : l.type === "Wisp"
              ? 2.35
              : l.type === "Wraith"
                ? 3.15
                : l.type === "Spinner"
                  ? 1.42
                  : l.boss
                    ? 2.28
                    : g
                      ? 1.34
                      : m
                        ? 1.55
                        : 1.96;
        if (y > 0) l.windup = 0;
        else if (l.windup > 0) {
          if (
            ((l.windup = Math.max(0, l.windup - a)),
            !l.windup &&
              ((l.lunge = 0.32),
              !p && d < S + 0.23 && Math.abs(l.y - e.y) < 1.8 && Sr(l, e)))
          ) {
            s = 0.24;
            let I = e.guard && e.shield && e.energy >= 6,
              x =
                l.type === "Cinder"
                  ? 8
                  : l.type === "Wisp"
                    ? 9
                    : l.boss
                      ? 21
                      : l.type === "Spinner"
                        ? 6
                        : g
                          ? 4
                          : m
                            ? 7
                            : 14;
            e.evade > 0 ||
              (I && ((e.energy -= 6), (e.shieldImpact = 1)),
              (e.life = Math.max(
                0,
                e.life -
                  x *
                    (e.ward ? 0.7 : 1) *
                    (e.plate ? 0.82 - 0.08 * e.armor : 1) *
                    (I ? 0.12 : 1),
              )),
              n(I ? "block" : "hurt"));
          }
        } else
          p && d < 7
            ? ((l.a += Vt), (y = 2.1))
            : d > S
              ? (y =
                  l.type === "Cinder"
                    ? d < 4
                      ? 4.4
                      : 2.1
                    : l.type === "Wisp"
                      ? 2.85
                      : l.type === "Spinner"
                        ? 4.1
                        : g
                          ? 3.65
                          : m
                            ? 3.32
                            : 1.98)
              : !p &&
                l.timer <= 0 &&
                Math.abs(l.y - e.y) < 1.65 &&
                Sr(l, e) &&
                ((l.timer =
                  l.type === "Spinner" ? 1.26 : g ? 2.2 : m ? 1.64 : 2.55),
                (l.windup =
                  l.type === "Wisp"
                    ? 0.68
                    : l.type === "Wraith"
                      ? 0.72
                      : g
                        ? 0.2
                        : m
                          ? 0.27
                          : 0.46));
      } else if (l.pet) {
        if (l.stay) continue;
        if (d > 26) {
          for (let m = 0; m < 10; m++) {
            let p = e.x + 3 * pe(m * 2),
              S = e.z + 3 * Ue(m * 2);
            if (t(p, S, 0.25)) {
              (l.x = p), (l.z = S), (l.y = Ne(p, S));
              break;
            }
          }
          continue;
        }
        if (d < 2 + i.world.pets.indexOf(l) * 0.37) continue;
        (l.a = Math.atan2(u, f)), (y = Math.min(7, 1.1 + d * 0.92));
      } else {
        if (l.dead || d > 32) continue;
        if (l.type === "Fox" && d > 6 && !(l.flee > 0) && !l.pet) {
          const hare = i.mobs.find(
            (b) =>
              b.type === "Hare" &&
              !b.pet &&
              !b.dead &&
              !b.hidden &&
              nt(b.x - l.x, b.z - l.z) < 8,
          );
          if (hare) {
            const dx = hare.x - l.x,
              dz = hare.z - l.z;
            l.a = Math.atan2(dx, dz);
            hare.predator = l;
            hare.flee = 1.7;
            y = 3.8;
            if (dx * dx + dz * dz < 1.1 && Sr(l, hare)) {
              i.world.harvest(hare, l);
              l.lunge = 0.32;
              l.timer = 2;
              l.wander = false;
              y = 0;
            }
          }
        }
        l.lunge = Math.max(0, (l.lunge || 0) - a);
        if (!y) {
          d < (e.crouch ? 2 : 5.2) && (l.flee = 1.2),
            l.flee > 0
              ? ((l.flee -= a),
                l.predator && !l.predator.hidden && !l.predator.dead && d > 5.2
                  ? ((u = l.predator.x - l.x), (f = l.predator.z - l.z))
                  : (l.predator = null),
                (l.a =
                  Math.atan2(-u, -f) +
                  0.62 * pe(7.3 * l.flee + 5.2 * e.hour * 15 + l.x * 0.24)),
                (y = l.type === "Deer" ? 4.15 : l.type === "Fox" ? 3.68 : 3.35))
              : (l.timer <= 0 &&
                  ((l.wander = !l.wander),
                  (l.timer = St(1.4, 4.5)),
                  (l.a = St(0, 2 * Vt))),
                (y = l.wander ? 1.23 : 0));
        }
      }
      if (
        (l.type === "Wisp" &&
          !l.dead &&
          (l.hop = 0.29 + 0.17 * pe(e.hour * 57)),
        l.type === "Wraith" &&
          !l.dead &&
          (l.hop = 0.19 + 0.12 * pe(e.hour * 38)),
        l.boss &&
          l.hp < l.maxHP / 2 &&
          ((y *= 1.4),
          (l.timer -= a * 0.55),
          l.windup > a && (l.windup -= a * 0.34)),
        !!y)
      )
        for (let m of [0, 1.02, -1.02, 1.65, -1.65]) {
          let p = l.a + m,
            S = l.x + pe(p) * y * a,
            I = l.z + Ue(p) * y * a;
          if (!t(S, I, 0.24) || (l.hostile && !l.boss && h(S, I))) continue;
          let x = snowFloor(S, I);
          if (e.ice && x === Ye) l.onIce = true;
          if (!(!g && Math.abs(x - l.y) > y * a * 1.6 + 0.015)) {
            (l.moving = !0),
              (l.speed = y),
              (l.a = p),
              (l.x = S),
              (l.z = I),
              (l.y = x + (g ? 1.26 + 0.15 * pe(e.hour * 90) : 0));
            break;
          }
        }
    }
    r.classList.toggle("hurt", s > 0 || !!e.burning);
  };
}
