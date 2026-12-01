# সাত দিনের বিক্রি, loop দিয়ে

**কী করবে:** `sales` তালিকার প্রতিটা দিনের একটা লাইন: `দিন 1: 12`। তালিকা যত বড়ই হোক, একই code।

**কোথায়:** VS Code, `js-practice/l14/01-days/` folder, file `days.js`।

**কীভাবে:**
1. `for (let i = 0; i < sales.length; i++)`
2. দিন নম্বর `i + 1`, value `sales[i]`।
3. Save করে terminal-এ (মূল `js-practice` folder-এ) `node l14/01-days/days.js` চালিয়ে output দেখো। তারপর `npm run test:l14` চালাও। বাকি কাজের লাইন এখন ✖ লাল থাকবে, ঠিক আছে; শুধু `[l14/01-days]` লাইনগুলো সবুজ ✔ হলেই হলো (শুধু এটার test: `node --test --test-reporter=spec l14/01-days/01-days.test.js`)।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l14/01-days/days.js` চালালে:

| value | যা দেখাবে |
|---|---|
| `sales = [12, 15, 10]` | `দিন 1: 12` / `দিন 2: 15` / `দিন 3: 10` |
| `sales = [5]` | `দিন 1: 5` |
| `sales = [12, 15, 10, 18, 20, 0, 22]` | `দিন 1: 12` / `দিন 2: 15` / `দিন 3: 10` / `দিন 4: 18` / `দিন 5: 20` / `দিন 6: 0` / `দিন 7: 22` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/01-days/01-days.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
