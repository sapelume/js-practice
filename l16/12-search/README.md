# চ্যালেঞ্জ: শব্দ দিয়ে খোঁজা

**কী করবে:** `search(tasks, word)`: যেসব কাজের title-এ `word` আছে (আগে-পরের space বাদ, ইংরেজি হলে বড়-ছোট হাত মানবে না), সেগুলোর title-এর array। word খালি হলে সব title।

**কোথায়:** VS Code, `js-practice/l16/12-search/` folder, file `search.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `search([{"title": "Bazar list"}, {"title": "রান্না"}, {"title": "bazar bill"}], " BAZAR ")` | `["Bazar list","bazar bill"]` |
| `search([{"id": 1, "title": "বাজার করা", "priority": "high", "done": false, … "due": "2026-12-10"}], "বিল")` | `["গ্যাসের বিল"]` |
| `search([{"id": 1, "title": "বাজার করা", "priority": "high", "done": false, … "due": "2026-12-02"}], "  ")` | `["বাজার করা","রান্না"]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/12-search/12-search.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
