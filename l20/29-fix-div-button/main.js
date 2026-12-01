const like = document.querySelector("#like");
const likes = document.querySelector("#likes");
let count = 0;

like.addEventListener("click", () => {
  const on = like.getAttribute("aria-pressed") !== "true";
  count += on ? 1 : -1;
  like.setAttribute("aria-pressed", String(on));
  like.textContent = on ? "♥ ভালো লেগেছে" : "♡ ভালো লাগা";
  likes.textContent = `${count} জন`;
});
