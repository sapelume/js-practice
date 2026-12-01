# কোনটা কোন ধরন

**কী করবে:** চারটা কৌটার ধরন `typeof` দিয়ে দেখাও।

**কোথায়:** VS Code, `js-practice/l10/18-types/` folder, file `types.js`।

**কীভাবে:**
1. `const price = 120;` `const priceText = "120";` `const paid = false;` `let note;`
2. প্রতিটার জন্য `console.log(typeof …)`।
3. Test।

**ঠিক হলে:**
```text
number
string
boolean
undefined
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/18-types/18-types.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
