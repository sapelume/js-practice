# Shortcut দিয়ে গোনা

**কী করবে:** `delivered` শূন্য থেকে শুরু করে shortcut দিয়ে বাড়াও-কমাও।

**কোথায়:** VS Code, `js-practice/l10/29-shortcut/` folder, file `shortcut.js`।

**কীভাবে:**
1. `let delivered = 0;`
2. দুবার `delivered++;`, তারপর `delivered += 5;`, তারপর `console.log(delivered);`
3. `delivered -= 2;` আর `delivered *= 2;`, তারপর আবার `console.log`।
4. Test।

**ঠিক হলে:**
```text
7
10
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/29-shortcut/29-shortcut.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
