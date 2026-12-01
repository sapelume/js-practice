# প্রথম function: সাজানো header

**কী করবে:** দুটো function: `printLine()` (20টা `=` দেখায়) আর `showHeader()` (line, `রিনার টিফিন`, line)। তারপর `showHeader()` **দুবার** ডাকো।

**কোথায়:** VS Code, `js-practice/l13/01-header/` folder, file `header.js`।

**কীভাবে:**
1. `function printLine() { … }`
2. `function showHeader() { … }`, ভেতরে `printLine()` দুবার।
3. নিচে `showHeader();` দুবার লেখো, তারপর Save করো। terminal-এ `cd ~/Documents/js-practice` করে `node l13/01-header/header.js` চালাও, আর শেষে `npm run test:l13`। বাকি `[l13/…]` লাইন এখন লাল, ওগুলো পরের কাজ; শুধু `[l13/01-header]` সবুজ হলেই হলো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | screen-এ যা আসবে |
|---|---|
| `printLine()` | `====================` |
| `showHeader()` | `====================` / `রিনার টিফিন` / `====================` |

`node l13/01-header/header.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `====================` / `রিনার টিফিন` / `====================` / `====================` / `রিনার টিফিন` / `====================` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/01-header/01-header.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
