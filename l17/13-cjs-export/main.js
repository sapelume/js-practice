const { withVat, formatTaka } = require("./prices.js");

for (const p of [100, 250, 999]) {
  console.log(formatTaka(withVat(p)));
}
