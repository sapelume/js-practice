const shop = "রিনা";
let total = 100;
function day(boxes) {
  let total = boxes * 10;
  return `${shop}: ${total}`;
}
console.log(day(3));
console.log(total);
function spend() {
  total = total - 30;
}
spend();
console.log(total);
