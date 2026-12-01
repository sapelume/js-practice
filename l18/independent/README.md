# একা করো: বিদ্যুৎ বিল

**কী করবে:** রিনার বাসার বিদ্যুৎ বিল। `ValidationError` class দেওয়া আছে। `electricBill(units, type)`: `"বাসা"`-য় প্রথম 75 unit × 5, পরের 125 unit (76–200) × 7, বাকি × 10

- `"দোকান"`-এ সব unit × 12। ভুলে ValidationError: unit 0 বা বেশি পূর্ণ সংখ্যা নয় → `unit হতে হবে 0 বা তার বেশি পূর্ণ সংখ্যা, পেলাম <units>`
- ধরন অন্য কিছু → `ধরন হতে হবে বাসা বা দোকান, পেলাম <type>`। `billMessage(units, type)`: `বিল: <n> টাকা` বা `ভুল: <message>` (শুধু ValidationError ধরবে, বাকি আবার throw)।

**কোথায়:** VS Code, `js-practice/l18/independent/` folder, file `bill.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `electricBill(50, "বাসা")` | `"error হয়নি: 250"` |
| `electricBill(75, "বাসা")` | `"error হয়নি: 375"` |
| `electricBill(150, "বাসা")` | `"error হয়নি: 900"` |
| `electricBill(260, "বাসা")` | `"error হয়নি: 1850"` |
| `electricBill(0, "বাসা")` | `"error হয়নি: 0"` |
| `electricBill(100, "দোকান")` | `"error হয়নি: 1200"` |
| `electricBill(-3, "বাসা")` | `"ValidationError: unit হতে হবে 0 বা তার বেশি পূর্ণ সংখ্যা, পেলাম -3"` |
| `electricBill(12.5, "দোকান")` | `"ValidationError: unit হতে হবে 0 বা তার বেশি পূর্ণ সংখ্যা, পেলাম 12.5"` |
| `electricBill(10, "অফিস")` | `"ValidationError: ধরন হতে হবে বাসা বা দোকান, পেলাম অফিস"` |
| `billMessage(150, "বাসা")` | `"বিল: 900 টাকা"` |
| `billMessage(10, "অফিস")` | `"ভুল: ধরন হতে হবে বাসা বা দোকান, পেলাম অফিস"` |
| ValidationError নয় এমন error চুপ করানো যাবে না | `"TypeError: ভেতরের ভুল"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/independent/independent.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
