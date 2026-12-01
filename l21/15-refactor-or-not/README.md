# refactor না নতুন feature?

**কী করবে:** প্রতিটা বদল কোন ধরনের commit? লেখো `refactor` (আচরণ একই) বা `feat` (আচরণ বদলায়) বা `fix` (ভুল আচরণ ঠিক)।

**কোথায়:** VS Code, `js-practice/l21/15-refactor-or-not/` folder, file `answers.txt`।

**কীভাবে:**
1. এই folder-এর `README.md` খুলে প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে। শুধু ওই একটা শব্দ (বাড়তি লেখা বা চিহ্ন নয়)।
3. `npm run test:l21`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. `d` নাম বদলে `dueDate`
2. list-এ নতুন `--sort due` option
3. দুই জায়গার একই id-যাচাই একটা `parseId()`-এ
4. 0 টাকার জিনিসেও ভ্যাট বসছিল, এখন বসে না
5. `if` লম্বা শিকল থেকে early return
6. help-এ নতুন command-এর লাইন
7. `var` থেকে `const`

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/15-refactor-or-not/15-refactor-or-not.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
