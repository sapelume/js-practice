# কাজ শেষ, সময় লেখো

**কী করবে:** `completeTask(task, time)`: task-এর `done` `true` করে, নতুন ঘর `doneAt`-এ `time` বসায়, আর task-টাই return করে।

**কোথায়:** VS Code, `js-practice/l15/05-complete/` folder, file `complete.js`।

**কীভাবে:**
1. `task.done = true;`
2. `task.doneAt = time;` (ঘর আগে না থাকলেও বসে যায়)।
3. `return task;`, তারপর test চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `completeTask(a, "10:00")`, যেখানে `a = {"title": "বাজার", "done": false}` | ফেরত `{"title": "বাজার", "done": true, "doneAt": "10:00"}`; তারপর `a` হয় `{"title": "বাজার", "done": true, "doneAt": "10:00"}` |
| `completeTask(a, "13:30")`, যেখানে `a = {"title": "রান্না", "done": true}` | ফেরত `{"title": "রান্না", "done": true, "doneAt": "13:30"}`; তারপর `a` হয় `{"title": "রান্না", "done": true, "doneAt": "13:30"}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/05-complete/05-complete.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
