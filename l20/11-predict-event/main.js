console.log("file চলল");
let clicks = 0;
for (const btn of document.querySelectorAll("button")) {
  btn.addEventListener("click", (event) => {
    clicks++;
    console.log(event.target.textContent, clicks);
  });
}
document.querySelector("#a").addEventListener("click", () => console.log("আরেকটা listener"));
console.log("listener বসানো শেষ");
