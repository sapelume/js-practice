# সব মিশিয়ে: ডিসেম্বরের হিসাব জানুয়ারিতে চলে যায়

**কী করবে:** `monthTotal(orders, year, month)` সেই মাসের (`month`: 1 = জানুয়ারি … 12 = ডিসেম্বর) অর্ডারের মোট `qty × price` দেবে। কিন্তু ডিসেম্বর চাইলে কিছুই আসে না, অন্য মাসে ভুল মাসের যোগ, আর কোনো অর্ডার না থাকলে TypeError। তিনটা গোলমাল।

**কোথায়:** VS Code, `js-practice/l16/debug-3/` folder, file `monthly.js`।

**কীভাবে:**
1. `new Date("2026-12-05").getMonth()` কত?
2. reduce-এর শুরুর value?

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `monthTotal([{"date": "2026-12-05", "qty": 2, "price": 100}, {"date": "2026-11-30", "qty": 1, "price": 50}, {"date": "2026-12-20", "qty": 1, "price": 70}], 2026, 12)` | `270` |
| `monthTotal([{"date": "2026-11-30", "qty": 1, "price": 50}], 2026, 11)` | `50` |
| `monthTotal([], 2026, 12)` | `0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/debug-3/debug-3.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
