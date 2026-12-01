# দাম কম থেকে বেশি

**কী করবে:** `cheapFirst(prices)`: ছোট থেকে বড় সাজানো **নতুন** array (`toSorted` আর তুলনার function); `expensiveFirst(prices)`: বড় থেকে ছোট। আসলটা বদলাবে না।

**কোথায়:** VS Code, `js-practice/l16/21-sort-prices/` folder, file `sortprices.js`।

**কীভাবে:**
1. `prices.toSorted((a, b) => a - b)`
2. উল্টো: `b - a`।
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `cheapFirst([120, 90, 1000, 15])` | `[15,90,120,1000]` |
| `expensiveFirst([120, 90, 1000, 15])` | `[1000,120,90,15]` |
| `cheapFirst(a)`, যেখানে `a = [30, 10, 20]` | ফেরত `[10, 20, 30]`; তারপর `a` হয় `[30, 10, 20]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/21-sort-prices/21-sort-prices.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
