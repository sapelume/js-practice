# লেখা থেকে বিল

**কী করবে:** বক্সের সংখ্যা আর দাম দুটোই লেখা হয়ে এসেছে। সংখ্যা বানিয়ে বিল দেখাও।

**কোথায়:** VS Code, `js-practice/l10/22-text-bill/` folder, file `textbill.js`।

**কীভাবে:**
1. `const qtyText = "7";` `const priceText = "120";`
2. দুটোকেই `Number()` দিয়ে বদলাও, নতুন কৌটায় রাখো।
3. গুণ করে `বিল: 840 টাকা` দেখাও (template literal)।
4. Test।

**ঠিক হলে:**
```text
বিল: 840 টাকা
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/22-text-bill/22-text-bill.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
