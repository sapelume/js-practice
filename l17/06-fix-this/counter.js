/* ── Sapelume · l17/06-fix-this ──────────────────────────
   কাজ: this হারিয়ে গেছে
   কী করবে: গোনার যন্ত্রে দুটো ভুল: method-এর ভেতরে this নেই, আর একটা method
   arrow দিয়ে লেখা। ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l17/06-fix-this/counter.js চালাও, error পড়ো।
     - ঘর পড়তে বা বদলাতে this. লাগে।
     - Object-এর method arrow দিয়ে লিখলে this পায় না; সাধারণ method করো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class Counter {
  constructor(name) {
    this.name = name;
    this.value = 0;
  }

  increment() {
    value = value + 1;
    return this.value;
  }

  report = () => {
    return `${name}: ${this.value}`;
  };
}

const c = new Counter("দর্শক");
c.increment();
c.increment();
console.log(c.report());
