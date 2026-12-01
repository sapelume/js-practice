# যে ঘর চাই, সেটা দাও

**কী করবে:** `getField(task, field)`: `field`-এ ঘরের নাম (যেমন `"priority"`); সেই ঘরের value return করে, না থাকলে `"এমন ঘর নেই"`। নাম variable-এ, তাই dot নয়।

**কোথায়:** VS Code, `js-practice/l15/02-field/` folder, file `field.js`।

**কীভাবে:**
1. `task[field]`
2. না থাকলে `undefined`; `??` দিয়ে বিকল্প (Lesson 11)।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `getField({"id": 1, "title": "বাজার করা", "priority": "high", "done": false}, "priority")` | `"high"` |
| `getField({"id": 1, "title": "বাজার করা", "priority": "high", "done": false}, "title")` | `"বাজার করা"` |
| `getField({"id": 1, "title": "বাজার করা", "priority": "high", "done": false}, "price")` | `"এমন ঘর নেই"` |
| `getField({"id": 2, "title": "রান্না", "priority": "medium", "done": true}, "done")` | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/02-field/02-field.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
