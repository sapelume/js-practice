# খাত ধরে খরচের হিসাব

**কী করবে:** `report(expenses)`: প্রতিটা খাতের লাইন `"বাজার: ৳5000"`, `"\n"` দিয়ে জোড়া; খালি হলে `"এই মাসে কোনো খরচ নেই"`।

**কোথায়:** VS Code, `js-practice/l15/18-report/` folder, file `report.js`।

**কীভাবে:**
1. খালি কি না: `Object.keys(expenses).length`।
2. `for (const [name, amount] of Object.entries(expenses))` (৳ চিহ্ন Guide-এর ধাপ ২ থেকে copy করো)
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `report({"বাজার": 5000, "গ্যাস": 1200, "প্যাকেট": 300})` | `"বাজার: ৳5000\nগ্যাস: ৳1200\nপ্যাকেট: ৳300"` |
| `report({})` | `"এই মাসে কোনো খরচ নেই"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/18-report/18-report.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
