const { cartTotal } = require("./cart.js");

const cart = [
  { name: "ডিম", qty: 12 },
  { name: "চিনি", qty: 1 },
];
console.log("মোট:", cartTotal(cart));
