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

const lessonCount = (indexSource.match(/<details class="concept-card/g) || []).length;

assert(indexSource.includes('src="assets/weekend-python-workspace.png"'), "hero image should be visible in HTML");
assert(fs.existsSync(path.join(publicDir, "assets", "weekend-python-workspace.png")), "hero image asset must exist");
assert(indexSource.includes("What It Means"), "lesson sections should explain each concept");
assert(indexSource.includes("Why Analysts Care"), "lesson sections should explain why topics matter");
assert(indexSource.includes("Common Mistakes"), "concept cards should include mistake guidance");
assert(indexSource.includes("Check:"), "concept cards should include review checks");
assert(indexSource.includes('id="expand-all"'), "lesson controls should include expand all");
assert(indexSource.includes('id="collapse-all"'), "lesson controls should include collapse all");
assert(indexSource.includes("<summary"), "lessons should use native click-to-open summaries");
assert(lessonCount >= 15, "the guide should include many detailed native lesson sections");
assert(!appSource.includes("renderConcepts"), "lesson cards should not be generated at runtime");
assert(appSource.includes("localStorage"), "concept progress should persist in localStorage");
assert(cssSource.includes("@media"), "responsive styles are required");
assert(!cssSource.includes("vw"), "font sizing should not depend on viewport width units");
assert(!indexSource.includes("Portfolio Project"), "visible copy should not frame the site as a project brief");
assert(!indexSource.includes("Labs That Matter"), "visible copy should not frame the site as fake labs");

console.log("Tests passed: native lessons, anchors, JS parse, progress persistence, and responsive styles verified.");
