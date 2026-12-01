const task = { title: "বাজার", done: false, note: undefined, label() { return "x"; } };
const text = JSON.stringify(task);
console.log(text);
console.log(typeof text);
const back = JSON.parse(text);
console.log("label" in back);
console.log(JSON.stringify([1, "দুই", null]));
