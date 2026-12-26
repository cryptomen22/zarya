function K0(i, e, t, n, r) {
  let s = new ws(),
    o = new Dt(55, 1, 0.025, 3),
    a = new un(),
    c = e.RestHand.clone(),
    h = e.Glove.clone(),
    l = e.Palm.clone(),
    u = {},
    f = new sr(16753981, 0, 8, 1.8);
  i.add(f);
  let d = e.Sleeve.clone(),
    g = new H(),
    y = new H(0, 0, 1),
    m = e.Shield.clone();
  m.scale.setScalar(0.51), (m.rotation.y = 0.52), s.add(a, d, m);
  let p = new Ps(16775410, 12228483, 1.8),
    S = new wr(16770237, 1.97);
  S.position.set(-2, 4, 1), s.add(p, S), a.add(h, l, c);
  let I = new un(),
    x = new un();
  (I.name = "ToolGrip"), (x.name = "OpenPalm"), h.add(I), l.add(x);
  let R = 0,
    M = 0;
  for (let O of [...Object.keys(uf), ...Object.keys(Al)]) {
    let j = Al[O],
      [D, ue] = j || [uf[O], O === "sword" ? 0.67 : 0.78],
      se = e[D].clone();
    if (
      ((O.endsWith("Bar") || ["ore", "copper", "iron", "star"].includes(O)) &&
        ((se.material = se.material.clone()),
        se.material.color.set(
          Fi[
            {
              turquoiseBar: 2,
              copperBar: 3,
              ironBar: 4,
              starBar: 5,
              ore: 2,
              copper: 3,
              iron: 4,
              star: 5,
            }[O]
          ],
        )),
      se.scale.setScalar(ue),
      j)
    ) {
      (se.rotation.y = O === "wood" || O === "Log" ? 0.68 : 0.36),
        se.updateMatrixWorld(!0);
      let oe = new In().setFromObject(se, !0),
        ge = oe.getCenter(new H());
      se.position.set(-ge.x, -0.012 - oe.min.y, -ge.z),
        (O === "ore" || O === "stone") && (se.position.y -= 0.011),
        x.add(se);
    } else
      (se.rotation.y =
        {
          hoe: -1.95,
          axe: -1.95,
          pick: -1.96,
          sword: -0.14,
          torch: 0,
          bow: 0.33,
          rod: 0.12,
        }[O] ?? 0),
        I.add(se);
    df(se, O, e), (u[O] = se);
  }
  let T = e.Arrow.clone();
  (T.rotation.y = Math.PI), T.scale.setScalar(0.72), u.bow.add(T);
  let v = new It(new hs(1), new Qt({ color: 16769400 }));
  u.torch.add(v), (v.position.y = 0.58);
  let b = new It(
      void 0,
      new Qt({
        color: 16764758,
        transparent: !0,
        opacity: 0.24,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -1,
        side: zt,
      }),
    ),
    C = new It(new Ks(0.048, 0.068, 24), b.material.clone());
  C.material.opacity = 0.94;
  let V = new vi(0.83, 2.75, 0.51).translate(1.31, 1.61, -1.52),
    q = new vi(2.16, 1.26, 0.18).translate(0, 0.63, 0),
    L = new vi(1.46, 2.16, 0.14).translate(0, 1.29, 2),
    U = new H(0, 0, 1);
  i.add(b, C);
  let G = new Bs(),
    k = new It(),
    w = new H(),
    E = new H();
  function P(O, j, D = 3.55) {
    E.set(
      O.x,
      O.y + El(O) + (O.crouch && !O.swim ? 1.04 : 1.52) + (O.fpp ? M : 0),
      O.z,
    ),
      w.set(-pe(O.yaw) * Ue(O.pitch), -pe(O.pitch), -Ue(O.yaw) * Ue(O.pitch)),
      G.set(E, w),
      (G.far = D);
    let ue = null,
      se = G.intersectObjects(r.occluders, !0)[0];
    se && (G.far = se.distance);
    for (let oe of j) {
      if (
        oe === O.mount ||
        (D > 4 && oe.pet) ||
        oe.hidden ||
        oe.dead ||
        Math.abs(oe.x - O.x) > D + 3 ||
        Math.abs(oe.z - O.z) > D + 3
      )
        continue;
      if (oe.hunt) {
        if (oe.figure) {
          oe.figure.updateMatrixWorld(true);
          const hit = G.intersectObject(oe.figure, true)[0];
          if (hit && hit.distance <= G.far) {
            G.far = hit.distance;
            ue = oe;
          }
        }
        continue;
      }
      (k.geometry =
        oe.type === "FarmGate"
          ? q
          : e[oe.data?.loft ? "Loft" : oe.type].geometry),
        (k.material = e[oe.type].material),
        vl(k, oe),
        k.scale.setScalar(oe.s),
        k.updateMatrixWorld(!0);
      if (!k.geometry.boundingBox) k.geometry.computeBoundingBox();
      let ge = G.intersectObject(k, !1)[0];
      if (oe.type === "Cabin") {
        let Ie = "";
        for (let [ce, X] of [
          ["porch", "Porch"],
          ["workshop", "Workshop"],
          ["furniture", "Furniture"],
          ["door", "Gate"],
          ["loft", "Loft"],
        ]) {
          if (ce !== "door" && !oe.data[ce]) continue;
          (k.geometry = ce === "door" ? L : ce === "loft" ? V : e[X].geometry),
            (k.material = e.Cabin.material);
          let ht = G.intersectObject(k, !1)[0];
          ht && (!ge || ht.distance < ge.distance) && ((ge = ht), (Ie = ce));
        }
        if (ge) {
          let { x: ce, y: X, z: ht } = k.worldToLocal(ge.point.clone());
          (Ie === "loft" ||
            (!Ie &&
              oe.data.loft &&
              ce > 0.85 &&
              ce < 1.78 &&
              ht < -1.2 &&
              X < 3.05 &&
              ht > -1.84 &&
              X > 0.3)) &&
            (Ie = "stairs"),
            Ie === "furniture" &&
              (Ie = ce > 0 ? "chest" : X < 1.3 ? "bed" : "light"),
            (oe.part = Ie),
            (oe.mark = ge.point),
            (oe.normal = ge.face.normal.transformDirection(k.matrixWorld)),
            (oe.label =
              {
                door: oe.data.open ? "Закрыть дверь" : "Открыть дверь",
                stairs: O.up ? "Спуститься" : "Подняться",
                workshop: "Открыть верстак",
                chest: "Открыть сундук",
                bed: "Спать",
                light: "Светильник",
                porch: "Крыльцо",
              }[Ie] ||
              (Math.abs(oe.normal.y) > 0.6
                ? oe.normal.y > 0
                  ? "Пол"
                  : "Потолок"
                : "Стена"));
        }
      }
      ge && ge.distance <= G.far && ((G.far = ge.distance), (ue = oe));
    }
    if (ue) {
      for (let oe = 0.16; oe < G.far - 0.07; oe += 0.14)
        if (Mt(E.x + oe * w.x, E.z + oe * w.z) > E.y + oe * w.y) return null;
    }
    return ue;
  }
  function B(O, j, D) {
    (R += (O.travel || 0) * (O.anim === "Run" ? 3.18 : 4.36)),
      (M = gi.damp(
        M,
        pref.bobbing && O.travel
          ? pe(R * 2) * (O.anim === "Run" ? 0.043 : 0.028)
          : 0,
        24,
        D,
      )),
      (n.fov = O.zoom ? 26 : pref.view || (n.aspect < 1.7 ? 73 : 66)),
      n.position.set(
        O.x,
        O.y + El(O) + (O.crouch && !O.swim ? 1.04 : 1.52) + M,
        O.z,
      ),
      n.rotation.set(-(j ? Math.max(O.pitch, 0.31) : O.pitch), O.yaw, 0, "YXZ"),
      (t.visible = !1);
  }
  function F(O, j, D, ue) {
    let se = O.target;
    (C.visible = !!(se?.type === "Cabin" && se.mark && !D && !ue)),
      C.visible &&
        (C.position.copy(se.mark),
        C.quaternion.setFromUnitVectors(U, se.normal)),
      (b.visible = !!(
        se &&
        se.type !== "Cabin" &&
        !se.mob &&
        !se.dead &&
        !D &&
        !ue
      )),
      b.visible &&
        ((b.geometry = e[se.data?.loft ? "Loft" : se.type].geometry),
        vl(b, se),
        b.scale.setScalar(se.s * 1.003)),
      (f.intensity = !D && O.lit ? 5.2 + 0.31 * pe(j * 12) : 0),
      f.position.set(
        O.x + 0.27 * Ue(O.yaw),
        O.y + 1.53,
        O.z - 0.27 * pe(O.yaw),
      );
  }
  function Z(O, j) {
    let D = Math.sin(Vt * (O.swing || 0)) ** 3;
    (o.aspect = n.aspect), o.updateProjectionMatrix();
    let ue = fn((pe(((O.hour - 6) * Vt) / 12) + 0.1) * 4, 0, 1);
    (p.intensity = 0.66 + 1.2 * ue),
      (S.intensity = O.item === "torch" ? 2.2 : 0.39 + 1.55 * ue),
      (m.visible = O.shield);
    let se = O.blockPose || 0,
      oe = O.shieldImpact || 0;
    m.position.set(
      -Math.min(0.32 * o.aspect, 0.59) + se * 0.308 + 0.008 * pe(R),
      -0.349 + se * 0.243 + M * 0.45 + 0.005 * pe(j * 2.35) - oe * 0.019,
      -0.79 - se * 0.063 + oe * 0.063,
    ),
      m.rotation.set(
        -0.26 + 0.22 * se + 0.16 * oe,
        0.66 - 0.44 * se,
        -0.23 + 0.29 * se + 0.07 * oe,
      ),
      (l.visible = !!Al[O.item]);
    let ge = !u[O.item];
    (c.visible = ge && !(O.swing > 0.1 && O.swing < 0.86)),
      (h.visible = !l.visible && !c.visible);
    for (let Fe in u) {
      let Me = u[Fe];
      (Me.visible = Fe === O.item),
        Me.visible &&
          uf[Fe] &&
          Me.material.color.set(O.legend ? 16760650 : Fi[O.grade] || 16777215),
        Me.userData.detail && (Me.userData.detail.visible = O.grade >= 3);
    }
    v.scale.set(0.097, 0.22 + 0.044 * pe(14 * j), 0.088);
    let Ie = O.item === "sword",
      ce = Math.sin(Vt * fn((O.swing || 0) * 3.4, 0, 1)),
      X = l.visible,
      ht = Math.min(0.193 * o.aspect, 0.445);
    if (
      (a.position.set(
        ht * 0.91 + pe(R) * 0.009 + 0.044 * ce - ht * (Ie ? 0.69 : 0.52) * D,
        -0.168 + 0.005 * pe(3 * j) + M * 0.54 + 0.049 * ce + 0.011 * D,
        -0.94 + 0.075 * ce - 0.115 * D,
      ),
      a.rotation.set(
        (X ? 0.12 : -0.21) + 0.43 * ce - (X ? 0.45 : Ie ? 0.95 : 0.8) * D,
        -0.13 * ce + (Ie ? 0.76 : -0.012) * D,
        (X ? -0.11 : Ie ? 0.27 : 0.15) - 0.25 * ce + (Ie ? -0.09 : 0.19) * D,
        "YXZ",
      ),
      ge)
    ) {
      let Fe = O.anim === "Run" ? 1 : O.anim === "Walk" ? 0.66 : 0,
        Me = pe(R) * Fe;
      a.position.set(
        ht * 0.9 + 0.026 * Me - 0.25 * D,
        -0.167 + 0.008 * pe(2.4 * j) + 0.029 * Me + 0.102 * D,
        -0.88 + 0.075 * Me - 0.26 * D,
      ),
        a.rotation.set(
          0.045 + 0.085 * Me + 0.34 * D,
          0.51 + 0.04 * pe(2.4 * j) - 0.32 * D,
          -0.58 - 0.09 * Me + 0.55 * D,
          "YXZ",
        );
    }
    if (O.item === "bow") {
      let Fe = fn((O.swing || 0) * 4, 0, 1);
      (T.visible = (O.swing || 0) < 0.25 || O.swing > 0.88),
        T.position.set(-0.061, 0.089, -0.19 + 0.12 * Fe),
        (a.position.x = ht * (0.91 - 0.55 * ce)),
        (a.position.z = -0.94 - 0.095 * ce),
        a.rotation.set(-0.21 + 0.19 * ce, 0, 0.15 - 0.14 * ce);
    }
    O.item === "rod" &&
      O.float &&
      ((a.rotation.x = -0.82 + (O.reel || 0) + 0.034 * pe(j * 3)),
      (a.rotation.z = 0.29)),
      O.action &&
        ((a.rotation.x += 1.1 * pe(Vt * O.action)),
        ((a.position.y += 0.15 * pe(Vt * O.action)),
        (a.position.z -= 0.18 * pe(Vt * O.action)),
        (a.rotation.z += 0.22 * pe(2 * Vt * O.action)))),
      d.position
        .set(0.072, -0.049, 0.075)
        .applyQuaternion(a.quaternion)
        .add(a.position),
      g.set(Math.max(0.6, 0.36 * o.aspect), -0.53, -0.24).sub(d.position),
      (d.scale.z = g.length() / 0.8),
      d.quaternion.setFromUnitVectors(y, g.normalize());
  }
  function ee(O) {
    u.rod.localToWorld(O), O.project(o), (O.z = 0.93), O.unproject(n);
  }
  function z(O) {
    (O.autoClear = !1), O.clearDepth(), O.render(s, o), (O.autoClear = !0);
  }
  return { aim: P, eyes: B, prepare: F, pose: Z, tipWorld: ee, draw: z };
}
var jn = {
  ...Object.fromEntries(Object.entries(An).map(([i, e]) => [i, [e, 0.86]])),
  Keep: ["Бастион", 1.46],
  MineArch: ["Крепь", 0],
  Fence: ["Ограда", 1],
  FarmGate: ["Калитка", 1],
  Table: ["Стол", 0.78],
  Frost: ["Снежная ель", 0.36, 13, "wood", 6],
  Beacon: ["Камень ветров", 1.05],
  Chest: ["Сундук", 0.64],
  Pillar: ["Древняя колонна", 0.75, 9, "stone", 9],
  Fir: ["Ель", 0.36, 10, "wood", 5],
  Spruce: ["Сосна", 0.33, 10, "wood", 5],
  Maple: ["Клён", 0.39, 10, "wood", 5],
  Oak: ["Дуб", 0.39, 10, "wood", 5],
  Berry: ["Ягоды", 0, 1, "berry", 3],
  Stone: ["Валун", 0.95, 10, "stone", 4],
  Vein: ["Жила бирюзы", 0.94, 6, "ore", 5],
  Ore: ["Руда", 1, 5, "ore", 3],
  Fox: ["Лиса", 0, 2, "meat", 2],
  Hare: ["Заяц", 0, 1, "meat", 1],
  Deer: ["Олень", 0, 3, "meat", 3],
  Spinner: ["Бирюзовый паук", 0, 7, "ore", 2],
  Wraith: ["Дух склепа", 0, 13, "ore", 4],
  Wolf: ["Теневой волк", 0, 6, "meat", 2],
  Boar: ["Кабан", 0, 4, "meat", 4],
  Bat: ["Ночная крылатка", 0, 3, "ore", 1],
  LampPost: ["Уличный фонарь", 0.25],
  Cabin: ["Сруб", 2.88],
  Plot: ["Грядка", 1.15],
  Wagon: ["Караван", 0],
  Posts: ["Ворота \xB7 рычаг", 2.35],
  Mill: ["Мельница", 1.25],
  Well: ["Колодец", 0.79],
  Smith: ["Кузнец Мирон", 0],
  Trader: ["Купчиха Лада", 0],
  Guardian: ["Каменный страж", 0, 10, "ore", 3],
  Wisp: ["Болотный огонёк", 0, 9, "ore", 1],
  Cinder: ["Угольный жук", 0, 8, "copper", 1],
  Furnace: ["Печь", 0.84],
  Fire: ["Костёр", 0.48],
  Bench: ["Верстак", 0.95],
  Tent: ["Палатка", 1.6],
  Deck: ["Настил", 1.15],
  WindowWall: ["Стена с окном", 1.05],
  Wall: ["Стена", 1.05],
  Roof: ["Навес", 0],
  Log: ["Бревно", 0.96],
};
