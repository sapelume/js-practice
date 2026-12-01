# আগে বাংলায়, তারপর `deliveryFee`

**কী করবে:** ডেলিভারি চার্জ: 3 কিমি পর্যন্ত 30 টাকা; তার পরে প্রতি কিমি 10 টাকা বেশি; 8 কিমির বেশি হলে `null`। **আগে** তিন লাইন বাংলা comment (ধাপ), **তারপর** প্রতিটার নিচে code।

**কোথায়:** VS Code, `js-practice/l13/29-delivery-fee/` folder, file `delivery.js`।

**কীভাবে:**
1. File-এ আগে `// ১. …`, `// ২. …`, `// ৩. …`
2. হাতে হিসাব: 5 কিমি কত?
3. Code। Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `deliveryFee(5)` | `50` |
| `deliveryFee(3)` | `30` |
| `deliveryFee(4)` | `40` |
| `deliveryFee(8)` | `80` |
| `deliveryFee(9)` | `null` |
| `deliveryFee(0.5)` | `30` |
| `deliveryFee(3.5)` | `35` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/29-delivery-fee/29-delivery-fee.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
