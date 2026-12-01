// ঠিক code (বদলাবে না)
function grade(marks) {
  if (typeof marks !== "number" || marks < 0 || marks > 100) throw new RangeError("নম্বর 0 থেকে 100");
  if (marks >= 80) return "A+";
  if (marks >= 70) return "A";
  if (marks >= 60) return "A-";
  if (marks >= 50) return "B";
  if (marks >= 40) return "C";
  if (marks >= 33) return "D";
  return "F";
}

module.exports = { grade };
