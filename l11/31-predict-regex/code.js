const bdPhone = /^01[3-9]\d{8}$/;
console.log(bdPhone.test("01912345678"));
console.log(bdPhone.test("01812345678 "));
console.log(bdPhone.test("8801712345678"));
console.log(bdPhone.test("01512345678"));
console.log(/ভাত/.test("মুরগি ভাত"));
