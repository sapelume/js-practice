// terminal-এর program চালিয়ে ফল দেখার সাহায্যকারী। বদলাবে না।
const { spawnSync } = require("node:child_process");
const path = require("node:path");

function runCli(file, args = []) {
  const r = spawnSync(process.execPath, [path.join(__dirname, file), ...args], { encoding: "utf8" });
  return { out: r.stdout.trim(), err: r.stderr.trim(), code: r.status };
}

module.exports = { runCli };
