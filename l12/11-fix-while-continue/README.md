# continue দিলেই আটকে যায়

**কী করবে:** 0 থেকে 4, শুধু 2 বাদ দিয়ে দেখানোর কথা। কিন্তু 2-এ পৌঁছে program আটকে যায়। সারাও (loop `while`-ই থাকবে)।

**কোথায়:** VS Code, `js-practice/l12/11-fix-while-continue/` folder, file `skipwhile.js`।

**কীভাবে:**
1. চালাও, আটকালে `Ctrl + C`।
2. `continue`-র পরে কোন লাইন আর চলে না?
3. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
|  | `0` / `1` / `3` / `4` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/11-fix-while-continue/11-fix-while-continue.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
