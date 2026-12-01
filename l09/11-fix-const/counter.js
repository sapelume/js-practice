/* ── Sapelume · l09/11-fix-const ─────────────────────────
   কাজ: বদলাতে-না-পারা counter
   কী করবে: রাফির counter চালালেই error। ঠিক করো, যাতে সব লাইন আসে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, error-এর ধরন আর লাইন পড়ো।
     - কোন variable-এর value বদলাতে হয়? সেটার বানানোর ধরন ঠিক করো।
     - চালাও, test।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l09
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const delivered = 1;
console.log("ডেলিভারি:", delivered);
delivered = delivered + 1;
console.log("ডেলিভারি:", delivered);
delivered = delivered + 1;
console.log("ডেলিভারি:", delivered);
