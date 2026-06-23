function toggleSlider() {
  let btnClose = document.querySelector(".btn-close");
  let btnOpen = document.querySelector(".btn-open");
  let header = document.querySelector("header");

  btnOpen.addEventListener("click", () => {
    header.classList.add("active");
  });

  btnClose.addEventListener("click", () => {
    header.classList.remove("active");
  });
}

export { toggleSlider };
