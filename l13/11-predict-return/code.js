function show(n) {
  console.log(n * 2);
}
function give(n) {
  return n * 2;
  console.log("এখানে কেউ আসে না");
}
const a = show(5);
const b = give(5);
console.log(a);
console.log(b);
console.log(give(1) + give(2));
