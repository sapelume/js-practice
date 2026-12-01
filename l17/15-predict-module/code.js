console.log("শুরু");
const a = require("./counter.js");
const b = require("./counter.js");
console.log(a.next(), b.next());
console.log(a === b);
