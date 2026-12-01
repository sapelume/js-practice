const DIGITS = "০১২৩৪৫৬৭৮৯";

function toBangla(n) {
  return String(n).replace(/\d/g, (d) => DIGITS[d]);
}

module.exports = { toBangla };
