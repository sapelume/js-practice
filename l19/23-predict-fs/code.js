const { writeFile, readFile } = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");

async function main() {
  const file = path.join(os.tmpdir(), `l19-${process.pid}.json`);
  await writeFile(file, JSON.stringify({ title: "বাজার", done: false }));

  const text = await readFile(file, "utf8");
  console.log(typeof text, JSON.parse(text).title);

  const raw = await readFile(file);
  console.log(typeof raw, Buffer.isBuffer(raw));

  try {
    await readFile(path.join(os.tmpdir(), "নেই-এমন-file.json"), "utf8");
  } catch (e) {
    console.log(e.code);
  }

  await writeFile(file, "নতুন");
  console.log(await readFile(file, "utf8"));
}

main();
