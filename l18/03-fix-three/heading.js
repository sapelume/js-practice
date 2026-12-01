/* ── Sapelume · l18/03-fix-three ─────────────────────────
   কাজ: একটার পর একটা error
   কী করবে: চালালে error; একটা সারালে আরেকটা আসে। তিনটা error সারাও (প্রতিটার
   নাম খাতায় লেখো)। দাগের লাইন হবে title-এর ঠিক সমান লম্বা।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l18/03-fix-three/heading.js, error-এর নাম: message লাইন পড়ো।
     - লাইন নম্বর দেখে সেই লাইন ঠিক করো, আবার চালাও।
     - তিনবার।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const title = "task manager";
const tasks = ["বাজার করা", "রান্না", "হিসাব মেলানো"];

console.log(title.toUppercase());
console.log("-".repeat(title.length - 20));
for (const t of tasks) {
  console.log(`- ${t}`);
}
console.log(`মোট ${task.length}টা কাজ`);
