const form = document.querySelector("#order");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(data.get("item"));
  console.log(typeof data.get("qty"), data.get("qty"));
  console.log(data.get("size"));
  console.log(data.get("sugar"));
  console.log(data.get("cup"));
});
console.log("অপেক্ষায়");
