const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/mc1-attendance] ফল: absentees([\"নীলা\", \"সুমি\", \"রাকিব\"], [\"সুমি\"])", () => {
  assert.strictEqual(evalIn(F("attendance.js"), "JSON.stringify(absentees([\"নীলা\", \"সুমি\", \"রাকিব\"], [\"সুমি\"]))").value, "[\"নীলা\",\"রাকিব\"]", "`JSON.stringify(absentees([\"নীলা\", \"সুমি\", \"রাকিব\"], [\"সুমি\"]))` → আশা ছিল \"[\\\"নীলা\\\",\\\"রাকিব\\\"]\"");
});
test("[l14/mc1-attendance] ফল: attendanceLine([\"নীলা\", \"সুমি\", \"রাকিব\", \"তানিয়া\", \"মিম\"], [\"সুমি\", \"", () => {
  assert.strictEqual(evalIn(F("attendance.js"), "JSON.stringify(attendanceLine([\"নীলা\", \"সুমি\", \"রাকিব\", \"তানিয়া\", \"মিম\"], [\"সুমি\", \"তানিয়া\", \"মিম\"]))").value, "\"উপস্থিত 3/5, অনুপস্থিত: নীলা, রাকিব\"", "`JSON.stringify(attendanceLine([\"নীলা\", \"সুমি\", \"রাকিব\", \"তানিয়া\", \"মিম\"], [\"সুমি\", \"তানিয়া\", \"মিম\"]))` → আশা ছিল \"\\\"উপস্থিত 3/5, অনুপস্থিত: নীলা, রাকিব\\\"\"");
});
test("[l14/mc1-attendance] ফল: attendanceLine([\"ক\", \"খ\"], [\"খ\", \"ক\"])", () => {
  assert.strictEqual(evalIn(F("attendance.js"), "JSON.stringify(attendanceLine([\"ক\", \"খ\"], [\"খ\", \"ক\"]))").value, "\"উপস্থিত 2/2, সবাই এসেছে\"", "`JSON.stringify(attendanceLine([\"ক\", \"খ\"], [\"খ\", \"ক\"]))` → আশা ছিল \"\\\"উপস্থিত 2/2, সবাই এসেছে\\\"\"");
});
test("[l14/mc1-attendance] ফল: attendanceLine([\"ক\"], [\"অচেনা\"])", () => {
  assert.strictEqual(evalIn(F("attendance.js"), "JSON.stringify(attendanceLine([\"ক\"], [\"অচেনা\"]))").value, "\"উপস্থিত 0/1, অনুপস্থিত: ক\"", "`JSON.stringify(attendanceLine([\"ক\"], [\"অচেনা\"]))` → আশা ছিল \"\\\"উপস্থিত 0/1, অনুপস্থিত: ক\\\"\"");
});
