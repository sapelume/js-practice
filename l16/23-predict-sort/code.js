const a = [10, 9, 1, 100];
console.log(a.toSorted());
console.log(a.toSorted((x, y) => x - y));
const b = [3, 1, 2];
const c = b.sort();
console.log(b);
console.log(c === b);
console.log(["খ", "ক", "গ"].sort((x, y) => x.localeCompare(y)).join(""));
