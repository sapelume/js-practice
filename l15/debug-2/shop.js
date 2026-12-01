/* ── Sapelume · l15/debug-2 ──────────────────────────────
   কাজ: দোকানের object নিজের নাম ভুলে যায়
   কী করবে: shop.greet() দেবে "স্বাগতম, রিনার টিফিনে" আর shop.openFor(hours)
   দেবে "রিনার টিফিন আজ 8 ঘণ্টা খোলা"। দুটোতেই নাম আসে undefined।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - method দুটোর লেখার রূপ দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const shop = {
  name: "রিনার টিফিন",
  greet: () => {
    return `স্বাগতম, ${this.name}ে`;
  },
  openFor: (hours) => {
    return `${this.name} আজ ${hours} ঘণ্টা খোলা`;
  },
};
