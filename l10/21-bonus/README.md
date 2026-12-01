# 21 বক্সের bug সারাও

**কী করবে:** Form থেকে আসা `"2"`-এর সাথে বোনাস 1 যোগ করলে 3 হওয়ার কথা, কিন্তু আসছে 21। সারাও।

**কোথায়:** VS Code, `js-practice/l10/21-bonus/` folder, file `bonus.js`।

**কীভাবে:**
1. `node l10/21-bonus/bonus.js` চালাও, দেখো কী আসে (`মোট বক্স: 21`)।
2. `Number()` দিয়ে `fromForm`-কে সংখ্যা বানিয়ে তারপর যোগ করো: `fromForm + bonus`-এর জায়গায় `Number(fromForm) + bonus`।
3. আবার চালাও (`মোট বক্স: 3` আসবে), তারপর `npm run test:l10`।

**ঠিক হলে:**
```text
মোট বক্স: 3
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/21-bonus/21-bonus.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
