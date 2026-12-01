# ^ চিহ্নের মানে

**কী করবে:** `package.json`-এ `"picocolors": "^1.1.0"` লেখা। `npm install` নিজে থেকে এই version-গুলো নিতে পারবে? প্রতিটার জন্য `হ্যাঁ` বা `না`।

**কোথায়:** VS Code, `js-practice/l17/27-predict-caret/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে (নমুনার মতো একটা শব্দে)।
3. `npm run test:l17`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. 1.1.5
2. 1.4.0
3. 2.0.0
4. 1.0.9

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/27-predict-caret/27-predict-caret.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
