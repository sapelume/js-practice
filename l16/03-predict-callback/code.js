function twice(fn) {
  fn();
  fn();
}
function hi() {
  console.log("হাই");
  return 5;
}
console.log(typeof hi);
console.log(typeof hi());
twice(hi);
const f = hi;
console.log(f === hi);
