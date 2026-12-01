# Mini code: নাম দিয়ে ফোন নম্বর

**কী করবে:** `findPhone(contacts, name)`: name মিললে `"নীলা: 01711111111"`, না মিললে `"নীলা নামে কেউ নেই"`। নাম trim করে তুলনা।

**কোথায়:** VS Code, `js-practice/l15/mc1-phone/` folder, file `phone.js`।

**কীভাবে:**
1. loop দিয়ে খোঁজো।
2. destructuring: `for (const { name: n, phone } of contacts)`। (`name: n` মানে ঘরের `name` তোমার `n` variable-এ আসে; Topic 6, ধাপ ১)।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `findPhone([{"name": "নীলা", "phone": "01711111111"}, {"name": "সুমি", "phone": "01822222222"}], "সুমি")` | `"সুমি: 01822222222"` |
| `findPhone([{"name": "নীলা", "phone": "01711111111"}, {"name": "সুমি", "phone": "01822222222"}], " নীলা ")` | `"নীলা: 01711111111"` |
| `findPhone([{"name": "নীলা", "phone": "01711111111"}, {"name": "সুমি", "phone": "01822222222"}], "রাকিব")` | `"রাকিব নামে কেউ নেই"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/mc1-phone/mc1-phone.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
