/* ── Sapelume · l19/06-fix-error-first ───────────────────
   কাজ: error-first ভুলে গেলে
   কী করবে: node show.js 9 চালালে TypeError। দুটো ভুল: callback-এর জিনিসগুলোর
   ক্রম, আর error দেখা। ঠিক করো (output 05-এর মতো)।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - db.js-এ callback-কে কী ক্রমে ডাকা হয়?
     - প্রথম লাইনে error দেখো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { getUser } = require("./db.js");

const id = Number(process.argv[2]);
getUser(id, (user, error) => {
  console.log(`নাম: ${user.name}`);
});
