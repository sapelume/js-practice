/* ── Sapelume · l18/14-fix-not-found ─────────────────────
   কাজ: NotFoundError সারাও
   কী করবে: id 7 না থাকলে লেখা আসার কথা NotFoundError: id 7, এমন task নেই (id
   7)। এখন অন্য কিছু আসে। ঠিক করো (দুটো ভুল, দুটোই class-এ)।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও; কোন error-এর নাম আসছে?
     - Lesson 17: ছেলের constructor-এ this-এর আগে কী?
     - ঠিক করার পর নাম আসে শুধু Error। কেন?
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l18
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class NotFoundError extends Error {
  constructor(id) {
    this.id = id;
    super(`id ${id}, এমন task নেই`);
  }
}

const tasks = [
  { id: 1, title: "বাজার করা" },
  { id: 2, title: "রান্না" },
];

function findTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new NotFoundError(id);
  return task;
}

for (const id of [2, 7]) {
  try {
    console.log(findTask(id).title);
  } catch (e) {
    console.log(`${e.name}: ${e.message} (id ${e.id})`);
  }
}
