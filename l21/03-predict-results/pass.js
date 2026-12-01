function isPass(marks) {
  return marks >= 33;
}

function label(marks) {
  return isPass(marks) ? "পাস" : "ফেল";
}

module.exports = { isPass, label };
