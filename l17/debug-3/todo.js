/* ── Sapelume · l17/debug-3 ──────────────────────────────
   কাজ: Debug 3: command-এর গোলমাল
   কী করবে: todo.js add বাজার করা --urgent চালালে title আসে ভুল, আর urgent
   ধরা পড়ে না; done 2 কোনো কাজ খুঁজে পায় না। ঠিক করো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - console.log(process.argv) দিয়ে দেখো।
     - Flag আলাদা করো: title-এ --urgent যেন না ঢোকে।
     - id-এর সাথে মেলানোর আগে type।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const todos = [
  { id: 1, title: "রান্না", urgent: false, done: false },
  { id: 2, title: "বিল দেওয়া", urgent: true, done: false },
];
const [command, ...rest] = process.argv.slice(1);

if (command === "add") {
  const urgent = rest.includes("urgent");
  const title = rest.join(" ");
  console.log(`যোগ হলো: ${title}${urgent ? " (জরুরি)" : ""}`);
} else if (command === "done") {
  const todo = todos.find((t) => t.id === rest[0]);
  console.log(todo ? `শেষ: ${todo.title}` : "খুঁজে পাইনি");
}
