import { orderSummary } from "../cart/order-summary.js";
import { updateQuantity } from "./update-quantity.js";

function quantityEvents(parent) {
  let orderSummaryList = document.querySelector(".order-summary-list");

  let btnIncrements = parent.querySelectorAll(".btn-increment");
  btnIncrements.forEach((btn) => {
    btn.addEventListener("click", async () => {
      let productId = +btn.dataset.id;
      await updateQuantity(productId, "increment");

      if (orderSummaryList) await orderSummary();
    });
  });

  let btnDecrements = parent.querySelectorAll(".btn-decrement");
  btnDecrements.forEach((btn) => {
    btn.addEventListener("click", async () => {
      let productId = +btn.dataset.id;
      await updateQuantity(productId, "decrement");

      if (orderSummaryList) await orderSummary();
    });
  });
}

export { quantityEvents };
