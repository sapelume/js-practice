const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function cook(name, ms) {
  console.log(name, "শুরু");
  await wait(ms);
  console.log(name, "শেষ");
}

cook("ভাত", 200);
cook("ডাল", 100);
console.log("টেবিল সাজাই");
