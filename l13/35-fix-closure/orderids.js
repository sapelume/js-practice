/* ── Sapelume · l13/35-fix-closure ───────────────────────
   কাজ: সব অর্ডারের নম্বর 1!
   কী করবে: রিনার অর্ডার নম্বর সবসময় ORD-1 আসে। দুটো গোলমাল (একটা কারখানার
   ভেতরে, একটা নিচে ডাকার জায়গায়)। ঠিক হলে দেখাবে ORD-1, ORD-2, ORD-3।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও।
     - let count = 0 কোন function-এর ভেতরে?
     - কারখানা কয়বার ডাকা হচ্ছে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function makeIdGenerator(prefix) {
  return () => {
    let count = 0;
    count++;
    return `${prefix}-${count}`;
  };
}

console.log(makeIdGenerator("ORD")());
console.log(makeIdGenerator("ORD")());
console.log(makeIdGenerator("ORD")());
