# Mini code: Logic Gym-এর leaderboard

**কী করবে:** `leaderboard(players)`: `{ name, xp }`-এর তালিকা থেকে বেশি xp আগে (সমান হলে নামের ক্রমে) `"1. নীলা — 320 XP"` আকারের লাইনের array। আসলটা বদলাবে না।

**কোথায়:** VS Code, `js-practice/l16/mc2-leaderboard/` folder, file `leaderboard.js`।

**কীভাবে:**
1. toSorted আর দুই ধাপের তুলনা (`||`)।
2. `map((p, i) => …)`-এ নম্বর `i + 1`। লেখায় লম্বা dash `—` আছে, brief থেকে copy করো, `-` দিলে test মিলবে না।
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `leaderboard([{"name": "সুমি", "xp": 210}, {"name": "নীলা", "xp": 320}, {"name": "রাকিব", "xp": 210}])` | `["1. নীলা — 320 XP","2. রাকিব — 210 XP","3. সুমি — 210 XP"]` |
| `leaderboard([])` | `[]` |
| `leaderboard(a)`, যেখানে `a = [{"name": "ক", "xp": 1}, {"name": "খ", "xp": 5}]` | ফেরত `["1. খ — 5 XP", "2. ক — 1 XP"]`; তারপর `a` হয় `[{"name": "ক", "xp": 1}, {"name": "খ", "xp": 5}]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/mc2-leaderboard/mc2-leaderboard.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
