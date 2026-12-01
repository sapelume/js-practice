const g = [
  [1, 2],
  [3, 4],
  [5, 6],
];
console.log(g[1][0]);
console.log(g.length, g[0].length);
console.log(g[2]?.[1]);
console.log(g[5]?.[0]);
let t = 0;
for (const r of g) t += r[1];
console.log(t);
