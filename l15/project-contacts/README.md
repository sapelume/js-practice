# Bonus project (ঐচ্ছিক): রিনার customer-দের contact book

**কী করবে:** Contact book: প্রতিটা contact `{ name, phone, area }`। **Function:** `addContact(book, contact)` (name trim, 2 অক্ষরের কম হলে `"নাম অন্তত 2 অক্ষরের"`

- phone `01` দিয়ে শুরু 11 অঙ্ক না হলে `"ফোন নম্বর ঠিক নয়"` (Lesson 11-এর regex)
- একই phone আগে থাকলে `"এই নম্বর আগেই আছে"`
- নইলে নতুন **কপি** যোগ করে `null`)
- `findByArea(book, area)` → সেই এলাকার নামের array
- `updatePhone(book, name, phone)` → মিললে সেই contact-এর phone বদলায় আর `null`, না মিললে `"এই নামে কেউ নেই"`
- `exportBook(book)` → সাজানো JSON লেখা (2 space)
- `importBook(text)` → array। নিচে নমুনা চালিয়ে দেখাও।

**কোথায়:** VS Code, `js-practice/l15/project-contacts/` folder, file `contacts.js`।

**কীভাবে:**
1. আগে বাংলায় ধাপ।
2. প্রতিটা function আলাদা, watch mode-এ test।
3. phone যাচাই: `/^01\d{9}$/.test(phone)`।
4. শেষে নমুনা চালানো। Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `addContact(a, {"name": " নীলা ", "phone": "01711111111", "area": "রামপুরা"})`, যেখানে `a = []` | ফেরত `null`; তারপর `a` হয় `[{"name": "নীলা", "phone": "01711111111", "area": "রামপুরা"}]` |
| `addContact([], {"name": "ক", "phone": "01711111111", "area": "রামপুরা"})` | `"নাম অন্তত 2 অক্ষরের"` |
| `addContact([], {"name": "নীলা", "phone": "1711111111", "area": "রামপুরা"})` | `"ফোন নম্বর ঠিক নয়"` |
| `addContact([{"name": "নীলা", "phone": "01711111111", "area": "রামপুরা"}], {"name": "সুমি", "phone": "01711111111", "area": "বনশ্রী"})` | `"এই নম্বর আগেই আছে"` |
| `findByArea([{"name": "নীলা", "phone": "01711111111", "area": "রামপুরা"}, {"name": "সুমি", "phone": "01822222222", "area": "বনশ্রী"}], "রামপুরা")` | `["নীলা"]` |
| `updatePhone(a, "নীলা", "01933333333")`, যেখানে `a = [{"name": "নীলা", "phone": "01711111111"}]` | ফেরত `null`; তারপর `a` হয় `[{"name": "নীলা", "phone": "01933333333"}]` |
| `updatePhone([], "নীলা", "01933333333")` | `"এই নামে কেউ নেই"` |
| `exportBook([{"name": "নীলা", "phone": "01711111111"}])` | `"[\n  {\n    \"name\": \"নীলা\",\n    \"phone\": \"01711111111\"\n  }\n]"` |
| `importBook('[{"name":"নীলা"}]')` | `"[{\"name\":\"নীলা\"}]"` |

`node contacts.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `নীলা` / `2` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/project-contacts/project-contacts.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
