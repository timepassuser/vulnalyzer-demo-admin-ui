const fs = require("fs");
const path = require("path");
const minimist = require("minimist");

const argv = minimist(process.argv.slice(2));

const config = {
  apiBase: argv.apiBase || "http://localhost:3000",
  theme: argv.theme || "light",
  features: argv.features || "audit,users,billing"
};

const outputPath = path.join(__dirname, "..", "public", "admin-config.json");

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(config, null, 2));

console.log(`Wrote ${outputPath}`);
