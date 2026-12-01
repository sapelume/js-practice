/* ── Sapelume · l18/debug-3 ──────────────────────────────
   কাজ: Debug 3: দোকানের বিক্রি
   কী করবে: node sell.js <পণ্য> <পরিমাণ>। এখন নেই এমন পণ্যে "বিক্রি হলো, বাকি
   NaN" আসে, ভুলের খবর stdout-এ যায়, আর exit code সবসময় 0।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - কোন লাইন মজুদ বদলায়? যাচাইয়ের আগে না পরে?
     - ভুলের খবর কোন পথে যাওয়ার কথা?
     - echo $? দিয়ে exit code দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

const stock = { চাল: 20, ডাল: 5 };
const [name, qtyText] = process.argv.slice(2);
const qty = Number(qtyText);

stock[name] -= qty;
if (!(name in stock)) {
  console.log(`${name} মজুদে নেই`);
} else if (!(qty > 0)) {
  console.log("পরিমাণ ভুল");
} else if (stock[name] < 0) {
  console.log("মজুদ কম");
} else {
  console.log(`বিক্রি হলো, বাকি ${stock[name]}`);
}
