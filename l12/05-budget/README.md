# টাকা থাকা পর্যন্ত কেনা

**কী করবে:** হাতের টাকা আর এক বক্সের দাম থেকে, `while` দিয়ে টাকা থাকা পর্যন্ত কেনো। দেখাও `বক্স <সংখ্যা>, বাকি টাকা <টাকা>`।

**কোথায়:** VS Code, `js-practice/l12/05-budget/` folder, file `budget.js`।

**কীভাবে:**
1. `let left = money;` আর `let boxes = 0;`
2. `while (left >= price) { left -= price; boxes++; }`
3. Loop-এর বাইরে দেখাও। Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `money = 120`, `price = 50` | `বক্স 2, বাকি টাকা 20` |
| `money = 150`, `price = 50` | `বক্স 3, বাকি টাকা 0` |
| `money = 49`, `price = 50` | `বক্স 0, বাকি টাকা 49` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/05-budget/05-budget.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
