# একা করো: রিনার টিফিনের সাপ্তাহিক report

**কী করবে:** প্রতিটা অর্ডার `{ id, customer, area, date, items: [{ name, qty, price }] }`।

**যা লাগবে:**
- `orderTotal(order)` → items-এর `qty × price` যোগ
- `totalRevenue(orders)` → সব অর্ডারের মোট
- `bestCustomer(orders)` → যার মোট খরচ সবচেয়ে বেশি তার নাম (খালি হলে `null`
- সমান হলে আগে যে এসেছে)
- `areas(orders)` → এলাকাগুলো একবার করে, বর্ণমালার ক্রমে
- `ordersOn(orders, date)` → সেই দিনের অর্ডারের id-র array

**নিয়ম:**
- array method দিয়ে, কোনো function আসল তালিকা বদলাবে না, হিসাবের ভেতরে `console.log` নয়, "কেন" comment

**কোথায়:** VS Code, `js-practice/l16/independent/` folder, file `tiffin.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `orderTotal({"id": 1, "customer": "নীলা", "area": "রামপুরা", "date": "2026-12-01", "items": [{"name": "ভাত", "qty": 2, "price": 30}, {"name": "মুরগি", "qty": 1, "price": 120}]})` | `180` |
| `orderTotal({"items": []})` | `0` |
| `totalRevenue([{"id": 1, "customer": "নীলা", "area": "রামপুরা", … "qty": 2, "price": 220}]}])` | `710` |
| `totalRevenue([])` | `0` |
| `bestCustomer([{"id": 1, "customer": "নীলা", "area": "রামপুরা", … "qty": 2, "price": 220}]}])` | `"নীলা"` |
| `bestCustomer([])` | `null` |
| `areas([{"id": 1, "customer": "নীলা", "area": "রামপুরা", … "qty": 2, "price": 220}]}])` | `["বনশ্রী","রামপুরা"]` |
| `ordersOn([{"id": 1, "customer": "নীলা", "area": "রামপুরা", … "price": 220}]}], "2026-12-01")` | `[1,2]` |
| `ordersOn([{"id": 1, "customer": "নীলা", "area": "রামপুরা", … "price": 220}]}], "2026-12-09")` | `[]` |
| `areas(a)`, যেখানে `a = [{"id": 3, "customer": "নীলা", "area": "রামপুরা", … "qty": 1, "price": 90}]}]` | ফেরত `["বনশ্রী", "রামপুরা"]`; তারপর `a` হয় `[{"id": 3, "customer": "নীলা", "area": "রামপুরা", "date": "2026-12-02", … "qty": 1, "price": 90}]}]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/independent/independent.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
