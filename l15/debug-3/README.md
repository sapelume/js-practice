# সব মিশিয়ে: save করতে গিয়ে আসল তালিকা নষ্ট

**কী করবে:** `prepareSave(tasks)` file-এ রাখার জন্য JSON লেখা দেবে, যেখানে শেষ হওয়া কাজের `doneAt` বাদ; আর `summaryFrom(text)` সেই লেখা থেকে `"2টা কাজ"` দেবে। কিন্তু `prepareSave` ডাকার পর আসল তালিকার কাজ থেকেও `doneAt` মুছে যায়, আর `summaryFrom` ভুল সংখ্যা দেয়। তিন রকম গোলমাল।

**কোথায়:** VS Code, `js-practice/l15/debug-3/` folder, file `save.js`।

**কীভাবে:**
1. ডাকার আগে আর পরে আসল তালিকা দেখো।
2. `summaryFrom`-এ text-এর length কী গোনে?

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `prepareSave(a)`, যেখানে `a = [{"id": 1, "title": "বাজার", "done": true, "doneAt": "10:00"}, … "title": "রান্না", "done": false}]` | ফেরত `"[{\"id\":1,\"title\":\"বাজার\",\"done\":true},{\"id\":2,\"title\":\"রান্না\",\"done\":false}]"`; তারপর `a` হয় `[{"id": 1, "title": "বাজার", "done": true, "doneAt": "10:00"}, {"id": 2, "title": "রান্না", "done": false}]` |
| `summaryFrom("[{\"id\":1},{\"id\":2}]")` | `"2টা কাজ"` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/debug-3/debug-3.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
