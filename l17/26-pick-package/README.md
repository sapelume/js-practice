# কোন package নেবে?

**কী করবে:** README-র চারটা package-এর বিবরণ পড়ে প্রতিটার জন্য লেখো `নাও` বা `নিও না`, পাঁচ প্রশ্নের নিয়মে।

**কোথায়:** VS Code, `js-practice/l17/26-pick-package/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে (নমুনার মতো একটা শব্দে)।
3. `npm run test:l17`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. `dayjs`: তারিখ সাজানো; সাপ্তাহিক download 2 কোটির বেশি; শেষ update 3 সপ্তাহ আগে; dependency 0।
2. `is-even-number`: একটা সংখ্যা জোড় কিনা বলে (`n % 2 === 0`-এর কাজ); dependency 3টা।
3. `picocolor` (s ছাড়া): নতুন, download 40; বিবরণ "colors for terminal"; README নেই।
4. `left-pad-ultra`: শেষ update 6 বছর আগে; issue-তে লেখা "maintainer গায়েব"; বিকল্প `String.prototype.padStart` আছে।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/26-pick-package/26-pick-package.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
