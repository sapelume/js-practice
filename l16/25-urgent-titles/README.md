# বাকি জরুরি কাজের নাম, সাজিয়ে

**কী করবে:** `urgentTitles(tasks)`: শেষ-না-হওয়া `high` কাজগুলোর title, বর্ণমালার ক্রমে; filter → map → toSorted শিকল, প্রতিটা dot আলাদা লাইনে।

**কোথায়:** VS Code, `js-practice/l16/25-urgent-titles/` folder, file `urgent.js`।

**কীভাবে:**
1. `return tasks`
2. `.filter(…)` `.map(…)` `.toSorted((a, b) => a.localeCompare(b))`
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `urgentTitles([{"id": 1, "title": "বাজার করা", "priority": "high", … "done": false, "due": "2026-12-10"}])` | `["গ্যাসের বিল","বাজার করা"]` |
| `urgentTitles([{"id": 2, "title": "রান্না", "priority": "medium", "done": true, "due": "2026-12-02"}])` | `[]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/25-urgent-titles/25-urgent-titles.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
