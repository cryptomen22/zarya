var Ph = {
    Cinder: [0.39, 0.3, 1.28, 0.33, 0.46],
    Wisp: [0.78, 0.12, 0.71, 1.49, 0],
    Spinner: [0.44, 0.28, 1.04, 0.44, 0.2],
    Wraith: [0.8, 0.12, 0.64, 1.6, 0],
    Trader: [0.74, 0, 0.68, 1.32, 0],
    Smith: [0.74, 0, 0.68, 1.32, 0],
    Fox: [0.34, 0.24, 0.84, 0.41, 0.2],
    Hare: [0.34, 0.24, 0.71, 0.44, 0.18],
    Boar: [0.52, 0.4, 0.63, 0.62, 0.37],
    Deer: [1.04, 0.44, 0.49, 1.04, 0.39],
    Wolf: [0.64, 0.44, 0.62, 0.64, 0.39],
    Guardian: [0.7, 0, 0.64, 1.45, 0],
    Bat: [0, 0, 0, 0, 0],
    Bird: [0, 0, 0, 0, 0],
  },
  oa = (i) => i.toFixed(3);
const barn = {
  Hen: [0.19, 0.01, 1.4, 0.29, 0.088],
  Cow: [0.48, 0.36, 0.7, 0.78, 0.31],
  Ewe: [0.36, 0.29, 0.95, 0.61, 0.25],
  Pig: [0.33, 0.25, 1, 0.54, 0.2],
  Fish: [0, 0, 0, 0, 0],
};
Object.assign(Ph, barn);
function splitParts(mesh, type) {
  const groups =
    type === "Hen"
      ? [0, 1, 1, 3, 8, 1, 4, 8, 1, 1]
      : type === "Cow"
        ? [0, 1, 1, 3, 4, 7, 1, 0, 1, 4, 3, 7, 1, 0, 1]
        : [0, 1, 1, 3, 4, 7, 1, 4, 3, 7, 1];
  const geo = mesh.geometry;
  geo.setAttribute(
    "_part",
    new Ut(
      Float32Array.from(
        { length: geo.attributes.position.count },
        (_, k) => groups[Math.floor(k / 144)] || 0,
      ),
      1,
    ),
  );
  Jh(mesh, type);
}
function Jh(i, e) {
  if (!Ph[e]) return;
  let [t, n, , r, s] = Ph[e],
    o = new Ai(new Float32Array(i.instanceMatrix.count * 4), 4).setUsage(zi);
  i.geometry.setAttribute("gait", o);
  let a = e === "Bird" || e === "Bat",
    c = ["Guardian", "Wraith", "Wisp", "Smith", "Trader"].includes(e),
    h =
      e === "Fish"
        ? `
   float flex=sin(gait.x+position.x*9.)*.39;
   hinge(point.xz,normalDir.xz,vec2(.025,0.),flex*smoothstep(.0,.22,abs(position.x)));
  `
        : a
          ? `
   hinge(point.xz,normalDir.xz,vec2(0.),.075*sin(gait.x*.37));
   hinge(point.xy,normalDir.xy,vec2(0.),.13*sin(gait.x*.166));
   if(_part==5.||_part==6.){
     float side=_part==5.?1.:-1.;
     float bend=sin(gait.x-abs(position.x)*1.25)*side*gait.y;
     hinge(point.xy,normalDir.xy,vec2(.07*side,.015),bend);
   }
  `
          : `
   float walk=gait.y;
   float phase=gait.x;
   float idle=gait.z;
   float strike=mod(gait.w,2.);
   float lift=.009*sin(idle)+walk*.026*abs(sin(phase));
   float pulse=smoothstep(.67,.95,sin(idle*.73))*(1.-walk);
   float sniff=pulse*sin(idle*6.4);
   ${
     c
       ? ""
       : `
   if(_part==0.)point.x*=1.+.023*sin(idle*.94);
   if(_part==8.)hinge(point.xy,normalDir.xy,vec2(sign(point.x)*.13,.35),.26*sign(point.x)*sniff);
   `
   }

   if(_part==3.||_part==4.){
     float pair=${e === "Hare" ? "sign(position.z)" : "(_part==3.?1.:-1.)"};
     vec2 pivot=vec2(${oa(t)},sign(position.z)*${oa(n)});
     hinge(point.yz,normalDir.yz,pivot,-sin(phase)*pair*walk*${c ? ".32" : ".47"});
     point.y+=max(0.,cos(phase)*pair)*walk*${oa(t * 0.105)};
   }else{
     point.y+=lift;
     if(_part==1.||_part==7.){
       float dip=smoothstep(.42,.94,sin(.64*idle))*(1.-walk);
       float nod=.046*sin(idle*.83)+dip*${e === "Deer" ? ".96" : e === "Boar" ? ".29" : ".13"}+.21*strike;
       ${
         {
           Hen: "nod+=.86*pulse*(.5+.5*sin(idle*6.7))+.13*walk*sin(phase);",
           Cow: "nod+=.86*pulse+.04*sniff;",
           Ewe: "nod+=.79*pulse+.05*sniff;",
           Pig: "nod+=.68*pulse+.1*sniff;",
           Boar: "nod+=.42*pulse+.09*sniff;",
           Hare: "nod+=.105*sniff-.16*walk*sin(phase);",
           Fox: "nod+=.33*pulse+.096*sniff;",
           Wolf: "nod-=.42*pulse*(1.-strike);",
           Deer: "nod+=.04*sniff;",
           Spinner: "nod+=.12*sin(phase*2.)*walk;",
           Cinder: "nod+=.13*sniff;",
         }[e] || ""
       }
       vec2 pivot=vec2(${oa(r)}+lift,${oa(s)});
       if(_part==7.)hinge(point.xy,normalDir.xy,vec2(sign(position.x)*.125,pivot.x+.125),.12*sniff*sign(position.x));
       hinge(point.yz,normalDir.yz,pivot,nod);
       hinge(point.xz,normalDir.xz,vec2(0.,pivot.y),.18*sin(.81*idle)*(1.-walk));
       if(_part==7.)point.z+=.036*sin(idle*6.)*smoothstep(.6,.95,sin(idle*1.45));
     }
     if(_part==2.){
      hinge(point.xz,normalDir.xz,vec2(0.,${oa(-n)}),.23*sin(idle*1.84)+.19*walk*sin(phase)+.17*sniff);
      hinge(point.yz,normalDir.yz,vec2(${oa(t)},${oa(-n)}),.12*sin(idle*1.3));
     }
     if(_part==5.||_part==6.){
       float arm=_part==5.?1.:-1.;
       hinge(point.yz,normalDir.yz,vec2(1.36,.0),arm*.49*walk*sin(phase)-strike*1.32);
     }
   }
  `,
    l = new Bo({ depthPacking: Gh });
  i.customDepthMaterial = l;
  for (let u of [i.material, l])
    (u.customProgramCacheKey = () => e),
      (u.onBeforeCompile = (f) => {
        (f.vertexShader =
          `attribute vec4 gait;
      attribute float _part;
      void hinge(inout vec2 p,inout vec2 n,vec2 center,float angle){
        float c=cos(angle),s=sin(angle);
        mat2 rot=mat2(c,s,-s,c);
        p=center+rot*(p-center);
        n=rot*n;
      }
      void pose(inout vec3 point,inout vec3 normalDir){${h}}
      ` +
          f.vertexShader
            .replace(
              "void main() {",
              `void main() {
        vec3 animalPos=position;
        vec3 animalNormal=normal;
        pose(animalPos,animalNormal);`,
            )
            .replace(
              "#include <beginnormal_vertex>",
              `#include <beginnormal_vertex>
objectNormal=animalNormal;`,
            )
            .replace(
              "#include <begin_vertex>",
              `#include <begin_vertex>
transformed=animalPos;`,
            )),
          u === i.material &&
            e !== "Bird" &&
            ((f.vertexShader =
              `varying float focusRim;
` +
              f.vertexShader.replace(
                "vec3 animalPos=position;",
                "focusRim=step(1.5,gait.w); vec3 animalPos=position;",
              )),
            (f.fragmentShader =
              `varying float focusRim;
` +
              f.fragmentShader.replace(
                "#include <opaque_fragment>",
                `
         float edge=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
         outgoingLight+=focusRim*(.045+.65*edge*edge)*vec3(1.,.68,.22);
         #include <opaque_fragment>`,
              )));
      });
}
var z0 = gi.damp;
function Y0(i, e, t, n, r, s) {
  if (!i.mob) return;
  let [, , o] = Ph[i.type],
    a = i.type === "Bat",
    c = Math.sin((Math.max(0, i.lunge || 0) * Math.PI) / 0.32),
    h = i.a - (i.heading ?? i.a),
    l = Math.atan2(Math.sin(h), Math.cos(h));
  if (
    ((i.heading = (i.heading ?? i.a) + l * (1 - Math.exp(-n * 13))),
    (i.blend = z0(i.blend || 0, i.moving ? 1 : 0, 14, n)),
    (i.clock ??= i.x * 0.43 + i.z * 0.81),
    (i.phase =
      (i.phase ?? i.clock) +
      n * (a ? 22 : (Math.PI * 2 * o * (i.speed || 0.85)) / i.s)),
    e.geometry.attributes.gait.setXYZW(
      e.count,
      i.phase,
      a ? 0.62 + 0.29 * Math.sin(t * 3 + i.clock) : i.blend,
      t * 2.65 + i.clock,
      c + (s ? 2 : 0),
    ),
    ["Wraith", "Wisp"].includes(i.type) ||
      (i.hop =
        i.type === "Hare"
          ? i.blend * 0.18 * Math.max(0, Math.sin(i.phase))
          : 0),
    !a && r < 324 && (!i.sampleAt || t >= i.sampleAt))
  ) {
    let u = i.type === "Guardian" ? 0.18 : Ph[i.type][1] * i.s,
      f = Math.sin(i.heading) * u,
      d = Math.cos(i.heading) * u,
      g = snowFloor(i.x + f, i.z + d) - snowFloor(i.x - f, i.z - d),
      y = i.type === "Guardian" ? 0.13 : 0.54;
    (i.slope = gi.clamp(-Math.atan2(g, 2 * u), -y, y)), (i.sampleAt = t + 0.09);
  }
  (i.pitch = z0(i.pitch || 0, i.slope || 0, 15, n)),
    (i.lean = gi.clamp(-l * 0.13, -0.24, 0.24) * i.blend),
    (i.dip = c * (a ? 0.55 : 0.13) - (i.windup > 0 ? 0.09 : 0));
}
function vl(i, e) {
  i.position.set(e.x, e.y + (e.hop || 0), e.z),
    i.rotation.set(
      (e.pitch || 0) + (e.dip || 0),
      e.heading ?? e.a,
      (e.lean || 0) + (e.bump > 0 ? Math.sin(e.bump * 17) * 0.083 : 0),
      "YXZ",
    );
}
function df(i, e, t) {
  let n = { sword: "Quillons", pick: "IceTeeth", axe: "HammerPoll" }[e];
  if (!n) return;
  let r = t[n].clone();
  (r.visible = !1), i.add(r), (i.userData.detail = r);
}
var Al = {
    ...Object.fromEntries(Object.keys(An).map((i) => [i, [i, 0.16]])),
    Table: ["Table", 0.19],
    Fence: ["Fence", 0.14],
    FarmGate: ["FarmGate", 0.14],
    arrow: ["Arrow", 0.5],
    fish: ["Fish", 0.68],
    Furnace: ["Furnace", 0.137],
    turquoiseBar: ["Ingot", 0.6],
    copperBar: ["Ingot", 0.6],
    ironBar: ["Ingot", 0.6],
    starBar: ["Ingot", 0.6],
    LampPost: ["LampPost", 0.115],
    Cabin: ["Cabin", 0.057],
    Plot: ["Plot", 0.14],
    wood: ["Timber", 1],
    stone: ["Pebble", 1],
    ore: ["Crystal", 1],
    copper: ["Crystal", 1],
    iron: ["Crystal", 1],
    star: ["Crystal", 1],
    berry: ["Fruit", 1],
    meal: ["Fruit", 1],
    meat: ["Meat", 1],
    roast: ["Roast", 1],
    planks: ["Planks", 1],
    Bench: ["Bench", 0.204],
    Fire: ["Fire", 0.25],
    Tent: ["Tent", 0.136],
    Roof: ["Roof", 0.115],
    Wall: ["Wall", 0.16],
    Deck: ["Deck", 0.15],
    WindowWall: ["WindowWall", 0.15],
    Log: ["Timber", 1],
    ...Object.fromEntries(hp.map((i) => [i, ["Item_" + i, 0.3]])),
  },
  El = (i) => (i.mount ? (i.mount.type === "Deer" ? 0.61 : 0.29) : 0),
  uf = {
    ...Xr,
    hoe: "Hoe",
    bow: "Bow",
    rod: "Rod",
    sword: "Sword",
    axe: "Axe",
    pick: "Pick",
    torch: "Torch",
  };
