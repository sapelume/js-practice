# রিনার তিন নিয়ম

**কী করবে:** চারটা boolean থেকে তিনটা নিয়মের উত্তর দেখাও।

**কোথায়:** VS Code, `js-practice/l10/13-rules/` folder, file `rules.js`।

**কীভাবে:**
1. `const shopOpen = true;` `const hasChicken = false;` `const isFriday = false;` `const isSick = true;`
2. `console.log("অর্ডার নেব:", shopOpen && hasChicken);`
3. `console.log("ছুটি:", isFriday || isSick);`
4. `console.log("দোকান বন্ধ:", !shopOpen);`
5. `node l10/13-rules/rules.js` চালাও, তারপর `npm run test:l10`।

**ঠিক হলে:**
```text
অর্ডার নেব: false
ছুটি: true
দোকান বন্ধ: false
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/13-rules/13-rules.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
