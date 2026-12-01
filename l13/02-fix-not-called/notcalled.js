/* ── Sapelume · l13/02-fix-not-called ────────────────────
   কাজ: কিছুই দেখায় না!
   কী করবে: এই file চালালে কিছুই আসে না, error-ও না। দুটো গোলমাল খুঁজে ঠিক
   করো (function-এর ভেতরে কিছু বদলাতে হবে না)।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - node l13/02-fix-not-called/notcalled.js চালাও। কী আসে?
     - function কি ডাকা হয়েছে? ঠিকমতো?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l13
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function greetShop() {
  console.log("স্বাগতম, রিনার টিফিনে");
}

function showHours() {
  console.log("খোলা: সকাল 9টা – রাত 9টা");
}

greetShop;
