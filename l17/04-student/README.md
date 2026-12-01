# চ্যালেঞ্জ: ছাত্রের রিপোর্ট কার্ড

**কী করবে:** `Student` class: `new Student(name, marks)`, যেখানে `marks` সংখ্যার array। constructor-এর ভেতরেই `total` (যোগফল) আর `passed` (প্রতিটা নম্বর 33 বা বেশি হলে `true`) হিসাব করে রাখো। খালি marks হলে total 0, passed false।

**কোথায়:** VS Code, `js-practice/l17/04-student/` folder, file `student.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `new Student("নীলা", [80, 72, 91])` | `{"name":"নীলা","marks":[80,72,91],"total":243,"passed":true}` |
| `new Student("রবি", [45, 30, 60])` | `{"name":"রবি","marks":[45,30,60],"total":135,"passed":false}` |
| `new Student("সুমি", [])` | `{"name":"সুমি","marks":[],"total":0,"passed":false}` |
| `new Student("অমি", [33]).passed` | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/04-student/04-student.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
