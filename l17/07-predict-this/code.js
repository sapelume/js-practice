class Person {
  constructor(name) {
    this.name = name;
  }

  hello() {
    return "আমি " + this.name;
  }
}

const rina = new Person("রিনা");
const karim = new Person("করিম");
console.log(rina.hello());
karim.hello = rina.hello;
console.log(karim.hello());

const lost = rina.hello;
try {
  console.log(lost());
} catch (error) {
  console.log(error.constructor.name);
}
