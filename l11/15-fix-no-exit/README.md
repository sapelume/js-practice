# দারোয়ান বকে, কিন্তু ঢুকতেও দেয়

**কী করবে:** ভুল বক্সে বার্তা আসে, কিন্তু তার পরেও "অর্ডার নেওয়া হলো" print হয়, আর exit code 0। সারাও।

**কোথায়:** VS Code, `js-practice/l11/15-fix-no-exit/` folder, file `noexit.js`।

**কীভাবে:**
1. `boxes` 0 দিয়ে `node l11/15-fix-no-exit/noexit.js` চালাও, তারপর `echo $?`।
2. Guard-এর দুটো কাজ কী কী?
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `boxes = 0` | ভুলের বার্তা (`console.error`) "বক্স এক থেকে বিশের মধ্যে হতে হবে…", exit code 1 |
| `boxes = 3` | `অর্ডার নেওয়া হলো` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/15-fix-no-exit/15-fix-no-exit.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
