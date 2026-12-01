/* ── Sapelume · l17/02-fix-new ───────────────────────────
   কাজ: new ছাড়া ছাঁচ
   কী করবে: চালালেই TypeError। ঠিক করো, যাতে তিনটা কাজের title আর done
   দেখায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l17/02-fix-new/tasks.js চালিয়ে error-এর প্রথম লাইন পড়ো।
     - যেখানে ছাঁচ থেকে object বানানো হচ্ছে, সেখানে কী নেই?
     - ঠিক করে আবার চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class Task {
  constructor(title) {
    this.title = title;
    this.done = false;
  }
}

const a = Task("বাজার করা");
const b = Task("রান্না");
const c = new Task("হিসাব মেলানো");
c.done = true;

for (const t of [a, b, c]) {
  console.log(t.title, t.done);
}
