import { orderSummary } from "../cart/order-summary.js";
import { updateQuantity } from "./update-quantity.js";

function quantityEvents(parent) {
  let orderSummaryList = document.querySelector(".order-summary-list");

  let btnIncrements = parent.querySelectorAll(".btn-increment");
  btnIncrements.forEach((btn) => {
    btn.addEventListener("click", async () => {
      let productId = +btn.dataset.id;
      await updateQuantity(productId, "increment");

      if (orderSummaryList) {
        let subtotalEle = orderSummaryList.querySelector(
          ".subtotal .subtotal-price"
        );
        let totalPriceEle = parent.querySelector(".total-price span");
        await orderSummary();
        totalPriceEle.textContent = subtotalEle.textContent;
      }
    });
  });

  let btnDecrements = parent.querySelectorAll(".btn-decrement");
  btnDecrements.forEach((btn) => {
    btn.addEventListener("click", async () => {
      let productId = +btn.dataset.id;
      await updateQuantity(productId, "decrement");

      if (orderSummaryList) {
        let subtotalEle = orderSummaryList.querySelector(
          ".subtotal .subtotal-price"
        );
        let totalPriceEle = parent.querySelector(".total-price span");

        await orderSummary();
        totalPriceEle.textContent = subtotalEle.textContent;
      }
    });
  });
}

export { quantityEvents };
