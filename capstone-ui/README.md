# রিনার Task Board (M1 capstone-এর তৈরি UI)

এই folder-এ একটা তৈরি browser UI আছে। এর HTML, CSS আর বোতাম সব আগে থেকেই বানানো। কিন্তু task যোগ করা, তালিকা, শেষ চিহ্ন, বদল, মোছা আর হিসাব চলে **তোমার লেখা `TaskManager` class দিয়ে**। তুমি যত method লিখবে, UI তত বেশি কাজ করবে।

এখানে নম্বর নেই। Capstone-এর নম্বর আসে CLI-এর hidden test থেকে। তবে UI-তে নিজের logic চলতে দেখলে ভুল তাড়াতাড়ি চোখে পড়ে, আর repo-টা দেখাতেও ভালো লাগে।

## কীভাবে চালাবে
1. এই `capstone-ui` folder-টা copy করে `task-manager`-এর মূল folder-এ রাখো, নাম দাও `ui`। মূল folder-এ এখন `src/` আর `ui/` পাশাপাশি থাকবে।
   Git Bash-এ, `task-manager` folder থেকে:
   ```bash
   cp -r ~/Documents/js-practice/capstone-ui ./ui
   ```
2. VS Code-এ `task-manager` folder খোলো। তারপর `ui/index.html`-এ right-click করে **Open with Live Server** বেছে নাও (L20-এ শিখেছ)।
3. Browser-এ ঠিকানা হবে `http://127.0.0.1:5500/ui/index.html`।

> `file://` দিয়ে সরাসরি খুললে চলবে না, কারণ module script শুধু server-এর মাধ্যমে চলে।

## UI-এর চুক্তি
`src/task-manager.js` থেকে `export class TaskManager` থাকতে হবে, আর তাতে এই method-গুলো:

| Method | কী নেয় | কী ফেরত দেয় |
|---|---|---|
| `new TaskManager(tasks)` | আগের task-এর array (না দিলে খালি) | |
| `add(title, { priority, due })` | title, আর ঐচ্ছিক priority ও due | নতুন task |
| `list({ status, priority, sort })` | `status`: `all`/`open`/`done`; `sort`: `created`/`due`/`priority` | task-এর array |
| `done(id)` | id (সংখ্যা) | task |
| `edit(id, { title, priority, due })` | শুধু যা বদলাবে | task |
| `remove(id)` | id | মোছা task |
| `stats(today)` | আজকের তারিখ: `"YYYY-MM-DD"` লেখা (L21-এর মতো) বা `Date`, দুটোই চলে | `{ total, done, open, percent, overdue }` |
| `all()` | কিছু না | সব task-এর array (save করার জন্য) |

ভুল input পেলে method-টা `throw` করবে (যেমন `ValidationError`)। UI তখন error-এর `message` লাল করে নিচে দেখাবে।

উপরের **চুক্তি check** বোতাম দেখায় কোন method এখনো নেই।

## আটকে গেলে
- **"`src/task-manager.js` খোলা গেল না"**: হয় Live Server দিয়ে খোলোনি, নয়তো `ui` আর `src` পাশাপাশি নেই। আরেকটা কারণ হতে পারে task-manager.js-এ `node:fs` import। File-এ রাখার code `storage.js`-এ রাখো, কারণ browser-এ `node:` চলে না।
- **কোনো বোতাম চাপলে "method লাগবে"**: ওই method-টা এখনো লেখোনি, বা নাম আলাদা দিয়েছ।
- **CLI-এর data দেখতে চাইলে**: নিচের **tasks.json খোলো** বোতাম চাপো। UI-এর data browser-এই থাকে (localStorage), তোমার `tasks.json`-এ সরাসরি লেখে না।
