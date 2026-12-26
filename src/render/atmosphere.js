var Tb = `
uniform float level;
uniform mat4 mirrorVP;
varying vec4 reflected;
varying vec3 world;
varying float depth;
void main(){
 depth=level-position.y;
 world=vec3(position.x,level,position.z);
 reflected=mirrorVP*vec4(world,1.);
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,
  Rb = `
uniform vec3 solar,horizonTint;
uniform float day,dusk,clock,useMirror,iceCover;
uniform sampler2D reflection,grain;
varying vec4 reflected;
varying vec3 world;
varying float depth;
void main(){
 if(depth<0.)discard;
 vec3 view=world-cameraPosition;
 float dist=length(view);
 vec3 ray=view/max(.001,dist);
 vec2 uv=world.xz;
 if(iceCover>.5){
   vec3 grainIce=texture2D(grain,uv*.085).rgb;
   float seam=smoothstep(.46,.50,abs(fract(uv.x*.34+grainIce.g*.57)-.5));
   vec3 frost=mix(vec3(.29,.56,.69),vec3(.81,.93,.96),.52*grainIce.r+.28*seam+.18);
   gl_FragColor=vec4(mix(frost*(.43+.57*day),horizonTint,smoothstep(28.,112.,dist)),1.);
   return;
 }
 float time=clock*.053;
 vec2 rip=texture2D(grain,uv*vec2(.063,.18)+vec2(time*.25,-time)).rg-.5;
 rip+=.57*(texture2D(grain,uv.yx*vec2(.054,.19)+vec2(time*.8,time*.49)).gr-.5);
 float waves=rip.x+.57*rip.y;
 float angle=clamp(-ray.y,0.,1.);
 float fresnel=.13+.78*pow(1.-angle,3.);
 vec3 sky=mix(horizonTint, mix(vec3(.105,.21,.42),vec3(.26,.65,.91),day),smoothstep(.02,.54,angle));
 vec3 light=solar.y<0.?-solar:solar;
 float halfDot=max(0.,dot(normalize(ray.xz+vec2(.00001)),normalize(light.xz)));
 float glitter=pow(halfDot,42.)*(1.-smoothstep(.01,.62,abs(angle-light.y+waves*.39)));
 vec3 shine=mix(vec3(.54,.78,1.),mix(vec3(1.,1.,.86),vec3(1.,.64,.27),dusk),day);
 sky=mix(sky,shine,.48*glitter);
 vec2 st=reflected.xy/max(reflected.w,.0001)*.5+.5;
 if(useMirror>.0 && reflected.w>0. && st.x>0. && st.y>0. && st.x<1. && st.y<1.){
   vec4 m=texture2D(reflection,clamp(st+rip*vec2(.014,.048),.001,.999));
   vec3 tint=mix(vec3(.18,.27,.46),vec3(.95,.99,.93),day);
   vec3 reflectedLand=sqrt(max(vec3(0.),m.rgb))*tint;
   sky=mix(sky,reflectedLand*.84+.16*horizonTint,m.a*useMirror*.88);
 }
 float deep=smoothstep(.0,2.7,depth+waves*.26);
 vec3 shallows=mix(vec3(.86,.82,.53),vec3(.19,.79,.74),smoothstep(.0,.75,depth));
 vec3 bed=mix(shallows,vec3(.036,.34,.44),deep);
 bed*=mix(vec3(.19,.26,.39),vec3(1.),day);
 float caustic=1.-smoothstep(.0,.062,abs(waves+.16));
 bed+=vec3(.08,.17,.13)*caustic*(1.-deep)*day;
 vec3 color=mix(bed,sky,clamp(fresnel+.08*waves,.09,.79));
 float scatter=texture2D(grain,uv*vec2(.43,.68)+time*.76).a;
 color+=day*.12*vec3(1.,.91,.64)*pow(halfDot,11.);
 waves+=.5*(scatter-.5);
 color+=waves*.09+shine*glitter*(.21+smoothstep(.12,.42,waves)*.91)*(.38+.62*day);
 float crest=depth+.07*sin(2.*clock+uv.x*.88+uv.y*.73)+waves*.34;
 float foam=1.-smoothstep(.01,.085,abs(crest-.14));
 foam+=.55*(1.-smoothstep(.01,.042,abs(crest-.37)))*smoothstep(-.14,.16,waves);
 color=mix(color,mix(vec3(.34,.55,.65),vec3(.99,1.,.93),day),min(.85,foam*.61));
 color+=smoothstep(.395,.51,waves)*.16;
 gl_FragColor=vec4(mix(color,horizonTint,smoothstep(52.,132.,dist)),1.);
}`;
function E0(i, e, t) {
  let n = new Ri(448, 224, { depthBuffer: !0, stencilBuffer: !1 }),
    r = new Dt();
  r.layers.set(1);
  let s = {
      ...e,
      level: { value: Ye },
      grain: { value: t },
      reflection: { value: n.texture },
      mirrorVP: { value: new it() },
      useMirror: { value: 0 },
    },
    o = new It(
      new Wt(),
      new di({ vertexShader: Tb, fragmentShader: Rb, uniforms: s }),
    );
  (o.frustumCulled = !1), i.add(o);
  let a = new Qt({ vertexColors: !0, fog: !1, side: zt });
  a.onBeforeCompile = (d) => {
    (d.vertexShader =
      `varying float levelY;
` +
      d.vertexShader.replace(
        "#include <project_vertex>",
        `#include <project_vertex>
   vec4 q=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    q=instanceMatrix*q;
   #endif
   levelY=(modelMatrix*q).y;`,
      )),
      (d.fragmentShader =
        `varying float levelY;
` +
        d.fragmentShader.replace(
          "#include <color_fragment>",
          `#include <color_fragment>
    if(levelY<${Ye.toFixed(2)})discard;`,
        ));
  };
  let c = -100,
    h = new H(),
    l = new H(),
    u = new H();
  function f(d, g, y, m, p) {
    if (
      ((s.useMirror.value = 0),
      m === 0 ||
        !p ||
        g.position.y <= Ye ||
        ((s.useMirror.value = m === 1 ? 0.78 : 0.94),
        g.getWorldDirection(l),
        y >= c &&
          y - c < (m === 1 ? 0.14 : 0.076) &&
          h.distanceToSquared(g.position) < 0.42 &&
          l.dot(u) > 0.994 &&
          r.aspect === g.aspect))
    )
      return;
    (c = y),
      h.copy(g.position),
      u.copy(l),
      r.position.copy(h),
      (r.position.y = 2 * Ye - h.y),
      (l.y *= -1),
      r.lookAt(l.add(r.position)),
      (r.aspect = g.aspect),
      (r.fov = g.fov + 6),
      (r.near = 0.06),
      (r.far = g.far),
      r.updateProjectionMatrix(),
      r.updateMatrixWorld(),
      s.mirrorVP.value.multiplyMatrices(
        r.projectionMatrix,
        r.matrixWorldInverse,
      );
    let S = i.background,
      I = d.shadowMap.autoUpdate;
    try {
      (i.background = null),
        (i.overrideMaterial = a),
        (d.shadowMap.autoUpdate = !1),
        d.setRenderTarget(n),
        d.render(i, r);
    } finally {
      d.setRenderTarget(null),
        (d.shadowMap.autoUpdate = I),
        (i.overrideMaterial = null),
        (i.background = S);
    }
  }
  return { surface: o, reflect: f };
}
function V0() {
  let e = new Uint8Array(262144),
    t = 5121;
  for (let [r, s] of [26, 54, 12, 95].entries()) {
    let o = Float32Array.from(
        { length: s * s },
        () => ((t = Math.imul(t, 1664525) + 1013904223) >>> 0) / 4294967296,
      ),
      a = (c, h) => o[(c % s) + (h % s) * s];
    for (let c = 0; c < 256; c++)
      for (let h = 0; h < 256; h++) {
        let l = (h * s) / 256,
          u = (c * s) / 256,
          f = l | 0,
          d = u | 0,
          g = (l - f) ** 2 * (3 - 2 * (l - f)),
          y = (u - d) ** 2 * (3 - 2 * (u - d));
        e[(c * 256 + h) * 4 + r] =
          255 *
          ((1 - y) * ((1 - g) * a(f, d) + g * a(f + 1, d)) +
            y * ((1 - g) * a(f, d + 1) + g * a(f + 1, d + 1)));
      }
  }
  let n = new qs(e, 256, 256);
  return (
    (n.wrapS = n.wrapT = $i),
    (n.generateMipmaps = !0),
    (n.minFilter = pi),
    (n.magFilter = xn),
    (n.needsUpdate = !0),
    n
  );
}
function io(i, e, t) {
  let n = t === "grass",
    r = t === "tree",
    s = t === "ground";
  (i.customProgramCacheKey = () => t),
    (i.onBeforeCompile = (o) => {
      Object.assign(o.uniforms, {
        dye: { value: e.grain },
        sunVec: e.uniforms.solar,
        shine: e.uniforms.day,
        windT: e.uniforms.clock,
        iceCover: e.uniforms.iceCover,
        gust: e.uniforms.gust,
      });
      let a = `uniform float windT,shine,iceCover,gust; uniform vec3 sunVec; varying vec3 posW; varying float altitude;
`,
        c =
          t === "stone" || r
            ? `#ifdef USE_INSTANCING
varying float damageMask;
#endif
`
            : "";
      (o.vertexShader =
        (t === "stone" || r
          ? `#ifdef USE_INSTANCING
attribute float fracture;
#endif
`
          : "") +
        c +
        a +
        o.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
     altitude=position.y;
     vec4 loc=vec4(transformed,1.);
     #ifdef USE_INSTANCING
       loc=instanceMatrix*loc;
       ${t === "stone" || r ? "damageMask=fracture;" : ""}
     #endif
     posW=(modelMatrix*loc).xyz;
     ${
       n
         ? `float pulse=sin(dot(posW.xz,vec2(.52,.43))+2.7*windT)+.5*sin(windT*1.49+posW.z*.8);
     transformed.xz+=vec2(.19,.085)*max(altitude,0.)*pulse*gust;`
         : ""
     }`,
        )),
        (o.fragmentShader =
          c +
          a +
          `uniform sampler2D dye;
` +
          o.fragmentShader
            .replace(
              "#include <color_fragment>",
              `#include <color_fragment>
    vec2 coord=posW.xz+vec2(.45,.7)*posW.y;
    vec4 wash=texture2D(dye,coord*.112);
    ${
      s
        ? `
      vec4 daub=texture2D(dye,coord*.524);
      float shade=(wash.b-.5)*.19+(wash.r-.5)*.13+(daub.g-.5)*.13+(daub.a-.5)*.09;
      diffuseColor.rgb*=1.+shade;
      float meadow=smoothstep(.00,.13,diffuseColor.g-diffuseColor.b);
      diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.69,.88,1.11),vec3(1.11,1.04,.82),smoothstep(.24,.8,wash.b)),meadow);
      diffuseColor.rgb*=mix(vec3(.55,.61,.64),vec3(1.),smoothstep(-1.47,-1.16,altitude));
    `
        : r
          ? `
      #ifdef USE_INSTANCING
      float notch=1.-smoothstep(.03,.08+.28*damageMask,abs(altitude-.79+.1*wash.g));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.45,.17),notch*min(1.,damageMask*2.));
      #endif
      float bark=1.-smoothstep(1.8,2.6,altitude);
      diffuseColor.rgb*=mix(.83,1.17,wash.g);
      diffuseColor.rgb*=mix(.58,1.0,smoothstep(-.15,1.2,altitude));
      diffuseColor.rgb*=1.+bark*(texture2D(dye,coord*vec2(.81,.10)).a-.5)*.35;
    `
          : n
            ? `
      diffuseColor.rgb*=mix(.69,1.23,wash.r);
    `
            : `diffuseColor.rgb*=.77+.44*wash.a;
    #ifdef USE_INSTANCING
      if(damageMask>.0){
        vec2 vein=abs(fract(coord*vec2(1.75,1.31)+wash.ga*.34)-.5);
        float cut=min(vein.x,vein.y+.32*max(0.,.5-damageMask));
        diffuseColor.rgb*=mix(.16,1.,smoothstep(.006,.018+.047*damageMask,cut));
      }
    #endif
    `
    }
    `,
            )
            .replace(
              "#include <opaque_fragment>",
              `
      float patchLight=texture2D(dye,posW.xz*.006+vec2(windT*.0023,.12)).b;
      outgoingLight*=1.-shine*(1.-smoothstep(.17,.67,patchLight))*vec3(.32,.26,.16);
      ${
        r || n
          ? `
       vec3 toEye=normalize(cameraPosition-posW);
       float back=pow(max(.0,dot(-toEye,sunVec)),4.);
       float rim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.);
       outgoingLight+=shine*diffuseColor.rgb*vec3(1.,.8,.39)*back*(.17+.65*rim)*smoothstep(.0,${r ? "2.5" : ".23"},altitude);
      `
          : ""
      }
      ${
        s || r || n
          ? `float snow=iceCover*smoothstep(.22,.66,wash.r+.25*wash.b)*smoothstep(-1.5,-1.1,posW.y);
      outgoingLight=mix(outgoingLight,vec3(.70,.81,.9)*(.15+.84*shine),snow*${s ? ".88" : r ? ".54" : ".74"});`
          : ""
      }
      float veil=smoothstep(16.,102.,length(cameraPosition-posW));
      float forwardScatter=pow(max(dot(normalize(posW-cameraPosition),sunVec),0.),5.);
      outgoingLight+=shine*veil*vec3(.13,.16,.24);
      outgoingLight+=shine*forwardScatter*(.12+.38*veil)*vec3(1.,.62,.21);
      #include <opaque_fragment>`,
            ));
    });
}
var { cos: Tl, sin: ia, PI: Rl, sqrt: U0, min: ra, max: lf } = Math;
function W0(i, e) {
  let t = document.getElementById("sky"),
    n = t.getContext("2d"),
    r = new zs(t);
  (r.colorSpace = rn), (r.generateMipmaps = !1), (r.minFilter = xn);
  let s = 2128,
    o = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296,
    a = Array.from({ length: 1220 }, () => {
      let S = 2 * Rl * o(),
        I = 0.035 + 0.965 * o(),
        x = U0(1 - I * I);
      return { x: x * Tl(S), y: I, z: x * ia(S), size: 0.33 + 1.1 * o() ** 4 };
    }),
    c = Array.from({ length: 45 }, (S, I) => ({
      a: I * 2.4,
      h: 0.079 + o() ** 2 * 0.59,
      s: 0.056 + 0.19 * o(),
      speed: 0.002 + o() * 0.005,
      puffs: Array.from({ length: 8 }, (x, R) => [
        (R - 3.5) * 0.22,
        -0.13 * o(),
        0.21 + o() * 0.23,
        0.09 + o() * 0.15,
      ]),
    })),
    h = new Ae(),
    l = new Ae(),
    u = -1,
    f,
    d,
    g,
    y,
    m;
  function p(S, I, x, R) {
    n.beginPath(), n.arc(S, I, x, 0, 2 * Rl), (n.fillStyle = R), n.fill();
  }
  return function (I, x, R, M, T, v, b, C, V, q) {
    if (
      ((i.background = n ? (e || q ? r : null) : T),
      (t.style.backgroundColor = T.getStyle()),
      !n)
    )
      return;
    let L = ra([320, 440, 650][C], Math.floor(1460 / R.aspect)),
      U = Math.round(L * R.aspect),
      G = R.matrixWorld.elements;
    if (t.width !== U || t.height !== L)
      r.dispose(), (t.width = U), (t.height = L);
    else if (
      I - u < (C === 0 ? 0.18 : 0.085) &&
      Math.abs(f - G[9]) < 0.001 &&
      Math.abs(g - G[8]) < 0.001 &&
      Math.abs(d - G[10]) < 0.001 &&
      Math.abs(x - y) < 0.01 &&
      Math.abs(m - R.fov) < 0.08
    )
      return;
    (u = I), (f = G[9]), (d = G[10]), (g = G[8]), (y = x), (m = R.fov);
    let k = L * 0.5 * R.projectionMatrix.elements[5],
      w,
      E,
      P;
    function B(O, j, D) {
      return (
        (P = -(O * G[8] + j * G[9] + D * G[10])),
        P < 0.12
          ? !1
          : ((w = U * 0.5 + (k * (O * G[0] + j * G[1] + D * G[2])) / P),
            (E = L * 0.5 - (k * (O * G[4] + j * G[5] + D * G[6])) / P),
            w > -U * 0.6 && w < U * 1.6 && E > -L * 0.75 && E < L * 1.75)
      );
    }
    let F = n.createLinearGradient(0, 0, 0, L),
      Z = new Ae(16749402),
      ee = new Ae(1530551);
    for (let O = 0; O <= 14; O++) {
      let j = ((0.5 - O / 14) * L) / k,
        D = lf(0, (j * G[5] - G[9]) / U0(1 + j * j)),
        ue = h.set(2176118).lerp(l.set(4437487).lerp(Z, b), v);
      ue.lerp(l.set(1053762).lerp(ee, v), ra(1, D ** 1.4 * 1.1)),
        ue.lerp(T, 1 - ra(1, D * 3.35) ** 0.76),
        !Zt && A.rain && ue.lerp(T, 0.72),
        F.addColorStop(O / 14, ue.getStyle());
    }
    (n.fillStyle = F), n.fillRect(0, 0, U, L);
    let z = v * b;
    if (v > 0.1 && B(M.x, M.y, M.z)) {
      let O = k * (0.66 + z * 0.5),
        j = n.createRadialGradient(w, E, 0, w, E, O);
      j.addColorStop(0, "#fff9cddb"),
        j.addColorStop(0.35, "#ffb66864"),
        j.addColorStop(1, "#ffb76d00"),
        (n.globalAlpha = !Zt && A.rain ? 0.08 : 0.24 + z * 0.65),
        (n.fillStyle = j),
        n.fillRect(0, 0, U, L),
        (n.globalAlpha = 1);
    }
    if (v < 0.95)
      for (let O of a) {
        if (!B(O.x, O.y, O.z) || w < 0 || E < 0 || w > U || E > L) continue;
        n.globalAlpha = (1 - v) * (0.73 + 0.25 * ia(1.5 * I + O.x * 143));
        let j = lf(0.57, (O.size * L) / 465);
        O.size > 1.26 &&
          ((n.fillStyle = "#86bdff97"),
          n.fillRect(w - j * 3, E - 0.35, j * 6, 0.7),
          n.fillRect(w - 0.35, E - j * 3, 0.7, j * 6),
          p(w, E, j * 2.75, "#7199fb31")),
          p(w, E, j, O.z > 0.22 ? "#fff1cb" : "#dfedff");
      }
    if (V > 0.75 && v < 0.82) {
      let O = ra(1, (V - 0.75) * 4) * (0.82 - v);
      for (let j = 0; j < 2; j++) {
        n.beginPath();
        for (let ue = 0; ue <= 72; ue++) {
          let se = ue * 0.087 + g * 2,
            oe =
              L *
              (0.21 +
                0.16 * j +
                0.084 * ia(1.55 * se + I * 0.29) +
                0.081 * Tl(0.9 * se - j + I * 0.105));
          n.lineTo((ue * U) / 72, oe);
        }
        n.lineTo(U, 0), n.lineTo(0, 0), n.closePath();
        let D = n.createLinearGradient(0, 0, 0, L * (0.34 + 0.16 * j));
        D.addColorStop(0, "#46e9ea00"),
          D.addColorStop(0.77, j ? "#59ffd884" : "#a799ff95"),
          D.addColorStop(1, "#41ded400"),
          (n.globalAlpha = O),
          (n.fillStyle = D),
          n.fill();
      }
    }
    for (let index = 0; index < [20, 32, 45][C]; index++) {
      const O = c[index];
      let j = O.a + I * O.speed,
        D = Tl(O.h);
      if (!B(D * ia(j), ia(O.h), -D * Tl(j))) continue;
      let ue = (k * O.s) / ra(1, lf(0.52, P));
      n.save(),
        n.translate(w, E),
        n.scale(ue, ue * (0.59 + 0.33 * ia(O.a * 29))),
        n.beginPath();
      for (let [oe, ge, Ie, ce] of O.puffs) {
        let X = ge - 0.16 * Tl(2 * oe);
        n.moveTo(oe + Ie, X),
          n.ellipse(oe, X, Ie, ce * 1.29, 0, 0, 2 * Rl),
          n.moveTo(oe + Ie * 0.75, X - 0.11),
          n.ellipse(oe, X - 0.11, Ie * 0.75, ce * 1.1, 0, 0, 2 * Rl);
      }
      n.ellipse(0, -0.005, 1.08, 0.125, 0, 0, 2 * Rl);
      let se = n.createLinearGradient(0, -0.62, 0, 0.14);
      se.addColorStop(0, v < 0.38 ? "#a5bdfe" : "#fff4de"),
        se.addColorStop(
          0.44,
          v < 0.38 ? "#697ccf" : b > 0.52 ? "#ffca8c" : "#fff9ec",
        ),
        se.addColorStop(
          0.83,
          v < 0.38 ? "#4867ae" : b > 0.52 ? "#d98985" : "#aad1f5",
        ),
        se.addColorStop(
          1,
          v < 0.38 ? "#3e559d" : b > 0.52 ? "#ffd59f" : "#e4f7fe",
        ),
        (n.globalAlpha = 0.1 + v * 0.6),
        (n.fillStyle = se),
        n.fill(),
        n.restore();
    }
    for (let O of [1, -1]) {
      let j = M.y * O,
        D = O < 0;
      if (j < -0.06 || !B(M.x * O, j, M.z * O)) continue;
      let ue = (k * (D ? 0.052 : 0.061)) / P;
      n.globalAlpha = ra(1, (j + 0.06) * 12) * (!Zt && A.rain ? 0.22 : 1);
      let se = n.createRadialGradient(w, E, ue * 0.55, w, E, 8 * ue);
      if (
        (se.addColorStop(0, D ? "#d0edffed" : "#fffbbbea"),
        se.addColorStop(0.23, D ? "#93b4ff6e" : "#ffde776c"),
        se.addColorStop(1, D ? "#658dff00" : "#ffa43a00"),
        p(w, E, ue * 8, se),
        p(w, E, ue, D ? "#ecf7ff" : "#fffde5"),
        D)
      )
        for (let [oe, ge, Ie] of [
          [-0.34, -0.34, 0.23],
          [0.28, 0.39, 0.28],
          [0.44, -0.31, 0.11],
          [-0.46, 0.17, 0.12],
        ])
          p(w + oe * ue, E + ge * ue, Ie * ue, "#cbddf5");
    }
    (n.globalAlpha = 1), (r.needsUpdate = !0);
  };
}
var { sin: pe, cos: Ue, hypot: nt, abs: tt, max: Xt, min: Un, PI: Vt } = Math,
  fn = gi.clamp,
  sa = H,
  dn = Ae,
  hr = Vt * 2,
  cf = 9418;
function F0(i) {
  cf = i;
}
var Xh = () => (cf = (Math.imul(1664525, cf) + 1013904223) >>> 0) / 4294967296,
  St = (i, e) => i + Xh() * (e - i);
function N0() {
  let i = [],
    e = [];
  function t(r, s, o, a, c = a, h = a) {
    i.push(...r, ...s, ...o), e.push(...a, ...c, ...h);
  }
  function n(r = new ri({ vertexColors: !0, side: zt })) {
    let s = new Wt();
    s.setAttribute("position", new At(i, 3)),
      s.setAttribute("color", new At(e, 3)),
      s.computeVertexNormals();
    let o = new It(s, r);
    return (o.receiveShadow = !0), o;
  }
  return { face: t, mesh: n };
}
function hf(i, e) {
  let t = ((i - 6) * Vt) / 12;
  return e
    .set(
      0.42 * Ue(t) - 0.35 * pe(t),
      0.76 * pe(t),
      -0.91 * Ue(t) - 0.58 * pe(t),
    )
    .normalize();
}
function k0(i, e) {
  let t = {
      horizonTint: { value: new dn() },
      solar: { value: new sa() },
      day: { value: 1 },
      dusk: { value: 0 },
      clock: { value: 0 },
      iceCover: { value: 0 },
      gust: { value: 1 },
    },
    n = W0(i, e),
    r = V0(),
    s = E0(i, t, r);
  for (let d = 0; d < 43681; d++) Xh();
  let o = N0();
  for (let d = 0; d < 2; d++) {
    let g = d ? 31 : 23;
    for (let y = 0; y < g; y++) {
      let m = (y * hr) / g + St(-0.06, 0.06),
        p = d ? St(86, 101) : St(116, 134),
        S = pe(m) * p,
        I = -Ue(m) * p,
        x = d ? St(12, 24) : St(28, 53);
      !d && y === 1 && (x = 21);
      let R = St(22, 41),
        M,
        T,
        v = St(-16, 15),
        b = St(-10, 10),
        C = d ? [3563635, 5534845, 2646115] : [5991308, 7438490, 8619416],
        V = Array.from({ length: 15 }, () => St(0.66, 1.3));
      for (let q = 0; q <= 6; q++) {
        let L = [],
          U = [];
        for (let G = 0; G < 15; G++) {
          let k = (hr * G) / 15,
            w = q === 6 ? 1 : q / 6 + St(-0.079, 0.079),
            E = (1 - w) * R * V[G];
          L.push([
            S + v * w + pe(k) * E,
            w * (x + 4) - 4,
            I + b * w + Ue(k) * E,
          ]),
            U.push(!d && x > 32 && w > 0.57 + St(-0.052, 0.083));
        }
        if (q)
          for (let G = 0; G < 15; G++) {
            let k = (G + 1) % 15,
              w = (E) =>
                new dn(E ? 16773593 : C[(y + G) % 3]).multiplyScalar(
                  St(0.86, 1.12),
                );
            o.face(M[G], M[k], L[G], w(T[k])),
              q !== 6 && o.face(L[G], M[k], L[k], w(U[G]));
          }
        (M = L), (T = U);
      }
    }
  }
  for (let d = 0; d < 3; d++) {
    let g;
    for (let y = 0; y <= 224; y++) {
      let m = (hr * y) / 224,
        p = [],
        S =
          (13 +
            d * 6 +
            6 * pe(7 * m + d) +
            5 * Ue(11 * m + d * 3) +
            2.6 * pe(37 * m)) *
          (1 - 0.34 * Xt(0, Ue(m)));
      for (let I = 0; I < 7; I++) {
        let x = 73 + d * 22 + I * 6 + 4 * pe(15 * m + 0.45 * I);
        p.push([
          x * pe(m),
          -3 + (S + 3) * (1 - tt(I - 3) / 3) ** 0.84,
          x * Ue(m),
        ]);
      }
      if (g)
        for (let I = 0; I < 6; I++) {
          let x = new dn([3433572, 4941955, 7041686][d]).multiplyScalar(
            0.82 + I * 0.075,
          );
          o.face(g[I], p[I], p[I + 1], x), o.face(g[I], p[I + 1], g[I + 1], x);
        }
      g = p;
    }
  }
  let a = o.mesh();
  a.scale.set(1.27, 1.12, 1.27),
    (a.material.onBeforeCompile = (d) => {
      (d.uniforms.lightDir = t.solar),
        (d.uniforms.lum = t.day),
        (d.vertexShader =
          `varying vec3 ridgePos;
` +
          d.vertexShader.replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
     ridgePos=(modelMatrix*vec4(transformed,1.)).xyz;`,
          )),
        (d.fragmentShader =
          `uniform vec3 lightDir; uniform float lum; varying vec3 ridgePos;
` +
          d.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
     vec3 delta=ridgePos-cameraPosition;
     float mist=1.-smoothstep(1.,41.,delta.y);
     float scatter=pow(max(dot(lightDir,normalize(delta)),0.),5.);
     outgoingLight+=mist*mix(vec3(.015,.026,.077),vec3(.12,.17,.26),lum);
     outgoingLight+=scatter*lum*vec3(.62,.33,.19);
     #include <opaque_fragment>`,
          ));
    }),
    a.layers.enable(1),
    (a.receiveShadow = !1),
    i.add(a);
  let c = N0(),
    h;
  for (let d = 0; d <= 8; d++) {
    let g = [];
    for (let y = 0; y <= 12; y++) {
      let m = (y * Vt) / 12,
        p = St(0.95, 1.12),
        S = -0.85 - d * 1.5 + St(-0.43, 0.43);
      g.push([18 + Ue(m) * p * 2.9, pe(m) * 4 * p - 0.32, S]);
    }
    for (let y = 12; y >= 0; y--) {
      let m = (y * Vt) / 12,
        p = St(0.88, 1.14);
      g.push([
        18 + Ue(m) * p * 5.6,
        pe(m) * 6.2 * p - 0.72,
        -0.85 - d * 1.5 + St(-0.62, 0.62),
      ]);
    }
    if (d === 0 || d === 8)
      for (let y = 0; y < 12; y++) {
        let m = new dn(7566981).multiplyScalar(St(0.56, 1.13));
        c.face(g[y], g[y + 1], g[25 - y], m),
          (m = m.clone().multiplyScalar(0.78)),
          c.face(g[25 - y], g[y + 1], g[24 - y], m);
      }
    if (h)
      for (let y = 0; y < 25; y++) {
        let m = new dn(y < 12 ? 3553360 : 6909304).multiplyScalar(
          St(0.69, 1.16),
        );
        c.face(h[y], h[y + 1], g[y], m),
          (m = m.clone().multiplyScalar(0.76)),
          c.face(g[y], h[y + 1], g[y + 1], m);
      }
    h = g;
  }
  let l = c.mesh();
  (l.castShadow = !0), i.add(l);
  let u = new Ps(16774911, 12692901, 1.52),
    f = new wr(16769699, 2.1);
  return (
    Object.assign(f.shadow.camera, {
      left: -17,
      right: 17,
      bottom: -17,
      top: 17,
      near: 0.5,
      far: 80,
    }),
    f.shadow.camera.updateProjectionMatrix(),
    (f.castShadow = !0),
    (f.shadow.normalBias = 0.058),
    (f.shadow.bias = -26e-5),
    f.shadow.mapSize.set(1024, 1024),
    i.add(u, f, f.target),
    (i.fog = new _a(12507100, 0.009)),
    {
      sun: f,
      tunnel: l,
      grain: r,
      uniforms: t,
      pool: s,
      mountains: a,
      update(d, g, y, m, p, S) {
        let I = ((g - 6) * Vt) / 12,
          x = Ze(-0.16, 0.19, pe(I)),
          R = 1 - Ze(0.16, 0.77, tt(pe(I))),
          M = hf(g, t.solar.value);
        (t.clock.value = d),
          (t.day.value = x),
          (t.dusk.value = R),
          S
            ? f.position.set(0.62 * Ue(I), 0.58 + tt(pe(I)), 0.48)
            : (f.position.copy(M).multiplyScalar(M.y < 0 ? -1 : 1),
              (f.position.y = Math.max(0.34, f.position.y))),
          f.position.normalize().multiplyScalar(36).add(m),
          f.target.position.copy(m),
          (f.intensity = 0.43 + x * 2.11),
          f.color
            .set(8894975)
            .lerp(new dn(16774102).lerp(new dn(16759138), R), x),
          (u.intensity = 0.87 + x * 0.87),
          u.color.set(7642623).lerp(new dn(13889279), x),
          u.groundColor.set(6972846).lerp(new dn(14071725), x),
          i.fog.color
            .set(3426692)
            .lerp(new dn(11327719).lerp(new dn(16764317), R * 0.85), x),
          n(
            d,
            g,
            y,
            M,
            i.fog.color,
            x,
            R,
            S ? p.quality : (A.fxTier ?? p.quality),
            Ir(m.x, m.z),
            p.skyTexture,
          ),
          t.horizonTint.value.copy(i.fog.color).convertLinearToSRGB(),
          (i.fog.density =
            (S ? 0.0094 : 1.04 / p.range) +
            0.007 * (1 - x) +
            (!S && A.mist ? 0.017 : !S && A.rain ? 0.009 : 0)),
          (a.visible = !0);
        let T = Ze(10, 50, nt(m.x, m.z));
        a.position.set(m.x * T, m.y * T - 3 * T, m.z * T);
      },
    }
  );
}
