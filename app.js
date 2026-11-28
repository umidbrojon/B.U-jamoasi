let menu = document.querySelector(".menu");
let close = document.querySelector(".close");
let navbar = document.querySelector(".navbar");
menu.addEventListener("click", () => {
  navbar.classList.add("active");
});
close.addEventListener("click", () => {
  navbar.classList.remove("active");
});
