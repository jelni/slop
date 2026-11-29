import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
let failures = 0;
const fail = (msg) => {
  failures++;
  console.error("FAIL " + msg);
};
const ok = (msg) => console.log("ok   " + msg);

function listJs(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...listJs(full));
    } else if (entry.endsWith(".js") || entry.endsWith(".mjs")) {
      out.push(full);
    }
  }
  return out;
}

const html = readFileSync(join(root, "index.html"), "utf8");
if (/<style[\s>]/.test(html))
  fail("index.html still has an inline <style> block");
else ok("index.html has no inline <style>");
if (/<script(?![^>]*src=)[\s>]/.test(html))
  fail("index.html still has an inline <script> block");
else ok("index.html has no inline <script>");
for (const ref of ["./assets/styles.css", "./js/main.js"]) {
  if (!html.includes(ref)) fail(`index.html does not reference ${ref}`);
  else if (!existsSync(join(root, ref.slice(2))))
    fail(`referenced asset missing on disk: ${ref}`);
  else ok(`index.html references existing ${ref}`);
}

const jsFiles = [
  ...listJs(join(root, "js")),
  ...listJs(join(root, "scripts")),
  join(root, "sw.js"),
  join(root, "eslint.config.js"),
];
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], {
    encoding: "utf8",
  });
  if (result.status !== 0) {
    fail(`node --check ${relative(root, file)}\n${result.stderr}`);
  } else {
    ok(`node --check ${relative(root, file)}`);
  }
}

const importRe = /from\s+["'](\.[^"']+)["']/g;
const seen = new Set();
const queue = [join(root, "js/main.js")];
while (queue.length) {
  const file = queue.pop();
  if (seen.has(file)) continue;
  seen.add(file);
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(importRe)) {
    const target = resolve(dirname(file), match[1]);
    if (!existsSync(target)) {
      fail(`unresolved import ${match[1]} in ${relative(root, file)}`);
    } else {
      ok(`import ${match[1]} in ${relative(root, file)} resolves`);
      queue.push(target);
    }
  }
}

const sw = readFileSync(join(root, "sw.js"), "utf8");
for (const match of sw.matchAll(/"\.\/([^"]+)"/g)) {
  if (!existsSync(join(root, match[1]))) {
    fail(`sw.js precaches missing file: ./${match[1]}`);
  } else {
    ok(`sw.js precache exists: ./${match[1]}`);
  }
}

const budgets = [
  ["index.html", 200_000],
  ["assets/styles.css", 400_000],
];
for (const [rel, maxBytes] of budgets) {
  const size = statSync(join(root, rel)).size;
  if (size > maxBytes) {
    fail(`size budget: ${rel} is ${size} bytes (max ${maxBytes})`);
  } else {
    ok(`size budget: ${rel} is ${size}/${maxBytes} bytes`);
  }
}
let jsBytes = 0;
for (const file of listJs(join(root, "js"))) {
  jsBytes += statSync(file).size;
}
if (jsBytes > 400_000) {
  fail(`size budget: js/ totals ${jsBytes} bytes (max 400000)`);
} else {
  ok(`size budget: js/ totals ${jsBytes}/400000 bytes`);
}

if (failures) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nall checks passed");
