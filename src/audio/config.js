var Xb = Float32Array.from({ length: 256 }, (i, e) => {
    let t = (e - 128) / 127;
    return (Math.sign(t) * (256 ** Math.abs(t) - 1)) / 255;
  }),
  Zb = new Set(["grass", "snow", "stone", "wood", "water", "hoof"]),
  Pb = new Set(["click", "bite", "get", "craft", "reward", "trade"]),
  Jb = { get: "pluck", craft: "bell", reward: "pluck", trade: "bell" },
  p1 = {
    Wolf: "wolf",
    Fox: "fox",
    Deer: "deer",
    Boar: "boar",
    Bat: "bat",
    Guardian: "guardian",
    Spinner: "bat",
    Wraith: "wolf",
  },
  Bb = {
    day: [0, 7, 12, 14, 16, 12, 7, 4, 5, 12, 16, 19, 17, 14, 9, 7],
    night: [-5, 2, 7, 10, 9, 2, 0, 7, -2, 5, 10, 12, 14, 10, 7, 2],
    town: [5, 9, 12, 17, 16, 12, 9, 4, 7, 11, 14, 19, 16, 14, 12, 7],
    fight: [-5, 2, 7, 2, -2, 5, 10, 5],
  },
  Hb = (i) => Math.max(0, Math.min(1, i));
