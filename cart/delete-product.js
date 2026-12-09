import { client } from "../client.js";
import { cartCount } from "./cart-count.js";
import { handleDataCart } from "./handle-data-cart.js";
import { handleDataDrawer } from "./handle-data-drawer.js";
import { orderSummary } from "./order-summary.js";

function deleteProduct() {
  let btnsRemove = document.querySelectorAll(".btn-remove");
  btnsRemove.forEach((btn) => {
    btn.addEventListener("click", async () => {
      let productId = +btn.dataset.id;

      let { data, error } = await client
        .from("cart")
        .delete()
        .select(`*, data(*), product_details(*)`)
        .eq("product_id", productId);

      if (error) {
        console.error(error);
        return;
      }

      let { data: dataUpdate, error: errorUpdate } = await client
        .from("product_details")
        .update({
          quantity: 0
        })
        .select("quantity")
        .eq("product_id", productId);

      if (errorUpdate) {
        console.error(errorUpdate);
        return;
      }

      let parentElements = document.querySelector(".products-list");
      if (parentElements) {
        let quantityEle = document.querySelector(`.quantity-${productId}`);
        quantityEle.innerHTML = dataUpdate;
      }

      let cartDrawer = document.querySelector(".cart-drawer-list");
      if (cartDrawer) handleDataDrawer();

      let cartList = document.querySelector(".cart-list");
      if (cartList) {
        await handleDataCart();
        await orderSummary();
      }

      cartCount();
    });
  });
}

export { deleteProduct };
