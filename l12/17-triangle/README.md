# তারার ত্রিভুজ

**কী করবে:** `rows` সারির ত্রিভুজ: প্রথম সারিতে 1টা `*`, দ্বিতীয়তে 2টা … । Nested loop দিয়ে (`repeat` নয়)।

**কোথায়:** VS Code, `js-practice/l12/17-triangle/` folder, file `triangle.js`।

**কীভাবে:**
1. বাইরের loop সারি, ভেতরে প্রথমে `let line = "";`
2. ভেতরের loop `col <= row` পর্যন্ত, `line += "*"`।
3. ভেতরের loop-এর পরে `console.log(line)`। Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `rows = 4` | `*` / `**` / `***` / `****` |
| `rows = 1` | `*` |
| `rows = 6` | `*` / `**` / `***` / `****` / `*****` / `******` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/17-triangle/17-triangle.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
