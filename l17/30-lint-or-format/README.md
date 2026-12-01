# ESLint না Prettier?

**কী করবে:** প্রতিটা সমস্যা কে ধরবে বা ঠিক করবে? লেখো `ESLint` বা `Prettier`।

**কোথায়:** VS Code, `js-practice/l17/30-lint-or-format/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে (নমুনার মতো একটা শব্দে)।
3. `npm run test:l17`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. এক file-এ কোথাও 2 space, কোথাও 4 space indent
2. একটা variable বানানো হয়েছে, কোথাও ব্যবহার হয়নি
3. কোথাও single quote, কোথাও double quote
4. `if (x == "5")`
5. একটা লাইন 200 অক্ষর লম্বা
6. নেই এমন variable ব্যবহার (`totl`, অথচ আছে `total`)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/30-lint-or-format/30-lint-or-format.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
