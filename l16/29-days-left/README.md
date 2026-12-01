# আর কত দিন বাকি?

**কী করবে:** `daysLeft(due, today)`: দুটোই `"2026-12-10"` আকারের লেখা; `due` থেকে `today` কত দিন দূরে, পূর্ণ সংখ্যায় (`Math.round`)। পেরিয়ে গেলে মাইনাস। আজকের তারিখ parameter-এ, যাতে test প্রতিদিন একই থাকে।

**কোথায়:** VS Code, `js-practice/l16/29-days-left/` folder, file `daysleft.js`।

**কীভাবে:**
1. `const DAY = 1000 * 60 * 60 * 24;`
2. `(new Date(due) - new Date(today)) / DAY`
3. `Math.round`। `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `daysLeft("2026-12-10", "2026-12-01")` | `9` |
| `daysLeft("2026-12-01", "2026-12-01")` | `0` |
| `daysLeft("2026-11-28", "2026-12-01")` | `-3` |
| `daysLeft("2027-01-01", "2026-12-31")` | `1` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/29-days-left/29-days-left.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
