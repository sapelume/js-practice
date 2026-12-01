// AI লিখেছে (দেখতে ঠিক!): title থেকে #tag-গুলো, ছোট হাতে, একবার করে, যে ক্রমে এসেছে
function uniqueTags(text) {
  const tags = text.split(" ").filter((w) => w.startsWith("#"));
  return [...new Set(tags)];
}

module.exports = { uniqueTags };
