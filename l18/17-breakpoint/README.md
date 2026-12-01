# Breakpoint-এ থেমে দেখো

**কী করবে:** `code.js`-এর **লাইন 10**-এ (`total += line;`) breakpoint দাও। JavaScript Debug Terminal-এ `node code.js`। থামলে Variables দেখে উত্তর দাও। (থামার মুহূর্তে লাইন 10 এখনো চলেনি।)

**কোথায়:** VS Code, `js-practice/l18/17-breakpoint/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ `#` লাইনগুলো রেখে তার নিচে প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে: শুধু উত্তরটুকু (সংখ্যা বা এক শব্দ)।
3. `npm run test:l18`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. প্রথমবার থামলে `line`-এর value কত?
2. প্রথমবার থামলে `total`-এর value কত?
3. তৃতীয়বার থামলে `item.name`?
4. তৃতীয়বার থামলে `total`?
5. মোট কতবার থামে?
6. শেষে screen-এ কী আসে?

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/17-breakpoint/17-breakpoint.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
