# শেষ করা যায় না, অথচ error নেই

**কী করবে:** `completeById(tasks, id)` সেই কাজের `done` `true` করে `"শেষ: বাজার করা"` দেবে; না পেলে `"এমন কাজ নেই"`। দুটো গোলমাল আছে।

**কোথায়:** VS Code, `js-practice/l15/debug-1/` folder, file `tasks.js`।

**কীভাবে:**
1. `completeById(tasks, 1)` ডেকে তালিকা দেখো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `completeById(a, 1)`, যেখানে `a = [{"id": 1, "title": "বাজার করা", "priority": "high", "done": false}, … "priority": "medium", "done": true}]` | ফেরত `"শেষ: বাজার করা"`; তারপর `a` হয় `[{"id": 1, "title": "বাজার করা", "priority": "high", "done": true}, … "priority": "medium", "done": true}]` |
| `completeById(a, 5)`, যেখানে `a = [{"id": 1, "title": "বাজার করা", "priority": "high", "done": false}]` | ফেরত `"এমন কাজ নেই"`; তারপর `a` হয় `[{"id": 1, "title": "বাজার করা", "priority": "high", "done": false}]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/debug-1/debug-1.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
