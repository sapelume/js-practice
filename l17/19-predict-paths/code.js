const path = require("node:path");
const pkg = require("./package.json");
const { vat } = require("./lib/price.js");

console.log(pkg.name, pkg.version);
console.log(path.basename(__dirname) === path.basename(process.cwd()));
console.log(path.join("src", "cli.js"));
console.log(`VAT ${vat}%`);
