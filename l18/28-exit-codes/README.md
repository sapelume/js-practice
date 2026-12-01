# Exit code কত?

**কী করবে:** `check.js` পড়ো (চালাবে না)। প্রতিটা চালানোর পরে `echo $?` দিলে কোন সংখ্যা আসবে? তারপর চালিয়ে মেলাও।

<!-- os:win -->Windows-এর Git Bash-এও `echo $?` চলে।<!-- /os:win -->

**কোথায়:** VS Code, `js-practice/l18/28-exit-codes/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ `#` লাইনগুলো রেখে তার নিচে প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে: শুধু সংখ্যা বা নম্বর।
3. `npm run test:l18`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. `node l18/28-exit-codes/check.js 4`
2. `node l18/28-exit-codes/check.js 2.5`
3. `node l18/28-exit-codes/check.js -3`
4. `node l18/28-exit-codes/check.js` (কিছু না দিয়ে)
5. কোন চালানোয় লাল stack trace আসে? (যে সংখ্যা দেওয়া হয়েছিল)
6. চারটার মধ্যে কোনটায় ভুলের খবর এল, অথচ exit code 0? (নম্বর 1–4)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/28-exit-codes/28-exit-codes.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
