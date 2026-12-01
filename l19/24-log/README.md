# চ্যালেঞ্জ: দিনলিপি

**কী করবে:** `addLog(file, date, text)`: file-এর শেষে `<date> <text>` এক লাইন যোগ (`appendFile`; file না থাকলে নিজেই বানায়)। `readLog(file)`: লাইনের array (খালি লাইন বাদ); file না থাকলে `[]`। `lastLog(file)`: শেষ লাইন, বা `null`।

**কোথায়:** VS Code, `js-practice/l19/24-log/` folder, file `log.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| দুবার addLog-এর পরে file | `"2026-12-01 বাজার\n2026-12-02 রান্না\n"` |
| readLog | `["2026-12-01 ক", "2026-12-01 খ"]` |
| নেই এমন file-এ readLog | `[]` |
| lastLog | `"2 শেষ"` |
| নেই এমন file-এ lastLog | `null` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/24-log/24-log.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
