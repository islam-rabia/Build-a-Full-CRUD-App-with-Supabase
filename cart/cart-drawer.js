function cartDrawer() {
  let cartBtn = document.querySelector(".cart-btn");
  let cartDrawer = document.querySelector(".cart-drawer");
  let btnClose = document.querySelector(".btn-close");
  let aside = document.querySelector("aside");
  let cartItem = document.querySelector(".cart-item");
  let navbarList = document.querySelectorAll(".navbar-list li");

  cartBtn.addEventListener("click", () => {
    cartDrawer.classList.toggle("active");
    aside.classList.toggle("active");
    cartItem.classList.add("active");
    navbarList.forEach((ele) => {
      if (ele.dataset.location === window.location.pathname) {
        ele.classList.remove("active");
      }
    });
  });

  btnClose.addEventListener("click", () => {
    cartDrawer.classList.remove("active");
    aside.classList.remove("active");
    cartItem.classList.remove("active");
    navbarList.forEach((ele) => {
      if (ele.dataset.location === window.location.pathname) {
        ele.classList.add("active");
      }
    });
  });

  aside.addEventListener("click", (e) => {
    if (e.target === aside) {
      aside.classList.remove("active");
      cartDrawer.classList.remove("active");
      cartItem.classList.remove("active");
      navbarList.forEach((ele) => {
        if (ele.dataset.location === window.location.pathname) {
          ele.classList.add("active");
        }
      });
    }
  });
}

export { cartDrawer };
