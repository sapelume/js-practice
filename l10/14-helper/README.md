# সাহায্যকারী লাগবে?

**কী করবে:** অর্ডার 30-এর বেশি **এবং** সাহায্যকারী 1 বা কম হলে আরেকজন লাগবে। দুই দিনের হিসাব দেখাও।

**কোথায়:** VS Code, `js-practice/l10/14-helper/` folder, file `helper.js`।

**কীভাবে:**
1. সোমবার: `const monOrders = 32;` `const monHelpers = 1;`
2. মঙ্গলবার: `const tueOrders = 20;` `const tueHelpers = 1;`
3. প্রতিদিনের জন্য `orders > 30 && helpers <= 1`।
4. Test।

**ঠিক হলে:**
```text
সোমবার সাহায্যকারী লাগবে: true
মঙ্গলবার সাহায্যকারী লাগবে: false
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/14-helper/14-helper.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
