const fs = require("fs");
const path = require("path");
const assert = require("assert");

const htmlPath = path.join(__dirname, "index.html");
assert.ok(fs.existsSync(htmlPath), "index.html must exist");

const html = fs.readFileSync(htmlPath, "utf8");
assert.ok(html.trim().length > 200, "index.html should contain meaningful content");
assert.ok(/<html[\s\S]*<\/html>/i.test(html), "Valid HTML root tags should be present");
assert.ok(/aqi/i.test(html), "App should reference AQI tracking");
assert.ok(/co2/i.test(html), "App should reference CO2 savings");

console.log("All VayuSense checks passed!");
