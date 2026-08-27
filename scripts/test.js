const assert = require("assert");
const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const indexSource = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
const appSource = fs.readFileSync(path.join(publicDir, "app.js"), "utf8");
const cssSource = fs.readFileSync(path.join(publicDir, "styles.css"), "utf8");

new Function(appSource);

const ids = new Set([...indexSource.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
const anchorTargets = [...indexSource.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
for (const target of anchorTargets) {
  assert(ids.has(target), `anchor #${target} must exist`);
}

assert(indexSource.includes('src="assets/weekend-python-workspace.png"'), "hero image should be visible in HTML");
assert(fs.existsSync(path.join(publicDir, "assets", "weekend-python-workspace.png")), "hero image asset must exist");
assert.match(indexSource, /data analyst/i);
assert.match(indexSource, /Python/i);
assert(appSource.includes("localStorage"), "lesson progress should persist in localStorage");
assert(appSource.includes("pandas"), "pandas labs should be present");
assert(indexSource.includes("Portfolio Project"), "portfolio work should be represented");
assert(cssSource.includes("@media"), "responsive styles are required");
assert(!cssSource.includes("vw"), "font sizing should not depend on viewport width units");
assert(!indexSource.includes("Go crash course"), "visible copy should stay Python-focused");

console.log("Tests passed: anchors, JS parse, progress persistence, responsive styles, and Python focus verified.");
