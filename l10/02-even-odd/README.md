# জোড় না বিজোড়?

**কী করবে:** 23 আর 18, দুটোর জন্য 2 দিয়ে ভাগশেষ দেখাও (`%`)।

**কোথায়:** VS Code, `js-practice/l10/02-even-odd/` folder, file `even.js`।

**কীভাবে:**
1. `const a = 23;` আর `const b = 18;`
2. `console.log(a, "% 2 =", a % 2);` দিয়ে দেখাও (comma দিলে মাঝে space নিজে বসে)।
3. একইভাবে `b`-এর জন্য।
4. Test।

**ঠিক হলে:**
```text
23 % 2 = 1
18 % 2 = 0
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/02-even-odd/02-even-odd.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
