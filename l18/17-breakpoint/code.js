const cart = [
  { name: "চাল", price: 80, qty: 2 },
  { name: "ডাল", price: 120, qty: 1 },
  { name: "তেল", price: 190, qty: 1 },
  { name: "ডিম", price: 12, qty: 12 },
];
let total = 0;
for (const item of cart) {
  const line = item.price * item.qty;
  total += line;
}
console.log(total);
