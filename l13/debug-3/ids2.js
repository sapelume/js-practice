/* ── Sapelume · l13/debug-3 ──────────────────────────────
   কাজ: সব মিশিয়ে: নম্বর আর হিসাব গুলিয়ে যায়
   কী করবে: অর্ডার আর task-এর নম্বর একই গোনা ভাগ করছে, আর bill চুপচাপ বাইরের
   count বদলায়।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - ছোট করে ডেকে দেখো: কোন কৌটা কে বদলাচ্ছে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
let count = 0;

function makeIdGenerator(prefix) {
  return () => {
    count++;
    return `${prefix}-${count}`;
  };
}

const nextOrder = makeIdGenerator("ORD");
const nextTask = makeIdGenerator("T");

function bill(boxes) {
  count = boxes * 120;
  return count;
}
