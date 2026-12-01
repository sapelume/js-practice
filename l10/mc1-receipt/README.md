# Mini code: সুমি আপার রসিদ

**কী করবে:** পয়সায় হিসাব করে template literal দিয়ে পাঁচ লাইনের রসিদ বানাও।

**কোথায়:** VS Code, `js-practice/l10/mc1-receipt/` folder, file `receipt.js`।

**কীভাবে:**
1. দোকানের নাম (`"রিনার রান্নাঘর"`) আর customer (`"সুমি আপা"`) `const`-এ।
2. দাম পয়সায়: `const ricePaisa = 12000;` `const saladPaisa = 1050;`; পরিমাণ: মুরগি ভাত 2, সালাদ 1।
3. প্রতি লাইনের দাম আর মোট পয়সায় হিসাব করো।
4. দেখানোর সময় `/ 100` আর `.toFixed(2)`।

**ঠিক হলে:**
```text
রিনার রান্নাঘর
customer: সুমি আপা
2 × মুরগি ভাত = 240.00
1 × সালাদ = 10.50
মোট: 250.50 টাকা
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/mc1-receipt/mc1-receipt.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
