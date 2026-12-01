/* ── Sapelume · l11/27-fix-or-trap ───────────────────────
   কাজ: "urgent"-ও পার হয়ে যায় কেন?
   কী করবে: যাচাই লেখা আছে, কিন্তু ভুল priority (urgent) দিলেও "যোগ হলো" আসে।
   ফাঁদটা খুঁজে ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - urgent দিয়ে চালাও।
     - newPriority === "low" || "medium"-এ "medium" নিজে কী? (Topic 3: truthy)
     - প্রতিটা তুলনা পুরো লেখো।
     - npm run test:l11 চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l11
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { input } = require("../../tools/input.js"); // বদলাবে না: test এখান দিয়ে নানা মান পাঠায় (require শিখবে Lesson 17-এ)
const newTitle = input("title", "বাজার থেকে মুরগি আনা");
const newPriority = input("priority", "high");

const title = newTitle.trim();

const validPriority = newPriority === "low" || "medium" || "high";

if (!validPriority) {
  console.error("priority হবে low, medium বা high");
  process.exit(1);
}

console.log(`যোগ হলো: ${title} (${newPriority})`);
