const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const buildDir = path.join(rootDir, "build");

if (!fs.existsSync(publicDir)) {
  console.error("Missing public directory.");
  process.exit(1);
}

fs.rmSync(buildDir, { recursive: true, force: true });
fs.mkdirSync(buildDir, { recursive: true });
fs.cpSync(publicDir, buildDir, { recursive: true });

const files = [];
collectFiles(buildDir, files);

console.log(`Build complete: copied ${files.length} files to build/.`);

function collectFiles(directory, output) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      collectFiles(fullPath, output);
    } else {
      output.push(fullPath);
    }
  }
}
