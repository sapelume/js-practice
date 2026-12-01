# দোকানের নাম আর অর্ডার, variable-এ

**কী করবে:** দোকানের নাম `const`-এ, অর্ডারের সংখ্যা `let`-এ রাখো; অর্ডার 3টা বাড়াও।

**কোথায়:** VS Code, `js-practice/l09/09-shop/` folder, file `shop.js`।

**কীভাবে:**
1. `const shopName = "রিনার রান্নাঘর";` লেখো, তারপর `console.log(shopName);`।
2. `let orders = 20;` আর `console.log("আজকের অর্ডার:", orders);`।
3. `orders = orders + 3;` লেখো, তারপর আবার একই `console.log`।
4. `node l09/09-shop/shop.js` চালাও, তারপর `npm run test:l09`।

**ঠিক হলে:**
```text
রিনার রান্নাঘর
আজকের অর্ডার: 20
আজকের অর্ডার: 23
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l09/09-shop/09-shop.test.js` (সব test একসাথে: `npm run test:l09`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
