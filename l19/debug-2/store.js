/* ── Sapelume · l19/debug-2 ──────────────────────────────
   কাজ: Debug 2: খাতার তিন ভুল
   কী করবে: save করা file সাজানো থাকে না (সব এক লাইনে); load নেই এমন file-এ
   [] দেয় না, error দেয়; আর count সবসময় ভুল। তিনটা ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - JSON.stringify(x, ?, 2): মাঝের জিনিসটা কী?
     - file না থাকার খবর error-এর কোন ঘরে? name না code?
     - readFile-এ encoding আছে?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { readFile, writeFile } = require("node:fs/promises");

async function save(file, tasks) {
  await writeFile(file, JSON.stringify(tasks, 2));
}

async function load(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.name === "ENOENT") return [];
    throw error;
  }
}

async function count(file) {
  try {
    const text = await readFile(file);
    return text.split("\n").filter((l) => l.includes("\"title\"")).length;
  } catch (error) {
    if (error.code === "ENOENT") return 0;
    throw error;
  }
}

module.exports = { save, load, count };
