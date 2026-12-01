# চ্যালেঞ্জ: আকারের হিসাব

**কী করবে:** `Shape` (name

- `area()` return করে 0
- `describe()` return করে `"<name>: <area>"`, area দুই দশমিকে গোল করে, `Number(x.toFixed(2))`)। `Rectangle(w, h)` আর `Circle(r)` দুটোই `Shape` থেকে
- নিজের `area()` লেখে, `describe()` আবার লেখে না। Circle-এ `Math.PI`।

**কোথায়:** VS Code, `js-practice/l17/12-shapes/` folder, file `shapes.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `new Rectangle(4, 2.5).describe()` | `"আয়তক্ষেত্র: 10"` |
| `new Circle(1).describe()` | `"বৃত্ত: 3.14"` |
| `new Shape("ফাঁকা").describe()` | `"ফাঁকা: 0"` |
| `[new Rectangle(2, 3), new Circle(2)].map((s) => s.describe()).join(" | ")` | `"আয়তক্ষেত্র: 6 | বৃত্ত: 12.57"` |
| `new Circle(3) instanceof Shape` | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/12-shapes/12-shapes.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
