# Mini code: কাজের অগ্রগতি

**কী করবে:** 4টা কাজের 3টা শেষ। task manager-এর মতো সারাংশের লাইন দেখাও।

**কোথায়:** VS Code, `js-practice/l10/mc3-percent/` folder, file `percent.js`।

**কীভাবে:**
1. `const totalTasks = 4;` `let doneTasks = 0;`
2. তিনবার `doneTasks++`।
3. শতাংশ `Math.round` দিয়ে।
4. Template literal দিয়ে লাইন।

**ঠিক হলে:**
```text
4টা কাজ, 3টা শেষ (75%)
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/mc3-percent/mc3-percent.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
