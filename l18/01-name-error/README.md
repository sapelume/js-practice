# Error-এর নাম বলো

**কী করবে:** প্রতিটা code চালালে কোন error আসবে? নাম লেখো: `SyntaxError`, `ReferenceError`, `TypeError` বা `RangeError`।

**কোথায়:** VS Code, `js-practice/l18/01-name-error/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ `#` লাইনগুলো রেখে তার নিচে প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে: শুধু error-এর নাম, আর কিছু নয়।
3. `npm run test:l18`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. `console.log(totl);  // variable-এর নাম total`
2. `const t = undefined; console.log(t.title);`
3. `const x = ;`
4. `const list = new Array(-1);`
5. `const n = 5; n = 6;`
6. `"রিনা".toUppercase();`
7. `"-".repeat(-3);`

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/01-name-error/01-name-error.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
