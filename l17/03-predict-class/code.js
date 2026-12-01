class Box {
  constructor(label) {
    this.label = label;
    this.items = [];
  }
}

const a = new Box("সকাল");
const b = new Box("বিকেল");
a.items.push("চা");
b.label = "রাত";
console.log(a.label, a.items.length);
console.log(b.label, b.items.length);
console.log(typeof Box, typeof a);
