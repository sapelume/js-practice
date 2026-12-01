# চ্যালেঞ্জ: জরুরি আগে, তারপর নামে

**কী করবে:** `byPriority(tasks)`: high → medium → low ক্রমে সাজানো নতুন array; একই priority হলে title অনুযায়ী (`localeCompare`)। return করো শুধু title-এর array।

**কোথায়:** VS Code, `js-practice/l16/24-by-priority/` folder, file `bypriority.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `byPriority([{"id": 1, "title": "বাজার করা", "priority": "high", … "done": false, "due": "2026-12-10"}])` | `["গ্যাসের বিল","বাজার করা","রান্না","হিসাব মেলানো"]` |
| `byPriority([{"title": "খ", "priority": "low"}, {"title": "ক", "priority": "low"}, {"title": "গ", "priority": "high"}])` | `["গ","ক","খ"]` |
| `byPriority(a)`, যেখানে `a = [{"id": 3, "title": "হিসাব মেলানো", "priority": "low", "done": false, … "done": false, "due": "2026-12-01"}]` | ফেরত `["বাজার করা", "হিসাব মেলানো"]`; তারপর `a` হয় `[{"id": 3, "title": "হিসাব মেলানো", "priority": "low", "done": false, … "done": false, "due": "2026-12-01"}]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/24-by-priority/24-by-priority.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
