# বিলে 10.5020 টাকা!

**কী করবে:** বিলে অদ্ভুত লেখা আসছে। `toFixed` কোথায় বসেছে দেখো; হিসাব আগে, `toFixed` শেষে।

**কোথায়:** VS Code, `js-practice/l10/27-fix-tofixed/` folder, file `fixed.js`।

**কীভাবে:**
1. `node l10/27-fix-tofixed/fixed.js` চালাও, দেখো কী আসে।
2. কেন `+` জুড়ে দিচ্ছে? (Topic 6)
3. হিসাব পয়সায় করো, `toFixed` শুধু দেখানোর সময়।
4. Test।

**ঠিক হলে:**
```text
বিল: 30.50 টাকা
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/27-fix-tofixed/27-fix-tofixed.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
