/* ── Sapelume · l16/02-fix-call ──────────────────────────
   কাজ: রেসিপি না দিয়ে রান্না পাঠিয়ে দিল
   কী করবে: shout(list) সব লেখাকে চিৎকার বানাবে ("বাজার!"), applyToAll দিয়ে।
   কিন্তু চালালেই TypeError: fn is not a function। ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - npm run test:l16 চালিয়ে [l16/02-fix-call]-এর লাল লাইনের error পড়ো: fn
     আসলে কী? (শুধু node চালালে কিছু ছাপে না, কারণ shout কেউ ডাকেনি।)
     - callback পাঠানোর সময় bracket নয়।
     - npm run test:l16 চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l16
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function applyToAll(list, fn) {
  const result = [];
  for (const x of list) result.push(fn(x));
  return result;
}

function exclaim(s) {
  return s + "!";
}

function shout(list) {
  return applyToAll(list, exclaim());
}
