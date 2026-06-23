function activeLink() {
  let navbarList = document.querySelectorAll(".navbar-list li");

  navbarList.forEach((btn) => {
    btn.addEventListener("click", () => {
      navbarList.forEach((item) => {
        item.classList.remove("active");
      });

      btn.classList.add("active");
    });
  });
}

export { activeLink };
