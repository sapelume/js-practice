function load(name) {
  try {
    console.log("খুলছি", name);
    if (name === "ভাঙা") throw new Error("পড়া গেল না");
    return "ঠিক";
  } catch (e) {
    console.log("ধরা পড়ল:", e.message);
    return "বাদ";
  } finally {
    console.log("বন্ধ করলাম", name);
  }
}

console.log(load("ভালো"));
console.log(load("ভাঙা"));
