# মাসের মোট খরচ

**কী করবে:** `totalExpense(expenses)`: সব খাতের value যোগ করে মোট return করে; খালি object-এ 0।

**কোথায়:** VS Code, `js-practice/l15/17-total/` folder, file `total.js`।

**কীভাবে:**
1. `Object.values(expenses)`
2. loop আর যোগ।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `totalExpense({"বাজার": 5000, "গ্যাস": 1200, "প্যাকেট": 300})` | `6500` |
| `totalExpense({"বাজার": 800})` | `800` |
| `totalExpense({})` | `0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/17-total/17-total.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
