# সুমি আপার 21 বক্স, আবার

**কী করবে:** Website-এর অর্ডার program ভুল সংখ্যা দেখাচ্ছে, আর যাচাইও ঠিক বলছে না।

**কোথায়:** VS Code, `js-practice/l10/debug-1/` folder, file `order.js`।

**কীভাবে:**
1. চালাও, output দেখো।

**ঠিক হলে:**
```text
মোট বক্স: 3
5টার কম: true
form-এর লেখা আর সংখ্যা এক ধরন: false
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/debug-1/debug-1.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
