# Mini code: settings মেশানো

**কী করবে:** `mergeSettings(defaults, user)`: defaults-এর ওপর user-এর পছন্দ বসানো নতুন object; user-এর value `undefined` হলে defaults-এরটা থাকবে। কোনোটাই বদলাবে না।

**কোথায়:** VS Code, `js-practice/l15/mc2-settings/` folder, file `settings.js`।

**কীভাবে:**
1. প্রথমে `{ ...defaults }`।
2. `Object.entries(user)`-এ যেটা undefined নয়, সেটা বসাও।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `mergeSettings({"theme": "light", "lang": "bn", "size": 16}, {"theme": "dark"})` | `{"theme":"dark","lang":"bn","size":16}` |
| `mergeSettings({theme: "light", lang: "bn"}, {theme: undefined, lang: "en"})` | `"{\"theme\":\"light\",\"lang\":\"en\"}"` |
| `mergeSettings(a, {"theme": "dark"})`, যেখানে `a = {"theme": "light"}` | ফেরত `{"theme": "dark"}`; তারপর `a` হয় `{"theme": "light"}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/mc2-settings/mc2-settings.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
