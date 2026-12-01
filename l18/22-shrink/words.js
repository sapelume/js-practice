/* ── Sapelume · l18/22-shrink ────────────────────────────
   কাজ: সমস্যা ছোট করো
   কী করবে: wordCount কিছু লেখায় ঠিক, কিছুতে ভুল। নমুনা থেকে সবচেয়ে ছোট ভুল
   লেখা খুঁজে বের করো (যেমন দুটো শব্দ, মাঝে দুটো space), তারপর ঠিক করো। খালি
   লেখায় 0।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - প্রতিটা নমুনার পাশে আশা করা সংখ্যা লেখো; কোনগুলো মেলে না?
     - ভুলগুলো ছোট করতে থাকো, যতক্ষণ না দুই-তিন অক্ষরে নামে।
     - split(" ") কী দেয়? console.log করে দেখো।
     - ঠিক করো: trim(), split(/\s+/), খালি বাদ।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function wordCount(text) {
  return text.split(" ").length;
}

console.log(wordCount("আজ বাজারে যাব"));
console.log(wordCount("আজ  বাজারে   যাব"));
console.log(wordCount(" রান্না শেষ "));
console.log(wordCount(""));
