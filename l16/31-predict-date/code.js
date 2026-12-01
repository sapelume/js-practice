const a = new Date(2026, 0, 15);
console.log(a.getMonth());
console.log(a.getDate());
const b = new Date("2026-12-01T00:00:00Z");
console.log(b.toISOString());
console.log(b.getUTCMonth() + 1);
const c = new Date("2026-12-11T00:00:00Z");
console.log((c - b) / (1000 * 60 * 60 * 24));
console.log(typeof (c - b));
