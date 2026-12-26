import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";
import assert from "node:assert/strict";

process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const read = (path) => readFileSync(path, "utf8");
const order = JSON.parse(read("src/order.json"));
assert.equal(new Set(order).size, order.length);
const translations = JSON.parse(read("src/locale/en.json"));
const code = order
  .map((name) => {
    const source = read("src/" + name + ".js");
    return "// src/" + name + ".js\n" + source;
  })
  .join("\n");
const parts = {
  css: read("src/styles/game.css"),
  game:
    "const EN_TRANSLATIONS = " +
    JSON.stringify(translations).replaceAll("<", "\\u003c") +
    ";\n" +
    code,
};
const template = read("src/page.html").replace(
  /@@(css|game)@@/g,
  (_, key) => parts[key],
);
const html = template.replace(/@@(assets\/[\w./-]+)@@/g, (_, path) =>
  readFileSync(path).toString("base64"),
);
assert(!html.includes("@@assets/"));
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 1);
new Script(scripts[0][1]);
if (process.argv.includes("--check")) {
  assert(
    read("index.html") === html,
    "Run node build.mjs to refresh index.html",
  );
} else {
  writeFileSync("index.html", html);
}
console.log(
  order.length + " source files, " + Buffer.byteLength(html) + " bytes",
);
