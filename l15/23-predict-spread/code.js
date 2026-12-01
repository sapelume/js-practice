const task = { title: "বাজার", done: false };
const a = { ...task, done: true };
const b = { done: true, ...task };
const { title, price = 0, ...rest } = a;
console.log(a.done);
console.log(b.done);
console.log(task.done);
console.log(title, price);
console.log(Object.keys(rest).join(","));
