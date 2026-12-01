# ভুলের খবর ঠিক পথে

**কী করবে:** `node price.js <পরিমাণ> <দাম>` দেখায় `মোট: <n> টাকা`। ভুলে কিছুই stdout-এ নয়: message `console.error` দিয়ে, আর `process.exitCode = 1`। message:

- দুটোর কোনোটা নেই: `ব্যবহার: node price.js <পরিমাণ> <দাম>`
- পরিমাণ: `পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম <লেখা>`
- দাম: `দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম <লেখা>`

**কোথায়:** VS Code, `js-practice/l18/27-cli-price/` folder, file `price.js`।

**কীভাবে:**
1. `ValidationError` class দেওয়া আছে।
2. `main(args)`: যাচাই করে লেখাটা return করে, ভুলে throw।
3. নিচে `try { console.log(main(process.argv.slice(2))); } catch (e) { … }`।
4. catch-এ: ValidationError হলে `console.error(e.message); process.exitCode = 1;`, নইলে `throw e;`।
5. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | stdout (`console.log`) | stderr (`console.error`) | exit code |
|---|---|---|---|
| `node l18/27-cli-price/price.js 3 120` | `মোট: 360 টাকা` | (কিছু না) | 0 |
| `node l18/27-cli-price/price.js 12 12.5` | `মোট: 150 টাকা` | (কিছু না) | 0 |
| `node l18/27-cli-price/price.js 3` | (কিছু না) | `ব্যবহার: node price.js <পরিমাণ> <দাম>` | 1 |
| `node l18/27-cli-price/price.js` | (কিছু না) | `ব্যবহার: node price.js <পরিমাণ> <দাম>` | 1 |
| `node l18/27-cli-price/price.js abc 120` | (কিছু না) | `পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম abc` | 1 |
| `node l18/27-cli-price/price.js 2.5 10` | (কিছু না) | `পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম 2.5` | 1 |
| `node l18/27-cli-price/price.js 3 -5` | (কিছু না) | `দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম -5` | 1 |
| `node l18/27-cli-price/price.js 3 দাম` | (কিছু না) | `দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম দাম` | 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/27-cli-price/27-cli-price.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
