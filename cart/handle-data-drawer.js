import { client } from "../client.js";
import { quantityEvents } from "../js/quantity-events.js";
import { cartCount } from "./cart-count.js";
import { deleteProduct } from "./delete-product.js";

async function handleDataDrawer() {
  let { data, error } = await client
    .from("cart")
    .select(`*, data(*), product_details(*)`);

  if (error) {
    console.error(error);
    return;
  }

  let app = document.querySelector(".cart-drawer-list");

  app.innerHTML = data
    .map((item) => {
      let {
        data: { id, image_url, price, title },
        product_details: { description, quantity }
      } = item;

      return `
      <li class="cart-item-${id}">
            <figure class="cart-item-image">
              <img src="${image_url}" alt="" />
            </figure>
            <div class="cart-info">
              <h2>${title}</h2>
              <p>${description.split(" ").slice(3, 13).join(" ")}</p>
              <span>$${price}</span>
            </div>
            <button title="remove" type="button" class="btn-remove" data-id="${id}">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-trash preview-icon"
              >
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                <path d="M3 6h18" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
            <div class="increment-decrement">
              <button type="button" title="increment" class="btn-increment" data-id="${id}">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-plus-icon lucide-plus"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </button>
              <p id="quantity" class="quantity quantity-${id}" data-id="${id}">${quantity}</p>
              <button title="decrement" type="button" class="btn-decrement" data-id="${id}">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-minus-icon lucide-minus"
                >
                  <path d="M5 12h14"></path>
                </svg>
              </button>
            </div>
          </li>
    `;
    })
    .join("");

  let cartCountEle = document.querySelector(".cart-count span");
  cartCountEle.innerHTML = `${data.length} items in your cart`;

  quantityEvents(app, data);
  cartCount();

  deleteProduct();
}

export { handleDataDrawer };
