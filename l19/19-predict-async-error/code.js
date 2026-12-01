async function risky(n) {
  if (n > 2) throw new Error(`${n} বেশি`);
  return n * 10;
}

async function main() {
  for (const n of [1, 2, 3, 4]) {
    try {
      console.log("ফল", await risky(n));
    } catch (e) {
      console.log("ধরা:", e.message);
      break;
    } finally {
      console.log("ঘুরলাম", n);
    }
  }
  risky(9).catch((e) => console.log("পরে ধরা:", e.message));
  console.log("main শেষ");
}

main();
