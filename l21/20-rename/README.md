# চ্যালেঞ্জ: নাম দিয়ে বোঝাও

**কী করবে:** `names.js` চলে, কিন্তু কেউ বোঝে না। task-এর তালিকা (`{ title, priority, done }`) থেকে কাজ করে। ভালো নাম দাও: function `openTitlesByPriority(tasks, priority)`, ফল `{ count, titles }`; ভেতরের সব variable অর্থবহ (এক অক্ষরের নাম নয়)। একটাও comment লাগবে না।

**কোথায়:** VS Code, `js-practice/l21/20-rename/` folder, file `names.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| নমুনায় high | `{"count":2,"titles":["বাজার","ওষুধ"]}` |
| `openTitlesByPriority([], "low")` | `{"count":0,"titles":[]}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/20-rename/20-rename.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
