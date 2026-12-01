const test = require("node:test");
const assert = require("node:assert");
const { slugify } = require("./slug.js");

test("ছোট হাতের অক্ষর", () => {
  assert.strictEqual(slugify("Hello"), "hello");
});

test("space-এর জায়গায় dash", () => {
  assert.strictEqual(slugify("Buy Milk Today"), "buy-milk-today");
});

test("পাশাপাশি অনেক space-এ একটাই dash, দুই পাশের space বাদ", () => {
  assert.strictEqual(slugify("  Buy   Milk "), "buy-milk");
});

test("! ? . , চিহ্ন বাদ", () => {
  assert.strictEqual(slugify("Done, finally!"), "done-finally");
});
