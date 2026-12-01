# চ্যালেঞ্জ: password বাদ দিয়ে পাঠাও

**কী করবে:** `publicUser(user)`: `password` আর `pin` বাদ দিয়ে বাকি সব ঘরের নতুন object return করে (rest দিয়ে)। আসল user বদলাবে না।

**কোথায়:** VS Code, `js-practice/l15/24-public/` folder, file `public.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `publicUser({"name": "রিনা", "phone": "01711111111", "password": "x9!a", "pin": "1234"})` | `{"name":"রিনা","phone":"01711111111"}` |
| `publicUser({"name": "নীলা"})` | `{"name":"নীলা"}` |
| `publicUser(a)`, যেখানে `a = {"name": "রিনা", "password": "x"}` | ফেরত `{"name": "রিনা"}`; তারপর `a` হয় `{"name": "রিনা", "password": "x"}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/24-public/24-public.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
