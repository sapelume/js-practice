/* ── Sapelume · l21/22-fix-ai ────────────────────────────
   কাজ: এবার AI-এর code সারাও
   কী করবে: 21-এর uniqueTags-এর AI version সারাও, যাতে নিচের টেবিল মেলে।
   তোমার 21-এর test এখানে কপি করে চালিয়ে দেখতে পারো (tags-tests.js)।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - split(" ") চিহ্ন লাগা tag ধরতে পারে না। এই pattern হুবহু কপি করো (regex
     এখন শেখার দরকার নেই): text.match(/#[\p{L}\p{M}\p{N}_]+/gu)। মানে: #-এর পরে
     - match কিছু না পেলে null: ?? []।
     - ছোট হাতে করো, তারপর একবার করে রাখো, ক্রম ঠিক রেখে (Hint: [...new
     Set(list)] একই জিনিস একবার রাখে, ক্রম বদলায় না)।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// AI লিখেছে (দেখতে ঠিক!): title থেকে #tag-গুলো, ছোট হাতে, একবার করে, যে ক্রমে এসেছে
function uniqueTags(text) {
  const tags = text.split(" ").filter((w) => w.startsWith("#"));
  return [...new Set(tags)];
}

module.exports = { uniqueTags };
