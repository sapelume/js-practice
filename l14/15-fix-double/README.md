# দ্বিগুণ হয় না

**কী করবে:** `doubled(list)` সব value দ্বিগুণ করা **নতুন** তালিকা ফেরত দেওয়ার কথা; কিন্তু ফেরত আসে আগের মতোই। আসল তালিকা বদলাবে না।

**কোথায়:** VS Code, `js-practice/l14/15-fix-double/` folder, file `double.js`।

**কীভাবে:**
1. `doubled([1, 2])` ডেকে দেখো।
2. `for…of`-এর কৌটা বদলালে কী হয়?
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `doubled([1, 2, 3])` | `[2,4,6]` |
| `doubled([])` | `[]` |
| `(() => { const a = [5]; doubled(a); return a[0]; })()` | `5` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/15-fix-double/15-fix-double.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
