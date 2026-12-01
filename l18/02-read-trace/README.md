# Stack trace পড়ো

**কী করবে:** `node code.js` চালাও। লাল লেখা পড়ে প্রশ্নগুলোর উত্তর দাও (একটা করে শব্দ বা সংখ্যা)।

**কোথায়:** VS Code, `js-practice/l18/02-read-trace/` folder, file `answers.txt`।

**কীভাবে:**
1. মূল `js-practice` folder থেকে `node l18/02-read-trace/code.js` চালাও; `TypeError: …` লাইন আর তার নিচের প্রথম তিনটা `at` লাইন পড়ো।
2. `node:internal` লেখা লাইন বাদ দাও।
3. লাইন নম্বর পেলে `cart.js`-এর সেই লাইনে যাও: কোন value undefined?
4. `answers.txt`-এ উত্তর, ক্রমে।
5. `npm run test:l18`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. error-এর নাম কী?
2. কোন file-এ error ঘটেছে? (file-এর নাম)
3. সেই file-এর কোন লাইনে?
4. কোন function-এর ভেতরে?
5. কোন function `cartTotal`-কে ডেকেছিল? (নিজের file-এর নাম লেখো, যেখানে ডাকা হয়েছে)
6. আসল কারণ: কোন জিনিসের দাম তালিকায় নেই?

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/02-read-trace/02-read-trace.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
