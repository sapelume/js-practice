# Mini code: দিন ধরে বিক্রি

**কী করবে:** `salesByDay(orders)`: প্রতিটা অর্ডারে `date` (`"2026-12-01"`), `qty`, `price`। Map দিয়ে দিন ধরে মোট বিক্রি; return করো তারিখ অনুযায়ী সাজানো `[["2026-12-01", 600], …]`।

**কোথায়:** VS Code, `js-practice/l16/mc3-by-day/` folder, file `byday.js`।

**কীভাবে:**
1. Map-এ `map.set(date, (map.get(date) ?? 0) + o.qty * o.price)` (`o` প্রতিটা অর্ডার)।
2. `[...map].toSorted((a, b) => a[0].localeCompare(b[0]))`: জোড়ার প্রথম ঘর (`a[0]`) তারিখ।
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `salesByDay([{"date": "2026-12-02", "qty": 1, "price": 150}, … "qty": 3, "price": 100}])` | `[["2026-12-01",240],["2026-12-02",450]]` |
| `salesByDay([])` | `[]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/mc3-by-day/mc3-by-day.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
