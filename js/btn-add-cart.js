import { handleAddCart } from "./handle-add-cart.js";

function btnAddCart() {
  let btnAddCart = document.querySelectorAll(".add-to-cart");

  btnAddCart.forEach((btn) => {
    btn.addEventListener("click", () => {
      let productId = +btn.dataset.id;

      handleAddCart(productId);
    });
  });
}

export { btnAddCart };
