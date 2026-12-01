# Error চার ধাপে পড়ো, তারপর ঠিক করো

**কী করবে:** `bill.js` চালালে error আসে। আগে `error.txt`-এ লেখো error-এর ধরন আর লাইন নম্বর, তারপর code ঠিক করো।

**কোথায়:** VS Code, `js-practice/l09/17-read-error/` folder, file `bill.js`।

**কীভাবে:**
1. `node l09/17-read-error/bill.js` চালাও।
2. `error.txt`-এ `#` দিয়ে শুরু লাইনের নিচে দুই লাইন লেখো। প্রথম লাইনে error-এর ধরন (যে শব্দ `Error` দিয়ে শেষ হয়, যেমন `XxxError`), দ্বিতীয় লাইনে লাইন নম্বর (শুধু সংখ্যা)।
3. `customer`-এর একটা `const` বানাও (value `"করিম ভাই"`), ব্যবহারের লাইনের আগে, যাতে error চলে যায়।
4. আবার চালাও, তারপর `npm run test:l09`।

**ঠিক হলে:**
```text
বিল শুরু
করিম ভাই
বিল শেষ
```
আর `error.txt`-এ দুটো লাইন।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l09/17-read-error/17-read-error.test.js` (সব test একসাথে: `npm run test:l09`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
