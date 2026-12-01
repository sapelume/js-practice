# Template literal দিয়ে বিলের message

**কী করবে:** `customer` আর `total` variable থেকে template literal দিয়ে message বানাও।

**কোথায়:** VS Code, `js-practice/l10/05-message/` folder, file `message.js`।

**কীভাবে:**
1. `const customer = "সুমি আপা";` আর `const total = 240;`
2. Backtick দিয়ে: `` `${customer}, আপনার বিল ${total} টাকা` ``
3. `console.log` করো। `node l10/05-message/message.js` চালাও, তারপর `npm run test:l10`।

**ঠিক হলে:**
```text
সুমি আপা, আপনার বিল 240 টাকা
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/05-message/05-message.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
