# DOM-এর গাছ পড়া

**কী করবে:** `index.html` পড়ে গাছটা মাথায় আঁকো, তারপর প্রশ্নের উত্তর দাও (tag ছোট হাতে, যেমন `ul`)। চাইলে Live Server-এ খুলে DevTools-এর Elements tab-এ মেলাও।

**কোথায়:** VS Code, `js-practice/l20/02-dom-tree/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে (নমুনার মতো একটা শব্দে)।
3. `npm run test:l20`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. `#list`-এর ভেতরে কয়টা `li`?
2. `#list`-এর parent (ঠিক উপরের) element-এর tag?
3. `main`-এর প্রথম child element-এর tag?
4. `.sale` class কোন জিনিসে? (লেখাটা)
5. `#count`-এর parent-এর tag?
6. `document.querySelector(".item")`-এর লেখা?

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/02-dom-tree/02-dom-tree.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
