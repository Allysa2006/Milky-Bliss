const fs = require("fs");

const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("style.css", "utf8");

const checks = [
  ["HTML file exists", fs.existsSync("index.html")],
  ["CSS file exists", fs.existsSync("style.css")],
  ["HTML document declaration", /<!DOCTYPE html>/i.test(html)],
  ["HTML language attribute", /<html lang=/i.test(html)],
  ["Page title exists", /<title>.*<\/title>/i.test(html)],
  ["Viewport metadata exists", /name="viewport"/i.test(html)],
  ["CSS stylesheet is linked", /href="style\.css"/i.test(html)],
  ["Hero section exists", /class="hero"/i.test(html)],
  ["Menu section exists", /class="menu-section"/i.test(html)],
  ["Contact section exists", /class="contact"/i.test(html)],
  ["Responsive CSS exists", /@media\s*\(/i.test(css)],
  ["Images have alt attributes", !/<img\b(?![^>]*\balt=)[^>]*>/i.test(html)]
];

let failed = false;
for (const [name, passed] of checks) {
  console.log(`${passed ? "PASS" : "FAIL"}: ${name}`);
  if (!passed) failed = true;
}
if (failed) {
  console.error("\nSome project checks failed.");
  process.exit(1);
}
console.log("\nAll project checks passed!");
