# তিন item, পয়সায় হিসাব

**কী করবে:** মুরগি ভাত 120 টাকা, সালাদ 10.50, চাটনি 20.75। পয়সায় রেখে যোগ করো, শেষে টাকায় দেখাও।

**কোথায়:** VS Code, `js-practice/l10/25-paisa/` folder, file `paisa.js`।

**কীভাবে:**
1. `const ricePaisa = 12000;` `const saladPaisa = 1050;` `const chutneyPaisa = 2075;`
2. তিনটা যোগ করে `const totalPaisa = …;`
3. দেখাও: `` `মোট: ${(totalPaisa / 100).toFixed(2)} টাকা` ``
4. `node l10/25-paisa/paisa.js` চালাও, তারপর `npm run test:l10`।

**ঠিক হলে:**
```text
মোট: 151.25 টাকা
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/25-paisa/25-paisa.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
