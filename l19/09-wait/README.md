# প্রথম Promise

**কী করবে:** `wait(ms)`: ms পরে resolve হওয়া Promise। `later(value, ms)`: ms পরে `value` দিয়ে resolve।

**কোথায়:** VS Code, `js-practice/l19/09-wait/` folder, file `wait.js`।

**কীভাবে:**
1. `return new Promise((resolve) => { … })`
2. ভেতরে `setTimeout(resolve, ms)`।
3. `later`-এ `setTimeout(() => resolve(value), ms)`।
4. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
5. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await wait(120)` অন্তত 100 ms নেয় | `true` |
| `await later("চা", 50)` | `"চা"` |
| `wait(10)` একটা Promise | `true` |
| `then` পরে চলে: ক্রম | `["এক", "দুই"]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/09-wait/09-wait.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
