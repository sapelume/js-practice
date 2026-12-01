const a = [1, 2, 3, 4, 5];
const b = a.slice(1, 3);
console.log(b.join(","));
console.log(a.length);
const c = a.splice(1, 3);
console.log(c.join(","));
console.log(a.join(","));
