// ঠিক code (বদলাবে না)
function average(list) {
  if (list.length === 0) throw new Error("খালি তালিকা");
  for (const n of list) {
    if (typeof n !== "number") throw new TypeError("শুধু সংখ্যা");
  }
  const sum = list.reduce((s, n) => s + n, 0);
  return Math.round((sum / list.length) * 100) / 100;
}

module.exports = { average };
