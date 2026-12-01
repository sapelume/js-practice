/* ── Sapelume · l15/14-fix-arrow ─────────────────────────
   কাজ: title হারিয়ে যায়
   কী করবে: task.label() দেবে "বাজার করা: বাকি" বা "…: শেষ"। কিন্তু আসছে
   "undefined: বাকি"। method-এর লেখার রূপে গোলমাল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - arrow function-এর this কার?
     - method-এর সাধারণ ছোট রূপে লেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const task = {
  title: "বাজার করা",
  done: false,
  label: () => {
    return `${this.title}: ${this.done ? "শেষ" : "বাকি"}`;
  },
};
