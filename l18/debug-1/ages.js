/* ── Sapelume · l18/debug-1 ──────────────────────────────
   কাজ: Debug 1: হারিয়ে যাওয়া বয়স
   কী করবে: ভুল বয়সগুলো বাদ দিয়ে গড় বের করার কথা, আর কোনটা বাদ পড়ল
   দেখানোর কথা। এখন বাদের খবর আসে না, আর গড় ভুল। Output হবে নিচের মতো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - খালি catch দেখলেই সন্দেহ।
     - যা ছোঁড়া হয়, সেটা কি আসল Error? e.message আছে?
     - গড়ে কয়জনকে দিয়ে ভাগ হচ্ছে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
function readAge(text) {
  const age = Number(text);
  if (!Number.isInteger(age)) throw "বয়স পূর্ণ সংখ্যা নয়";
  return age;
}

const inputs = ["25", "abc", "40"];
let sum = 0;
for (const t of inputs) {
  try {
    sum += readAge(t);
  } catch (e) {}
}
console.log("গড় বয়স:", sum / inputs.length);
