# দোকানের পণ্যের ছাঁচ

**কী করবে:** রিনার দোকানের প্রতিটা পণ্যের নাম, দাম আর স্টক আছে কিনা। একটা `Product` class বানাও।

**কোথায়:** VS Code, `js-practice/l17/01-product/` folder, file `product.js`।

**কীভাবে:**
1. `class Product` লেখো; `constructor(name, price)`।
2. ভেতরে `this.name = name;` আর `this.price = price;`।
3. `this.inStock = true;` (নতুন পণ্য সবসময় স্টকে)।
4. নিচে `const egg = new Product("ডিম", 12);` আর `console.log(egg);` লেখো।
5. Save করে (`Ctrl + S`) terminal-এ (মূল `js-practice` folder-এ) `node l17/01-product/product.js` চালাও: দেখবে `Product { name: 'ডিম', price: 12, inStock: true }`। তারপর `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `new Product("ডিম", 12)` | `{"name":"ডিম","price":12,"inStock":true}` |
| `new Product("চাল", 80)` | `{"name":"চাল","price":80,"inStock":true}` |
| `typeof Product` | `"function"` |
| `new Product("ডাল", 95) instanceof Product` | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/01-product/01-product.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
