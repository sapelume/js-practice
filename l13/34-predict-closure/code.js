function makeBox() {
  let n = 0;
  return () => {
    n += 2;
    return n;
  };
}
const a = makeBox();
const b = makeBox();
console.log(a());
console.log(a());
console.log(b());
console.log(makeBox()());
console.log(a());
