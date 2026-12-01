/* ── Sapelume · l17/10-fix-super ─────────────────────────
   কাজ: super কোথায়?
   কী করবে: চালালে ReferenceError। ঠিক করো; output নিচের মতো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - Error-এর লেখা পড়ো: কী আগে ডাকতে বলছে?
     - super(...) কোথায় থাকবে, আর কী পাঠাবে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class Person {
  constructor(name) {
    this.name = name;
  }

  intro() {
    return `আমি ${this.name}`;
  }
}

class Mentor extends Person {
  constructor(name, topic) {
    this.topic = topic;
  }

  intro() {
    return `আমি ${this.name}, ${this.topic} পড়াই`;
  }
}

const m = new Mentor("তানভীর", "JavaScript");
console.log(m.intro());
console.log(new Person("রিনা").intro());
