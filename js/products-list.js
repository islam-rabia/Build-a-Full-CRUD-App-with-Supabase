import { client } from "../client.js";

async function renderProducts() {
  let { data, error } = await client
    .from("data")
    .select(`*, categories(*), product_details(*)`);

  if (error) {
    console.error(error);
    return;
  }

  console.log(data);

  let app = document.querySelector(".products-list");
  app.innerHTML = data
    .map((ele) => {
      let {
        id,
        image_url,
        title,
        categories: { name },
        product_details: { description },
        price
      } = ele;

      return `
      <li class="product-${id}">
        <figure>
          <img src="${image_url}" alt="" />
          <div class="increment-decrement">
            <button title="increment" class="btn-increment" data-id="1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus-icon lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
            </button>
            <p id="quantity" class="quantity-1" data-id="1">0</p>
            <button title="decrement" class="btn-decrement" data-id="1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus-icon lucide-minus"><path d="M5 12h14"></path></svg>
            </button>
          </div>
        </figure>
        <div class="product-title">
          <a href="./product-details.html?productId=${id}">
            <h3>${title}</h3>
          </a>
          <p>
            ${description}
          </p>
          <span>Category: ${name}</span>
          <div class="product-info">
            <button type="button" class="add-to-cart">Add Cart</button>
            <span>$${price}</span>
          </div>
        </div>
      </li>
    `;
    })
    .join("");
}

renderProducts();
