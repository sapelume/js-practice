# কোন কাজ দেরি হচ্ছে

**কী করবে:** `overdue(tasks, today)`: যে কাজ শেষ হয়নি আর `due` তারিখ `today`-এর **আগে**, তাদের title-এর array। (একই ISO আকারের লেখা `<` দিয়েও তুলনা করা যায়, কিন্তু এখানে `new Date` দিয়ে করো।)

**কোথায়:** VS Code, `js-practice/l16/30-overdue/` folder, file `overdue.js`।

**কীভাবে:**
1. `.filter((t) => !t.done && new Date(t.due) < new Date(today))`
2. `.map((t) => t.title)`
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `overdue([{"id": 1, "title": "বাজার করা", "priority": "high", … "due": "2026-12-10"}], "2026-12-06")` | `["বাজার করা","হিসাব মেলানো"]` |
| `overdue([{"id": 1, "title": "বাজার করা", "priority": "high", … "due": "2026-12-10"}], "2026-12-01")` | `[]` |
| `overdue([{"id": 1, "title": "বাজার করা", "priority": "high", … "due": "2026-12-10"}], "2026-12-31")` | `["বাজার করা","হিসাব মেলানো","গ্যাসের বিল"]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/30-overdue/30-overdue.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
