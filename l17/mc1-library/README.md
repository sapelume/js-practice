# Mini code 1: পাড়ার লাইব্রেরি

**কী করবে:** `Book` (title, author

- `available` শুরুতে true) আর `Library` (বই private `#books`-এ)। `Library`-র method: `add(book)` (`this` ফেরত), `borrow(title)`: বই আছে আর available হলে available false করে `true`, নইলে `false`
- `giveBack(title)`
- `availableTitles()`: available বইয়ের title-এর array।

**কোথায়:** VS Code, `js-practice/l17/mc1-library/` folder, file `library.js`।

**কীভাবে:**
1. দুটো class, দুটোই এক file-এ।
2. `#books` private।
3. `borrow`-এ `find` দিয়ে বই খোঁজো।
4. প্রতিটা method ছোট; `console.log` method-এর ভেতরে নয়।
5. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| দুটো বই; borrow("দেয়াল") দুবার, borrow("নেই"), তারপর availableTitles() | `"true,false,false,পথের পাঁচালী"` |
| borrow তারপর giveBack | `"ক"` |
| private ঘর বাইরে দেখা যায় না | `0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/mc1-library/mc1-library.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
