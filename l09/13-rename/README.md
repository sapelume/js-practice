# F2 দিয়ে পরিষ্কার নাম

**কী করবে:** `x`, `y`, `a` নামগুলো বদলে পরিষ্কার নাম দাও: `orders`, `pricePerBox`, `dueAmount`। Output বদলাবে না।

**কোথায়:** VS Code, `js-practice/l09/13-rename/` folder, file `bill.js`।

**কীভাবে:**
1. `bill.js` চালাও, output দেখো।
2. `x`-এর ওপর cursor রেখে `F2` (বা right-click → Rename Symbol), নতুন নাম `orders`।
3. একইভাবে `y` → `pricePerBox`, `a` → `dueAmount`।
4. `node l09/13-rename/bill.js` চালিয়ে দেখো output আগের মতোই, তারপর `npm run test:l09`। `output আগের মতোই` লাইন শুরু থেকেই সবুজ থাকে; `নাম বদলানো হয়েছে` সবুজ হলে কাজ শেষ।

**ঠিক হলে:**
```text
অর্ডার: 25 দাম: 120 বাকি: 600
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l09/13-rename/13-rename.test.js` (সব test একসাথে: `npm run test:l09`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
