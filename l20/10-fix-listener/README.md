# Click-এ কিছু হয় না

**কী করবে:** পানির গ্লাস গোনার page। এখন খোলার সাথে সাথেই একবার বাড়ে, click-এ আর কিছু হয় না, আর গোনা আসে `01`, `011`…। ঠিক করো; `#reset` দিয়ে 0।

**কোথায়:** VS Code, `js-practice/l20/10-fix-listener/` folder, file `main.js`।

**কীভাবে:**
1. addEventListener-এ function-এর নাম দাও, ডেকো না (bracket নয়)।
2. textContent সবসময় লেখা দেয়; যোগের আগে `Number(...)` দিয়ে সংখ্যা বানাও।
3. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| খোলার পরে | `"0"` |
| 3 বার +1 | `"3"` |
| +1, +1, reset, +1 | `"1"` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/10-fix-listener/10-fix-listener.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
