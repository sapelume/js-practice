# Mini code: লেখার tool-বাক্স

**কী করবে:** Lesson 12-এর loop এখন function-এ: `countChar(text, ch)` → কতবার; `reverse(text)` → উল্টো লেখা; `isPalindrome(text)` → বড়-ছোট হাত না মেনে উল্টালেও এক কি না (ভেতরে `reverse` **ডাকবে**)।

**কোথায়:** VS Code, `js-practice/l13/mc2-text-tools/` folder, file `texttools.js`।

**কীভাবে:**
1. প্রতিটা ছোট, শুধু return।
2. `isPalindrome` নিজে loop লিখবে না।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `countChar("banana", "a")` | `3` |
| `countChar("tiffin", "f")` | `2` |
| `countChar("abc", "z")` | `0` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `reverse("abc")` | `"cba"` |
| `reverse("tiffin")` | `"niffit"` |
| `reverse("")` | `""` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `isPalindrome("Level")` | `true` |
| `isPalindrome("tiffin")` | `false` |
| `isPalindrome("a")` | `true` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/mc2-text-tools/mc2-text-tools.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
