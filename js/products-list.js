import { client } from "../client.js";

async function renderProducts() {
  let { data, error } = await client.from("data").select("*");

  if (error) {
    console.error(error);
    return;
  }

  let app = document.querySelector(".products-list");
  app.innerHTML = data
    .map((ele) => {
      let { id, image_url, title, category, description, price } = ele;

      return `
      <li class="product-${id}">
        <figure>
          <img src="${image_url}" alt="" />
        </figure>
        <div class="product-title">
          <h3>${title}</h3>
          <p>
            ${description}
          </p>
          <span>Category: ${category}</span>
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
