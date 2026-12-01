/* ── Sapelume · l19/debug-3 ──────────────────────────────
   কাজ: Debug 3: দামের তালিকা
   কী করবে: prices(ids): প্রতিটা পণ্যের দাম, id-এর ক্রমে, একসাথে আনা; না
   থাকলে পুরোটা ব্যর্থ (product <id> পাওয়া যায়নি)।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - map-এর arrow-এ second bracket থাকলে return লাগে।
     - res.ok দেখা হচ্ছে?
     - res.json না res.json()?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const API = "https://jsonplaceholder.typicode.com";

async function getProduct(id) {
  const res = await fetch(`${API}/products/${id}`);
  return await res.json;
}

async function prices(ids) {
  const products = await Promise.all(
    ids.map((id) => {
      getProduct(id);
    }),
  );
  return products.map((p) => p?.price);
}

module.exports = { prices };
