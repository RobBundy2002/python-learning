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

const requiredCopy = [
  /field guide/i,
  /variables/i,
  /types/i,
  /loops/i,
  /functions/i,
  /pandas/i,
  /cleaning/i,
  /grouping/i,
  /charts/i,
  /data analyst/i
];

for (const pattern of requiredCopy) {
  assert(pattern.test(indexSource) || pattern.test(appSource), `${pattern} should appear in the guide`);
}

assert(indexSource.includes('src="assets/weekend-python-workspace.png"'), "hero image should be visible in HTML");
assert(fs.existsSync(path.join(publicDir, "assets", "weekend-python-workspace.png")), "hero image asset must exist");
assert(appSource.includes("Why It Matters"), "concept cards should explain why topics matter");
assert(appSource.includes("How To Teach It"), "concept cards should include teaching instructions");
assert(appSource.includes("Common Mistakes"), "concept cards should include mistake guidance");
assert(appSource.includes("Check For Understanding"), "concept cards should include review checks");
assert(appSource.match(/group: "/g).length >= 15, "the guide should include many detailed concepts");
assert(appSource.includes("localStorage"), "concept progress should persist in localStorage");
assert(cssSource.includes("@media"), "responsive styles are required");
assert(!cssSource.includes("vw"), "font sizing should not depend on viewport width units");
assert(!indexSource.includes("Portfolio Project"), "visible copy should not frame the site as a project brief");
assert(!indexSource.includes("Labs That Matter"), "visible copy should not frame the site as fake labs");

console.log("Tests passed: detailed concept guide, anchors, JS parse, progress persistence, and responsive styles verified.");
