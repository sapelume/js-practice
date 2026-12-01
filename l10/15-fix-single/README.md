# Error নেই, তবুও ভুল

**কী করবে:** এই code-এ কোনো error আসে না, কিন্তু উত্তরগুলো `true`/`false` না হয়ে `0`/`1` আসছে। কেন? সারাও।

**কোথায়:** VS Code, `js-practice/l10/15-fix-single/` folder, file `single.js`।

**কীভাবে:**
1. `node l10/15-fix-single/single.js` চালাও, output দেখো।
2. চিহ্নগুলো জোড়ায় আছে কি না দেখো (`&&`, `||`)।
3. ঠিক করো, test।

**ঠিক হলে:**
```text
অর্ডার নেব: true
ছুটি: false
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/15-fix-single/15-fix-single.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
