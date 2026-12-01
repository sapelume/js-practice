# চ্যালেঞ্জ: কাজের বাক্স বানাও

**কী করবে:** `makeTask(title, priority)`: নতুন object return করে `{ title, priority, done: false }`। priority না দিলে `"medium"`। title-এর আগে-পরের space বাদ।

**কোথায়:** VS Code, `js-practice/l15/04-make-task/` folder, file `maketask.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `makeTask("বাজার", "high")` | `{"title":"বাজার","priority":"high","done":false}` |
| `makeTask("  রান্না  ")` | `{"title":"রান্না","priority":"medium","done":false}` |
| `makeTask("হিসাব", "low")` | `{"title":"হিসাব","priority":"low","done":false}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/04-make-task/04-make-task.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
