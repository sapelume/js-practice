const task = { title: "বাজার", done: false, note: undefined };
task.done = true;
delete task.title;
console.log("title" in task);
console.log("note" in task);
console.log(task.customer?.name);
console.log(task.customer?.name ?? "নাম নেই");
console.log(Object.keys(task).length);
