# বাজারের ঝুড়ি

**কী করবে:** `Cart` class: জিনিসগুলো private `#items`-এ। `add(name, price, qty = 1)` যোগ করে আর `this` return করে (যাতে পরপর ডাকা যায়); `total()` মোট দাম; `count()` মোট কয়টা জিনিস (qty মিলিয়ে)।

**কোথায়:** VS Code, `js-practice/l17/05-cart/` folder, file `cart.js`।

**কীভাবে:**
1. `class Cart { #items = []; }`
2. `add`: `this.#items.push({ name, price, qty });` তারপর `return this;`
3. `total`: reduce দিয়ে `price * qty`-এর যোগ।
4. `count`: reduce দিয়ে qty-র যোগ।
5. বাইরে থেকে `cart.#items` লিখে দেখো কী error আসে, তারপর মুছে দাও।
6. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `new Cart().add("ডিম", 12, 6).add("চাল", 80).total()` | `152` |
| `new Cart().add("ডিম", 12, 6).add("চাল", 80).count()` | `7` |
| `new Cart().total()` | `0` |
| `Object.keys(new Cart().add("দুধ", 90)).length` (private ঘর বাইরে দেখা যায় না) | `0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/05-cart/05-cart.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
