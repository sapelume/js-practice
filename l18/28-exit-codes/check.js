const text = process.argv[2];
const n = Number(text);

if (text === undefined) {
  console.log("একটা সংখ্যা দাও");
} else if (!Number.isInteger(n)) {
  console.error("পূর্ণ সংখ্যা নয়");
  process.exitCode = 1;
} else if (n < 0) {
  throw new RangeError("ঋণাত্মক চলবে না");
} else {
  console.log(n * 2);
}
