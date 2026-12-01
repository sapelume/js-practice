# চ্যালেঞ্জ: customer-এর নাম, নিরাপদে

**কী করবে:** `customerName(order)`: `order.customer.name` return করে; customer বা name না থাকলে `"অজানা customer"`। কোনো অবস্থাতেই TypeError নয়।

**কোথায়:** VS Code, `js-practice/l15/08-customer/` folder, file `customer.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `customerName({"customer": {"name": "নীলা"}})` | `"নীলা"` |
| `customerName({"title": "অর্ডার"})` | `"অজানা customer"` |
| `customerName({"customer": {}})` | `"অজানা customer"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/08-customer/08-customer.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
