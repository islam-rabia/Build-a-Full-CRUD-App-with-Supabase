import { updateQuantity } from "./update-quantity.js";

function quantityEvents(parent) {
  let btnIncrements = parent.querySelectorAll(".btn-increment");
  btnIncrements.forEach((btn) => {
    btn.addEventListener("click", () => {
      let productId = +btn.dataset.id;
      updateQuantity(productId, "increment");
    });
  });

  let btnDecrements = parent.querySelectorAll(".btn-decrement");
  btnDecrements.forEach((btn) => {
    btn.addEventListener("click", () => {
      let productId = +btn.dataset.id;
      updateQuantity(productId, "decrement");
    });
  });
}

export { quantityEvents };
