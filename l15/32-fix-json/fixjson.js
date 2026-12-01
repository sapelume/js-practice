/* ── Sapelume · l15/32-fix-json ──────────────────────────
   কাজ: ভাঙা JSON সারাও
   কী করবে: text-এ রিনার একটা task JSON হিসেবে লেখা, কিন্তু JSON.parse চালালে
   SyntaxError। লেখাটা (text) ঠিক করো, যাতে loadTask() কাজ করে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, error-এর অবস্থান পড়ো।
     - key আর লেখা double quote-এ; শেষে বাড়তি comma নয়।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l15
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const text = `{ title: "বাজার", 'done': false, "priority": "high", }`;

function loadTask() {
  return JSON.parse(text);
}
