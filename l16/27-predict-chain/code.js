const tasks = [
  { title: "ক", done: false, price: 50 },
  { title: "খ", done: true, price: 30 },
  { title: "গ", done: false, price: 20 },
];
console.log(tasks.filter((t) => !t.done).map((t) => t.title));
console.log(tasks.map((t) => t.title).filter((t) => !t.done));
console.log(tasks.filter((t) => !t.done).reduce((s, t) => s + t.price, 0));
console.log(tasks.map((t) => t.price).toSorted((a, b) => a - b)[0]);
