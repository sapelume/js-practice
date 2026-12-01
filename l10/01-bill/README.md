# করিম ভাইয়ের বিল

**কী করবে:** 3 বক্স, প্রতিটা 120 টাকা। গুণ করে বিল দেখাও।

**কোথায়:** VS Code, `js-practice/l10/01-bill/` folder, file `bill.js`।

**কীভাবে:**
1. `const pricePerBox = 120;` আর `const boxes = 3;`
2. `const total = pricePerBox * boxes;`
3. `console.log("করিম ভাইয়ের বিল:", total, "টাকা");`
4. `node l10/01-bill/bill.js` চালাও, তারপর `npm run test:l10`। বাকি কাজের লাল ✖ এখন থাকবেই; শুধু `[l10/01-bill]` লাইন দেখো।

**ঠিক হলে:**
```text
করিম ভাইয়ের বিল: 360 টাকা
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/01-bill/01-bill.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
