const prices = [100, 200];
const doubled = prices.map((p) => p * 2);
const r = prices.forEach((p) => p * 2);
console.log(prices);
console.log(doubled);
console.log(r);
console.log(prices.map((p, i) => i).join(","));
