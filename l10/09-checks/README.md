# রিনার হ্যাঁ/না প্রশ্ন

**কী করবে:** অর্ডার আর বাকি টাকা নিয়ে তিনটা প্রশ্নের উত্তর true/false-এ দেখাও।

**কোথায়:** VS Code, `js-practice/l10/09-checks/` folder, file `checks.js`।

**কীভাবে:**
1. `const orders = 32;` আর `const due = 150;`
2. `console.log("30-এর বেশি:", orders > 30);`
3. `console.log("বাকি শূন্য:", due === 0);`
4. `console.log("ঠিক 32টা:", orders === 32);`
5. `node l10/09-checks/checks.js` চালাও, তারপর `npm run test:l10`।

**ঠিক হলে:**
```text
30-এর বেশি: true
বাকি শূন্য: false
ঠিক 32টা: true
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/09-checks/09-checks.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
