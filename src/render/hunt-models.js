// One flat-shaded mesh per joint, shared between every instance of a species.
function sculptHunt(kind) {
  const root = new un(),
    sides = [-1, 1];
  const dark = 0x211e31,
    bone = 0xf2dfbb,
    gold = 0xffb24b,
    ice = 0x97ecff,
    red = 0xff453a;
  const material = new ri({ vertexColors: true, side: zt });
  function joint(name, x, y, z, build) {
    const geo = N0();
    function rod(c, a, b, r, end = r, n = 6) {
      const start = new H(...a),
        stop = new H(...b);
      const axis = stop.clone().sub(start).normalize();
      const u = new H(
        Math.abs(axis.y) > 0.9 ? 1 : 0,
        Math.abs(axis.y) > 0.9 ? 0 : 1,
        0,
      )
        .cross(axis)
        .normalize();
      const v = axis.clone().cross(u);
      const color = new Ae(c).toArray();
      let prev, tip;
      for (let j = 0; j <= n; j++) {
        const angle = (2 * Math.PI * j) / n;
        const radial = u
          .clone()
          .multiplyScalar(Math.cos(angle))
          .addScaledVector(v, Math.sin(angle));
        const p = start.clone().addScaledVector(radial, r).toArray(),
          q = stop.clone().addScaledVector(radial, end).toArray();
        if (j) {
          geo.face(prev, p, tip, color);
          geo.face(a, p, prev, color);
          if (end) {
            geo.face(tip, p, q, color);
            geo.face(b, tip, q, color);
          }
        }
        prev = p;
        tip = q;
      }
    }
    function gem(c, x, y, z, w, h = w, d = w) {
      const color = new Ae(c).toArray();
      let last;
      for (let k = 0; k <= 7; k++) {
        const next = [
          x + w * Math.cos((k * 2 * Math.PI) / 7),
          y,
          z + d * Math.sin((k * 2 * Math.PI) / 7),
        ];
        if (k) {
          geo.face([x, y + h, z], next, last, color);
          geo.face([x, y - h, z], last, next, color);
        }
        last = next;
      }
    }
    build(rod, gem, (c, a, b, d) => geo.face(a, b, d, new Ae(c).toArray()));
    const mesh = geo.mesh(material);
    mesh.name = name;
    mesh.position.set(x, y, z);
    root.add(mesh);
  }
  if (kind === "mimic") {
    joint("base", 0, 0, 0, (rod, gem) => {
      rod(0x8b4129, [0, 0.07, 0], [0, 0.48, 0], 0.72, 0.72, 4);
      rod(dark, [0, 0.47, 0], [0, 0.5, 0], 0.69, 0.69, 4);
      for (let j = -3; j <= 3; j++)
        rod(
          bone,
          [j * 0.12, 0.46, 0.65 - Math.abs(j) * 0.12],
          [j * 0.12, 0.72, 0.66 - Math.abs(j) * 0.12],
          0.062,
          0,
        );
      gem(red, 0, 0.51, 0.57, 0.12, 0.07, 0.34);
    });
    joint("lid", 0, 0.48, -0.55, (rod, gem) => {
      rod(0xb16431, [0, 0, 0.55], [0, 0.34, 0.55], 0.72, 0.62, 4);
      rod(gold, [0, 0.28, 0.55], [0, 0.34, 0.55], 0.65, 0.64, 4);
      for (const s of sides) {
        gem(gold, s * 0.19, 0.14, 1.05, 0.105, 0.06, 0.07);
        rod(bone, [s * 0.14, 0.02, 1.07], [s * 0.12, -0.3, 1.04], 0.085, 0);
      }
    });
  } else if (kind === "basalt") {
    joint("base", 0, 0, 0, (rod, gem) => {
      gem(0x414453, 0, 0.48, -0.21, 0.56, 0.55, 0.68);
      gem(dark, 0, 0.4, 0.4, 0.4, 0.33, 0.39);
      for (const s of sides) {
        rod(0x87c1ce, [s * 0.22, 0.63, -0.15], [s * 0.4, 1.17, -0.38], 0.14, 0);
        for (let j = 0; j < 3; j++)
          gem(
            red,
            s * (0.08 + 0.09 * j),
            0.45 + 0.05 * j,
            0.76 - 0.06 * j,
            0.063,
          );
        rod(bone, [s * 0.14, 0.35, 0.68], [s * 0.19, 0.1, 0.83], 0.08, 0);
      }
    });
    for (const s of sides)
      for (let j = 0; j < 2; j++)
        joint("leg" + s + j, s * 0.24, 0.43, 0, (rod) => {
          for (let k = j; k < 4; k += 2) {
            const z = (k - 1.5) * 0.49;
            rod(0x535b72, [0, 0, z * 0.33], [s * 0.54, 0.21, z], 0.103, 0.075);
            rod(
              dark,
              [s * 0.54, 0.21, z],
              [s * 0.81, -0.43, z * 1.2],
              0.093,
              0,
            );
          }
        });
  } else if (kind === "dragon") {
    joint("base", 0, 0, 0, (rod, gem) => {
      gem(0x3365ad, 0, 1, 0, 0.65, 0.78, 1.18);
      rod(0x437bba, [0, 0.98, 0], [0, 1.58, 0.96], 0.44, 0.24);
      rod(0x27447d, [0, 0.9, -0.55], [0, 0.51, -2.12], 0.36, 0.055);
      for (let j = 0; j < 6; j++)
        rod(
          ice,
          [0, 1.32 - j * 0.14, -j * 0.31],
          [0, 2.04 - j * 0.21, -j * 0.37],
          0.135,
          0,
        );
      for (const s of sides)
        for (const z of [-0.49, 0.51])
          rod(
            0x244471,
            [s * 0.26, 0.98, z],
            [s * 0.49, 0.21, z + 0.15],
            0.18,
            0.09,
          );
    });
    joint("head", 0, 1.59, 0.97, (rod, gem) => {
      gem(0x76c6ff, 0, 0, 0.08, 0.42, 0.38, 0.55);
      rod(0x3469ba, [0, 0, 0.12], [0, -0.12, 0.78], 0.26, 0.15);
      for (const s of sides) {
        gem(0xffffff, s * 0.21, 0.065, 0.34, 0.09);
        rod(ice, [s * 0.23, 0.12, 0], [s * 0.49, 0.58, -0.38], 0.105, 0);
      }
    });
    for (const s of sides)
      joint("wing" + s, s * 0.29, 1.21, 0, (rod, gem, face) => {
        const elbow = [s * 1.13, 0.8, 0.12];
        rod(0x6baff3, [0, 0, 0], elbow, 0.17, 0.105);
        let last = [0, 0, -0.5];
        for (let j = 0; j < 4; j++) {
          const next = [
            s * (1.07 + j * 0.5),
            -0.28 + 0.24 * j,
            -1.51 + j * 0.57,
          ];
          face(j % 2 ? 0x70cdff : 0x4b90d4, elbow, last, next);
          rod(ice, elbow, next, 0.061, 0);
          last = next;
        }
      });
  } else if (kind === "eclipse" || kind === "watcher") {
    const final = kind === "eclipse",
      glow = final ? gold : 0x68ffe7;
    joint("base", 0, 0, 0, (rod, gem) => {
      rod(dark, [0, 0.36, 0], [0, 1.52, 0], 0.17, final ? 0.64 : 0.29);
      for (let j = 0; j < 8; j++) {
        const x = Math.sin(j * 0.785) * 0.32,
          z = Math.cos(j * 0.785) * 0.31;
        rod(
          j % 2 ? 0x443161 : dark,
          [x, 1.38, z],
          [x * 1.45, 0.1 + 0.11 * (j % 3), z * 1.45],
          0.17,
          0,
        );
      }
      gem(glow, 0, 1.29, final ? 0.58 : 0.3, 0.15, 0.24, 0.08);
    });
    joint("head", 0, 1.9, 0, (rod, gem) => {
      gem(0x17162c, 0, 0, 0, 0.49, 0.61, 0.43);
      gem(glow, 0, 0, 0.38, 0.34, 0.18, 0.1);
      gem(dark, 0, 0, 0.46, 0.07, 0.16, 0.04);
    });
    joint("halo", 0, 1.86, -0.24, (rod, gem) => {
      const count = final ? 14 : 8;
      for (let j = 0; j < count; j++) {
        const a = (j * 2 * Math.PI) / count,
          x = Math.sin(a),
          y = Math.cos(a),
          r = final ? 0.91 : 0.64;
        rod(
          glow,
          [x * r, y * r, 0],
          [x * (r + 0.24), y * (r + 0.24), 0],
          0.065,
          0,
        );
        if (final) gem(0xa43a56, x * 1.34, y * 1.34, 0, 0.11, 0.17, 0.07);
      }
    });
  } else {
    const tree = kind === "leshy" || kind === "titan",
      titan = kind === "titan",
      yeti = kind === "yeti",
      stag = kind === "wendigo",
      archer = kind === "archer",
      wet = kind === "drowned";
    const coat = tree
      ? 0x754225
      : yeti
        ? 0xebefff
        : stag
          ? 0x463748
          : archer
            ? bone
            : 0x357775;
    const trim = tree ? 0x5d9943 : yeti ? 0x7096bb : wet ? 0x72e4ac : 0x6a3443;
    const width = yeti || titan ? 0.57 : archer ? 0.23 : 0.34;
    joint("base", 0, 0, 0, (rod, gem) => {
      rod(coat, [0, 0.69, 0], [0, 1.52, 0], width * 0.61, width);
      if (!archer) gem(trim, 0, 1.36, 0, width * 1.19, 0.56, width * 0.92);
      else
        for (let j = 0; j < 4; j++)
          rod(
            bone,
            [0, 1.04 + j * 0.13, 0],
            [0, 1.1 + j * 0.13, 0],
            0.27,
            0.28,
            8,
          );
      for (const s of sides) {
        if (tree) {
          gem(trim, s * width, 1.61, 0, width * 0.83, 0.48, 0.48);
          rod(coat, [s * 0.24, 1.47, 0], [s * 0.81, 2.47, -0.16], 0.14, 0);
          if (titan) gem(0x226249, s * 0.72, 2.15, -0.11, 0.57, 0.54, 0.54);
        }
        if (yeti || stag || wet)
          for (let j = 0; j < 4; j++)
            rod(
              j % 2 ? coat : trim,
              [s * (0.15 + 0.1 * j), 1.47, 0],
              [s * (0.2 + 0.15 * j), 1.03, -0.06],
              0.14,
              0,
            );
      }
    });
    joint("head", 0, 1.8, 0.12, (rod, gem) => {
      gem(stag ? bone : coat, 0, 0, 0, 0.36, 0.43, 0.34);
      rod(
        stag ? bone : yeti ? trim : dark,
        [0, 0.01, 0.11],
        [0, -0.23, 0.24],
        0.24,
        0.16,
      );
      for (const s of sides) {
        gem(
          tree ? gold : wet ? 0x80fffa : red,
          s * 0.123,
          0.015,
          0.325,
          0.083,
          0.05,
          0.048,
        );
        if (stag || tree) {
          rod(
            stag ? bone : coat,
            [s * 0.17, 0.15, 0],
            [s * 0.61, 0.75, -0.16],
            0.082,
            0.02,
          );
          for (let j = 1; j <= 3; j++)
            rod(
              stag ? bone : coat,
              [s * (0.17 + j * 0.1), 0.15 + j * 0.14, -0.04 * j],
              [s * (0.12 + j * 0.1), 0.56 + j * 0.14, 0],
              0.052,
              0,
            );
        }
        if (wet) rod(trim, [s * 0.22, 0.21, 0], [s * 0.49, -0.54, 0], 0.12, 0);
        if (yeti)
          rod(bone, [s * 0.147, -0.19, 0.31], [s * 0.21, 0.08, 0.39], 0.055, 0);
      }
    });
    for (const s of sides) {
      const w = archer ? 0.06 : width * 0.45;
      joint("arm" + s, s * width, 1.46, 0, (rod, gem) => {
        rod(coat, [0, 0, 0], [s * 0.16, -0.44, 0.02], w, w * 0.78);
        rod(
          coat,
          [s * 0.16, -0.44, 0.02],
          [s * 0.23, -0.86, 0.29],
          w * 0.88,
          w * 0.7,
        );
        gem(trim, s * 0.23, -0.88, 0.29, w * 1.22, 0.16, w * 1.3);
        if (archer && s === 1) {
          for (const j of sides) {
            rod(
              0xa75523,
              [0.23, -0.88, 0.3],
              [0.23, -0.72, 0.3 + j * 0.56],
              0.04,
              0.022,
            );
            rod(bone, [0.23, -0.72, 0.3 + j * 0.56], [0.23, -0.72, 0.3], 0.009);
          }
        }
        if (stag || wet)
          for (let j = -1; j <= 1; j++)
            rod(
              bone,
              [s * 0.23 + 0.06 * j, -0.9, 0.33],
              [s * 0.23 + 0.09 * j, -1.19, 0.48],
              0.04,
              0,
            );
      });
      joint("foot" + s, s * width * 0.51, 0.82, 0, (rod, gem) => {
        rod(coat, [0, 0, 0], [s * 0.06, -0.74, 0], w, w * 0.77);
        gem(coat, s * 0.06, -0.71, 0.09, w * 1.25, 0.13, 0.23);
      });
    }
  }
  return root;
}
function huntRenderer(scene, assets, world) {
  const templates = new Map(),
    instances = new Map();
  function model(kind) {
    if (!templates.has(kind)) templates.set(kind, sculptHunt(kind));
    return templates.get(kind).clone();
  }
  const projectiles = [],
    patches = [];
  const sphere = new hs(1, 7, 5);
  const iceMat = new Qt({
    color: 0x76eaff,
    transparent: true,
    opacity: 0.57,
    depthWrite: false,
  });
  const orbMat = new Qt({ color: 0xff6b30 }),
    rockMat = new ri({ color: 0x635961 });
  return function renderHunts(time, menu) {
    for (const [m, obj] of instances)
      if (
        m.dead ||
        m.hidden ||
        !world.hunts.includes(m) ||
        obj.awake !== m.awake
      ) {
        scene.remove(obj);
        instances.delete(m);
        m.figure = null;
      }
    for (const m of world.hunts) {
      if (m.dead || m.hidden) continue;
      let obj = instances.get(m);
      if (!obj) {
        obj = m.awake ? model(m.type) : assets[huntKinds[m.type].mask].clone();
        obj.awake = m.awake;
        instances.set(m, obj);
        scene.add(obj);
        m.figure = obj;
      }
      obj.visible = !menu;
      obj.position.set(m.x, m.y, m.z);
      obj.rotation.y = m.awake ? m.a : 0;
      obj.scale.setScalar(m.s);
      if (!m.awake) continue;
      // One material per species. Only one final boss can be active.
      if (m.type === "eclipse") {
        obj.children[0].material.emissive.set(
          [0, 0x241129, 0x54204a, 0x96220d][m.phase],
        );
      }
      if (m.watched) {
        obj.position.y += 0.22;
        continue;
      }
      const step = m.moving ? Math.sin(m.walk) : 0;
      const swing = Math.sin(m.strike * Math.PI);
      const floating = ["watcher", "eclipse", "dragon"].includes(m.type);
      obj.position.y += floating
        ? 0.22 + 0.13 * Math.sin(time * 3)
        : m.type === "mimic"
          ? 0.33 * Math.abs(step)
          : 0.055 * Math.abs(step);
      obj.rotation.x =
        (m.bump > 0 ? -0.16 : 0) + (m.windup > 0 ? -0.14 : 0.19 * swing);
      for (const part of obj.children) {
        const side = part.name.includes("-") ? -1 : 1;
        if (part.name === "head")
          part.rotation.x = 0.065 * Math.sin(time * 2.5) + 0.24 * swing;
        if (part.name.startsWith("arm"))
          part.rotation.x = -(
            side * step * 0.46 +
            (m.type === "archer" ? 1.2 : m.type === "drowned" ? 0.96 : 0) +
            (m.windup > 0 ? 1.34 : swing * 0.79)
          );
        if (part.name.startsWith("foot")) part.rotation.x = side * step * 0.54;
        if (part.name.startsWith("leg"))
          part.rotation.y =
            side * step * (part.name.endsWith("1") ? 0.32 : -0.32);
        if (part.name.startsWith("wing"))
          part.rotation.z =
            side * (0.49 * Math.sin(time * 5) + (m.windup ? 0.66 : 0));
        if (part.name === "lid")
          part.rotation.x =
            -0.34 -
            0.16 * Math.sin(time * 7) -
            (m.windup ? 0.85 : 0) +
            swing * 0.27;
        if (part.name === "halo")
          part.rotation.z =
            time * (m.type === "watcher" ? 0.27 : 0.79 * m.phase);
      }
    }
    for (const item of projectiles) item.visible = false;
    world.shots.forEach((b, i) => {
      if (!b.pos) return;
      if (!projectiles[i]) {
        projectiles[i] = new It(sphere, rockMat);
        scene.add(projectiles[i]);
      }
      const item = projectiles[i],
        arrow = b.type === "archer";
      item.visible = !menu;
      item.geometry = arrow ? assets.Arrow.geometry : sphere;
      item.material = arrow
        ? assets.Arrow.material
        : b.type === "yeti"
          ? rockMat
          : b.type === "dragon"
            ? iceMat
            : orbMat;
      item.scale.setScalar(arrow ? 1 : b.type === "yeti" ? 0.34 : 0.19);
      item.position.copy(b.pos);
      item.rotation.y = Math.atan2(b.dx, b.dz);
    });
    for (const patch of patches) patch.visible = false;
    world.frost.forEach((b, i) => {
      if (!patches[i]) {
        patches[i] = new It(sphere, iceMat);
        scene.add(patches[i]);
      }
      const obj = patches[i];
      obj.visible = !menu;
      obj.position.copy(b);
      obj.scale.set(2.45, 0.095, 2.45);
    });
  };
}
