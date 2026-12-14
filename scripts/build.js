const fs = require("fs");
const path = require("path");

const output = "dist";
if (fs.existsSync(output)) {
  fs.rmSync(output, { recursive: true, force: true });
}
fs.mkdirSync(output, { recursive: true });
fs.copyFileSync("index.html", path.join(output, "index.html"));
fs.copyFileSync("style.css", path.join(output, "style.css"));
console.log("Milky Bliss website built successfully!");
console.log("Production files are inside the dist folder.");
