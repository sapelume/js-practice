# চ্যালেঞ্জ: account খোলার form

**কী করবে:** 

**নিয়ম:**
- username 3–15 অক্ষর, শুধু ছোট হাতের ইংরেজি অক্ষর, সংখ্যা আর `_` (`ঠিক username দাও: 3–15টা a-z, 0-9, _`)
- password অন্তত 8 অক্ষর আর অন্তত একটা সংখ্যা (`password অন্তত 8 অক্ষর, একটা সংখ্যা সহ`)
- দুবারের password এক (`দুবারের password মেলেনি`)
- প্রথম ভুল ঘরে `focus()`
- সব ঠিক হলে `#status`-এ `Account তৈরি: <username>`

**কোথায়:** VS Code, `js-practice/l20/20-account/` folder, file `main.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| খালি form | `["ঠিক username দাও: 3–15টা a-z, 0-9, _", "password অন্তত 8 অক্ষর, একটা সংখ্যা সহ", "", "", "user"]` |
| password-এ সংখ্যা নেই | `["", "password অন্তত 8 অক্ষর, একটা সংখ্যা সহ", "", "", "pass"]` |
| দুবার আলাদা | `["", "", "দুবারের password মেলেনি", "", "again"]` |
| সব ঠিক | `["", "", "", "Account তৈরি: rina_01", null]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/20-account/20-account.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
