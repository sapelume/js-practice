/* ── Sapelume · l18/26-fix-transfer ──────────────────────
   কাজ: হাওয়া হয়ে যাওয়া টাকা
   কী করবে: ভুল ঠিকানায় পাঠাতে গেলে error আসে ঠিকই, কিন্তু রিনার টাকা কমে
   যায়। যাচাই আগে, বদল পরে, যাতে ভুলে কোনো account না বদলায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - বদলের লাইন (-=, +=) সব যাচাইয়ের নিচে নামাও।
     - from-এর জন্যও "account নেই" যাচাই লাগবে।
     - ব্যালান্সের যাচাই: কাটার আগে, accounts[from] < amount।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

const accounts = { রিনা: 1000, মা: 200 };

function transfer(from, to, amount) {
  accounts[from] -= amount;
  if (!(to in accounts)) throw new ValidationError(`${to} নামে কোনো account নেই`);
  if (!(amount > 0)) throw new ValidationError("টাকার পরিমাণ 0-এর বেশি হতে হবে");
  if (accounts[from] < 0) throw new ValidationError(`${from}-এর ব্যালান্স কম`);
  accounts[to] += amount;
}
