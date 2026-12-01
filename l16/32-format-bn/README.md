# চ্যালেঞ্জ: বাংলায় তারিখ

**কী করবে:** `formatBn(iso)`: `"2026-12-01"` থেকে `"১ ডিসেম্বর, ২০২৬"`। `Intl.DateTimeFormat("bn-BD", { dateStyle: "long", timeZone: "UTC" })`। আর `dueLabel(task, today)`: শেষ হলে `"শেষ"`, আজ হলে `"আজ শেষ তারিখ"`, পেরিয়ে গেলে `"3 দিন দেরি"`, নইলে `"5 দিন বাকি"`।

**কোথায়:** VS Code, `js-practice/l16/32-format-bn/` folder, file `formatbn.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `formatBn("2026-12-01")` | `"১ ডিসেম্বর, ২০২৬"` |
| `formatBn("2027-03-26")` | `"২৬ মার্চ, ২০২৭"` |
| `dueLabel({"id": 1, "title": "বাজার করা", "priority": "high", "done": false, "due": "2026-12-01"}, "2026-12-04")` | `"3 দিন দেরি"` |
| `dueLabel({"id": 4, "title": "গ্যাসের বিল", "priority": "high", "done": false, "due": "2026-12-10"}, "2026-12-05")` | `"5 দিন বাকি"` |
| `dueLabel({"id": 3, "title": "হিসাব মেলানো", "priority": "low", "done": false, "due": "2026-12-05"}, "2026-12-05")` | `"আজ শেষ তারিখ"` |
| `dueLabel({"id": 2, "title": "রান্না", "priority": "medium", "done": true, "due": "2026-12-02"}, "2026-12-30")` | `"শেষ"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/32-format-bn/32-format-bn.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
