# সুমি আপার তিন ঘর

**কী করবে:** নাম (জানা), phone (এখনো রাখা হয়নি), ঠিকানা (জেনেশুনে খালি) দেখাও।

**কোথায়:** VS Code, `js-practice/l10/17-customer/` folder, file `customer.js`।

**কীভাবে:**
1. `const name = "সুমি আপা";`
2. `let phone;` (value দেবে না)
3. `let address = null;`
4. Template literal দিয়ে তিন লাইন, যেমন `` console.log(`নাম: ${name}`); ``, একইভাবে `phone: …` আর `ঠিকানা: …`।
5. `node l10/17-customer/customer.js` চালাও, তারপর `npm run test:l10`।

**ঠিক হলে:**
```text
নাম: সুমি আপা
phone: undefined
ঠিকানা: null
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/17-customer/17-customer.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
