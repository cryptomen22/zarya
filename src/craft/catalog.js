var An = {
    Smithy: "Кузница",
    Anvil: "Наковальня",
    Sawmill: "Лесопилка",
    Mason: "Камнерез",
    Loom: "Ткацкий станок",
    Lab: "Алхимический стол",
    Smoker: "Коптильня",
    Kiln: "Плавильная печь",
    Enchanter: "Стол зачарований",
    Dryer: "Сушилка",
  },
  Xr = {
    spear: "Spear",
    knife: "Knife",
    mallet: "Mallet",
    crossbow: "Crossbow",
    spade: "Spade",
    sickle: "Sickle",
    saw: "Saw",
    shears: "Shears",
    scope: "Scope",
    lantern: "Lantern",
    pail: "Pail",
  },
  cp = {
    ...An,
    spear: "Копьё",
    knife: "Кинжал",
    mallet: "Боевой молот",
    crossbow: "Арбалет",
    spade: "Лопата",
    sickle: "Серп",
    saw: "Пила",
    shears: "Ножницы",
    scope: "Подзорная труба",
    lantern: "Фонарь",
    pail: "Ведро",
    coal: "Уголь",
    aurum: "Золото",
    silver: "Серебро",
    gem: "Алмаз",
    clay: "Глина",
    sand: "Песок",
    glass: "Стекло",
    brick: "Кирпич",
    hide: "Шкура",
    leather: "Кожа",
    fabric: "Ткань",
    rope: "Верёвка",
    nail: "Гвозди",
    sheet: "Пластина",
    gear: "Шестерня",
    oak: "Лиственная древесина",
    fir: "Хвойная древесина",
    crystal: "Лунный кристалл",
    smoked: "Копчёная рыба",
    jersey: "Кожаная куртка",
    gilded: "Золотая броня",
    arcane: "Кристальная броня",
    pack1: "Походный рюкзак",
    pack2: "Горный рюкзак",
    flare: "Огненная стрела",
    pierce: "Стальная стрела",
    bomb: "Горный заряд",
    health: "Живица",
    haste: "Ветер",
    fury: "Сила",
    salve: "Бальзам",
    tonic: "Тоник",
    ward: "Щит травника",
    edge: "Руна клинка",
    split: "Руна леса",
    quarry: "Руна недр",
    quiver: "Руна стрелка",
    luck: "Руна рыбака",
    lens: "Линза",
    bottle: "Сосуд",
    bolt: "Болт",
    wheel: "Колесо",
    chisel: "Резец",
    silk: "Полотно",
    coalBlock: "Брикет",
    ink: "Чернила",
    thread: "Нить",
    resin: "Смола",
    steel: "Сталь",
    board: "Брус",
    dust: "Звёздная пыль",
    waterJar: "Вода",
    bundle: "Вязанка",
  },
  Zr = { spear: 7, knife: 5, mallet: 12, crossbow: 11 },
  Pr = { jersey: 2, gilded: 4, arcane: 6 },
  kl = {
    edge: "Меч +2",
    split: "Топор +1",
    quarry: "Кирка +1",
    quiver: "Стрелы +2",
    luck: "Улов \xD72",
  },
  Gl = {
    health: "Здоровье +45",
    haste: "Скорость +30%",
    fury: "Урон +2",
    salve: "Здоровье +25",
    tonic: "Выносливость +100",
    ward: "Урон врагов \u221230%",
  },
  du = {
    ...kl,
    ...Gl,
    spade: "Ладонью копайте песок и глину у воды",
    pail: "Наберите воду на мелководье",
    scope: "Ладонь \xB7 приблизить вид",
    shears: "Больше шерсти с овец",
    sickle: "Бонус урожая в рюкзаке",
    saw: "Рубка и +2 дерева",
    lantern: "Свет в руке",
    pack1: "Открывает 9 запасных мест",
    pack2: "Открывает ещё 9 мест",
    bomb: "Разбивает один валун",
    flare: "Следующая стрела +3",
    pierce: "Следующая стрела +5",
    bolt: "Боеприпасы арбалета",
    chisel: "Дополнительный камень при добыче",
    wheel: "Деталь механизма",
    smoked: "Сытость +65",
  },
  fu = [];
function Ni(i, e) {
  for (let t of e.trim().split(`
`)) {
    let [n, ...r] = t.trim().split(" "),
      [s, o] = n.split("*"),
      a = Object.fromEntries(
        r.map((c) => {
          let [h, l] = c.split("*");
          return [h, +l || 1];
        }),
      );
    fu.push({
      at: i,
      id: s,
      n: +o || 1,
      cost: a,
      key: i + "-" + s + "-" + Object.keys(a).join("-"),
    });
  }
}
Ni(
  "Bench",
  `
Deck planks*4 stone*2
WindowWall planks*4 wood
Smithy stone*6 copperBar*2 wood*3
Anvil ironBar*3 stone*3
Sawmill wood*4 copperBar*2
Mason stone*5 copperBar
Loom planks*4 flax*2
Lab planks*4 ore*3 glass
Smoker stone*4 planks*3
Kiln stone*8 ironBar*2
Enchanter starBar*2 planks*6 gem
Dryer wood*4 berry
spade wood*2 stone*2
sickle copperBar wood
pail copperBar*2 wood
rope flax*2
bundle wood*4
coal bundle
thread wool
resin fir*2
`,
);
Ni(
  "Smithy",
  `
nail*6 copperBar
sheet ironBar*2
steel ironBar coal
gear copperBar wheel
spear ironBar*2 wood*2
knife ironBar leather
mallet steel*2 wood*2
crossbow gear sheet rope board
bolt*8 copperBar planks
shears ironBar*2
saw sheet wood
lantern glass copperBar coal
gilded aurum*3 sheet leather
arcane gem*2 crystal sheet*2
`,
);
Ni(
  "Anvil",
  `
pierce*8 steel arrow*8
flare*8 resin arrow*8
chisel ironBar wood
scope lens*2 copperBar
shield sheet board
nail*10 ironBar
`,
);
Ni(
  "Sawmill",
  `
planks*4 wood
planks*6 oak
planks*5 fir
board planks*2
wheel board nail
Wall*2 board*2 nail
Log*3 wood*3
Fence*2 board nail
FarmGate board*2 nail
Table board nail
Cabin board*4 brick*3 nail*3
Roof board*2 nail
`,
);
Ni(
  "Mason",
  `
sand*2 stone
brick clay*2
lens glass*2
dust*2 star
Plot brick wood*2
Fire stone*2 fir
coalBlock coal*3
`,
);
Ni(
  "Loom",
  `
thread*2 flax
fabric thread*2
rope*2 wool
silk fabric*2
jersey leather*3 thread
pack1 fabric*2 leather
pack2 silk*2 leather*2 pack1
Tent fabric*2 wood*2
`,
);
Ni(
  "Lab",
  `
ink coal waterJar
health bottle berry*3
salve berry milk
tonic bottle corn
haste bottle beet
fury bottle tomato ore
ward bottle crystal
bomb coalBlock dust clay
crystal dust*3 gem
`,
);
Ni(
  "Dryer",
  `leather hide
rope hide
thread*2 hide`,
);
Ni("Smoker", "smoked fish wood");
Ni(
  "Kiln",
  `
glass sand*2 coal
bottle*3 glass
brick*3 clay coal
ironBar iron wood
copperBar copper wood
starBar star wood
turquoiseBar ore wood
silver iron*3 coal
aurum silver*3 dust
coal*2 wood*2
`,
);
Ni(
  "Enchanter",
  `
edge ink silver
split ink resin
quarry ink ironBar
quiver ink pierce
luck ink fish*2
`,
);
var hp = [
    "coal",
    "clay",
    "sand",
    "resin",
    "dust",
    "gem",
    "crystal",
    "potato",
    "aurum",
    "silver",
    "brick",
    "sheet",
    "steel",
    "coalBlock",
    "glass",
    "lens",
    "hide",
    "leather",
    "fabric",
    "silk",
    "gear",
    "wheel",
    "rope",
    "oak",
    "fir",
    "board",
    "bundle",
    "health",
    "haste",
    "fury",
    "salve",
    "tonic",
    "ward",
    "bottle",
    "ink",
    "waterJar",
    "milk",
    "edge",
    "split",
    "quarry",
    "quiver",
    "luck",
    "jersey",
    "gilded",
    "arcane",
    "pack1",
    "pack2",
    "flare",
    "pierce",
    "bolt",
    "chisel",
    "nail",
    "bomb",
    "thread",
    "wool",
    "carrot",
    "tomato",
    "squash",
    "beet",
    "corn",
    "wheat",
    "flax",
    "egg",
    "bread",
    "cheese",
    "stew",
    "omelet",
    "soup",
    "smoked",
  ],
  W1 = [
    "coal",
    "clay",
    "sand",
    "resin",
    "dust",
    "gem",
    "crystal",
    "potato",
    "aurum",
    "silver",
    "brick",
    "sheet",
    "steel",
    "coalBlock",
    "glass",
    "lens",
    "hide",
    "leather",
    "fabric",
    "silk",
    "gear",
    "wheel",
    "rope",
    "oak",
    "fir",
    "board",
    "bundle",
    "health",
    "haste",
    "fury",
    "salve",
    "tonic",
    "ward",
    "bottle",
    "ink",
    "waterJar",
    "milk",
    "edge",
    "split",
    "quarry",
    "quiver",
    "luck",
    "jersey",
    "gilded",
    "arcane",
    "pack1",
    "pack2",
    "flare",
    "pierce",
    "bolt",
    "chisel",
    "nail",
    "bomb",
    "thread",
    "wool",
    "carrot",
    "tomato",
    "squash",
    "beet",
    "corn",
    "wheat",
    "flax",
    "egg",
    "bread",
    "cheese",
    "stew",
    "omelet",
    "soup",
    "smoked",
    "spear",
    "knife",
    "mallet",
    "crossbow",
    "spade",
    "sickle",
    "saw",
    "shears",
    "scope",
    "lantern",
    "pail",
    "Smithy",
    "Anvil",
    "Sawmill",
    "Mason",
    "Loom",
    "Lab",
    "Smoker",
    "Kiln",
    "Enchanter",
    "Dryer",
    "Table",
    "Fence",
    "FarmGate",
  ],
  up = document.createElement("style");
up.textContent =
  ".itemArt{display:inline-block;width:1.52em;height:1.52em;flex:none;vertical-align:middle;background-size:1000% 1000%;background-image:url(data:image/webp;base64,@@assets/items.webp@@)}";
document.head.append(up);
function mo(i) {
  let e = W1.indexOf(i);
  return e < 0
    ? ""
    : '<i aria-hidden="true" class="itemArt" style="background-position:' +
        ((e % 10) * 100) / 9 +
        "% " +
        (Math.floor(e / 10) * 100) / 9 +
        '%"></i>';
}
