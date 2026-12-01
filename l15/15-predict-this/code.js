const a = { name: "নীলা", hi() { return "আমি " + this.name; } };
const b = { name: "সুমি", hi: a.hi };
console.log(a.hi());
console.log(b.hi());
const c = { name: "রাকিব", hi: () => "আমি " + typeof this };
console.log(c.hi());
