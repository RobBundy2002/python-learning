const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const curriculumPath = path.join(publicDir, "data", "curriculum.json");
const indexPath = path.join(publicDir, "index.html");
const appPath = path.join(publicDir, "app.js");
const stylesPath = path.join(publicDir, "styles.css");

const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    fail(`Could not parse ${path.relative(rootDir, filePath)}: ${error.message}`);
    return null;
  }
}

const curriculum = readJson(curriculumPath);
const indexSource = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, "utf8") : "";
const appSource = fs.existsSync(appPath) ? fs.readFileSync(appPath, "utf8") : "";
const stylesSource = fs.existsSync(stylesPath) ? fs.readFileSync(stylesPath, "utf8") : "";

if (!indexSource) {
  fail("Missing public/index.html.");
}

if (curriculum) {
  validateSite(curriculum.site);
  validateSchedule(curriculum.schedule);
  validateLessons(curriculum.lessons);
  validateDrills(curriculum.drills);
  validateCheatsheet(curriculum.cheatsheet);
}

if (!appSource.includes("localStorage")) {
  fail("public/app.js must persist concept progress with localStorage.");
}

["styles.css", "app.js", "manifest.json"].forEach((asset) => {
  if (!indexSource.includes(asset)) {
    fail(`public/index.html must reference ${asset}.`);
  }
  if (!fs.existsSync(path.join(publicDir, asset))) {
    fail(`Missing public/${asset}.`);
  }
});

if (!indexSource.includes("assets/weekend-python-workspace.png")) {
  fail("public/index.html must reference the Python workspace hero image.");
}

if (!fs.existsSync(path.join(publicDir, "assets", "weekend-python-workspace.png"))) {
  fail("Missing public/assets/weekend-python-workspace.png.");
}

if (!/data analyst/i.test(indexSource) || !/Python/i.test(indexSource)) {
  fail("visible page copy must clearly mention Python and data analyst work.");
}

["What It Means", "Why Analysts Care", "Common Mistakes", "Check:"].forEach((phrase) => {
  if (!indexSource.includes(phrase)) {
    fail(`concept guide must include ${phrase} sections.`);
  }
});

if ((indexSource.match(/<details class="concept-card/g) || []).length < 15) {
  fail("concept guide must include at least 15 detailed native lesson sections.");
}

if (!indexSource.includes("<summary") || !indexSource.includes('id="expand-all"') || !indexSource.includes('id="collapse-all"')) {
  fail("concept guide must use native lesson summaries with expand and collapse controls.");
}

if (appSource.includes("renderConcepts")) {
  fail("concept lessons must not be generated at runtime.");
}

["Portfolio Project", "Labs That Matter"].forEach((phrase) => {
  if (indexSource.includes(phrase)) {
    fail(`visible page copy should not use old ${phrase} framing.`);
  }
});

if (!stylesSource.includes("@media")) {
  fail("public/styles.css must include responsive media queries.");
}

if (errors.length > 0) {
  console.error("Content validation failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Content validation passed: ${curriculum.lessons.length} lessons, ${curriculum.drills.length} drills.`);

function validateSite(site) {
  if (!site || !site.title || !site.tagline || !site.heroImage) {
    fail("site metadata must include title, tagline, and heroImage.");
    return;
  }

  if (!/python/i.test(site.tagline) || !/data-analysis|data analysis|data analyst/i.test(site.tagline)) {
    fail("site tagline must clearly mention Python and data-analysis focus.");
  }

  if (!fs.existsSync(path.join(publicDir, site.heroImage))) {
    fail(`Missing hero image asset: public/${site.heroImage}`);
  }
}

function validateSchedule(schedule) {
  if (!Array.isArray(schedule) || schedule.length < 3) {
    fail("schedule must include at least three weekend blocks.");
    return;
  }

  const days = new Set(schedule.map((block) => block.day));
  ["Friday", "Saturday", "Sunday"].forEach((day) => {
    if (!days.has(day)) fail(`schedule must include ${day}.`);
  });

  schedule.forEach((block) => {
    ["id", "day", "window", "theme", "focus"].forEach((field) => {
      if (!block[field]) fail(`schedule block ${block.id || "(missing id)"} is missing ${field}.`);
    });
  });
}

function validateLessons(lessons) {
  if (!Array.isArray(lessons) || lessons.length < 6) {
    fail("lessons must include at least six entries.");
    return;
  }

  const ids = new Set();
  lessons.forEach((lesson) => {
    ["id", "day", "timebox", "title", "outcome", "interviewAngle", "exercise", "snippet"].forEach((field) => {
      if (!lesson[field]) fail(`lesson ${lesson.id || "(missing id)"} is missing ${field}.`);
    });

    if (ids.has(lesson.id)) fail(`duplicate lesson id: ${lesson.id}`);
    ids.add(lesson.id);

    if (!["Friday", "Saturday", "Sunday"].includes(lesson.day)) {
      fail(`lesson ${lesson.id} must be assigned to Friday, Saturday, or Sunday.`);
    }

    if (!Array.isArray(lesson.topics) || lesson.topics.length < 3) {
      fail(`lesson ${lesson.id} must include at least three topics.`);
    }

    if (!lesson.snippet || lesson.snippet.length < 30) {
      fail(`lesson ${lesson.id} needs a substantial Python snippet.`);
    }
  });
}

function validateDrills(drills) {
  const validLanguages = ["Python", "pandas", "SQL", "Charts", "Business", "Portfolio", "Statistics", "Workflow", "Data"];

  if (!Array.isArray(drills) || drills.length < 6) {
    fail("drills must include at least six prompts.");
    return;
  }

  drills.forEach((drill) => {
    ["id", "language", "prompt", "answerShape"].forEach((field) => {
      if (!drill[field]) fail(`drill ${drill.id || "(missing id)"} is missing ${field}.`);
    });
    if (!validLanguages.includes(drill.language)) {
      fail(`drill ${drill.id} has invalid language ${drill.language}.`);
    }
  });
}

function validateCheatsheet(items) {
  if (!Array.isArray(items) || items.length < 4) {
    fail("cheatsheet must include at least four items.");
    return;
  }

  items.forEach((item, index) => {
    if (!item.topic || !item.detail) {
      fail(`cheatsheet item ${index + 1} must include topic and detail.`);
    }
  });
}
