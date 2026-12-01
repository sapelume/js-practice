# বদল মিশিয়ে নতুন কাজ

**কী করবে:** `withChanges(task, changes)`: task-এর সব ঘর আর `changes`-এর ঘর মিশিয়ে **নতুন** object; একই ঘর হলে `changes`-এরটা জেতে। আসল task বদলাবে না।

**কোথায়:** VS Code, `js-practice/l15/22-changes/` folder, file `changes.js`।

**কীভাবে:**
1. `{ ...task, ...changes }`
2. ক্রম মনে রাখো: পরে যে আসে, সে জেতে।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `withChanges({"id": 1, "title": "বাজার করা", "priority": "high", "done": false}, {"done": true})` | `{"id":1,"title":"বাজার করা","priority":"high","done":true}` |
| `withChanges({"id": 2, "title": "রান্না", "priority": "medium", "done": true}, {"priority": "high", "title": "দুপুরের রান্না"})` | `{"id":2,"title":"দুপুরের রান্না","priority":"high","done":true}` |
| `withChanges(a, {"done": true})`, যেখানে `a = {"id": 1, "title": "বাজার করা", "priority": "high", "done": false}` | ফেরত `{"id": 1, "title": "বাজার করা", "priority": "high", "done": true}`; তারপর `a` হয় `{"id": 1, "title": "বাজার করা", "priority": "high", "done": false}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/22-changes/22-changes.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
