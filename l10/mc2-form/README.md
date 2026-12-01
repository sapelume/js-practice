# Mini code: website-এর অর্ডার যাচাই

**কী করবে:** Website-এর form থেকে আসা নাম আর বক্সের সংখ্যা (দুটোই লেখা) পরিষ্কার করো, সংখ্যা বানাও, আর যাচাই দেখাও।

**কোথায়:** VS Code, `js-practice/l10/mc2-form/` folder, file `form.js`।

**কীভাবে:**
1. `const nameText = "  sumi  ";` `const qtyText = "3";`
2. নাম `trim()` করে `name`-এ, সংখ্যা `Number()` দিয়ে `qty`-তে রাখো।
3. দেখাও নাম আর বক্স।
4. `সংখ্যা ঠিক:` = `!Number.isNaN(qty) && qty > 0`; `নাম আছে:` = নামের length 0-এর বেশি কি না।

**ঠিক হলে:**
```text
নাম: sumi
বক্স: 3
সংখ্যা ঠিক: true
নাম আছে: true
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/mc2-form/mc2-form.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
