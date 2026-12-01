/* ── Sapelume · l13/07-fix-args ──────────────────────────
   কাজ: উল্টাপাল্টা ডেলিভারি নোট
   কী করবে: deliveryNote(name, area, boxes) ঠিক আছে। কিন্তু নিচের তিনটা ডাকে
   গোলমাল: একটায় ক্রম উল্টো, একটায় একটা argument কম, একটায় নাম ভুল।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, README-র সাথে মেলাও।
     - function-এর ভেতরে হাত দেবে না।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function deliveryNote(name, area, boxes) {
  console.log(`${name}, ${area}: ${boxes} বক্স`);
}

deliveryNote("মিরপুর", "নীলা", 2);
deliveryNote("সুমি", "ধানমন্ডি");
deliverynote("রাকিব", "উত্তরা", 3);
