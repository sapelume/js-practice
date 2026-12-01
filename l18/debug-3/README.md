# Debug 3: দোকানের বিক্রি

**কী করবে:** `node sell.js <পণ্য> <পরিমাণ>`। এখন নেই এমন পণ্যে "বিক্রি হলো, বাকি NaN" আসে, ভুলের খবর stdout-এ যায়, আর exit code সবসময় 0। ঠিক করো: আগে যাচাই, ভুলে `console.error` আর exit code 1, message নিচের মতো।

**কোথায়:** VS Code, `js-practice/l18/debug-3/` folder, file `sell.js`।

**কীভাবে:**
1. কোন লাইন মজুদ বদলায়? যাচাইয়ের আগে না পরে?
2. ভুলের খবর কোন পথে যাওয়ার কথা?
3. `echo $?` দিয়ে exit code দেখো।
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | stdout (`console.log`) | stderr (`console.error`) | exit code |
|---|---|---|---|
| `node l18/debug-3/sell.js চাল 5` | `বিক্রি হলো, বাকি 15` | (কিছু না) | 0 |
| `node l18/debug-3/sell.js ডাল 5` | `বিক্রি হলো, বাকি 0` | (কিছু না) | 0 |
| `node l18/debug-3/sell.js ডাল 9` | (কিছু না) | `মজুদ কম: ডাল বাকি 5` | 1 |
| `node l18/debug-3/sell.js তেল 1` | (কিছু না) | `তেল মজুদে নেই` | 1 |
| `node l18/debug-3/sell.js চাল abc` | (কিছু না) | `পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম abc` | 1 |
| `node l18/debug-3/sell.js চাল 0` | (কিছু না) | `পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম 0` | 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/debug-3/debug-3.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
