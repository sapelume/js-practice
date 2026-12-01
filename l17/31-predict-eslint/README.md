# ESLint কোন লাইনে বলবে?

**কী করবে:** নিচের code-এ `eslint:recommended` আর `eqeqeq` চালু থাকলে ESLint কোন কোন লাইনে আপত্তি করবে? প্রতিটা আপত্তির লাইন নম্বর, ছোট থেকে বড়, প্রতি লাইনে একটা।

```js
 1  const tasks = [{ done: true }, { done: false }];
 2  let count = 0;
 3  const today = "2026-12-01";
 4  
 5  for (const t of tasks) {
 6    if (t.done == true) count++;
 7  }
 8  
 9  function unusedHelper() {
10    return 1;
11  }
12  
13  console.log(count);
14  console.log(totl);
```

**কোথায়:** VS Code, `js-practice/l17/31-predict-eslint/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে (নমুনার মতো একটা শব্দে)।
3. `npm run test:l17`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. আপত্তির লাইন নম্বরগুলো লেখো

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/31-predict-eslint/31-predict-eslint.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
