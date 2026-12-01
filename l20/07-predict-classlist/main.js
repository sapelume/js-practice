const first = document.querySelector(".card");
console.log(first.classList.contains("featured"));
console.log(first.classList.toggle("open"));
console.log(first.classList.toggle("open"));
first.classList.remove("featured");
console.log(document.querySelectorAll(".featured").length);
console.log(first.classList.length);
