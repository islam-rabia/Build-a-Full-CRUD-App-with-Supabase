import { client } from "../client.js";
import { changeImageProduct } from "./change-img-product.js";
import { updateQuantity } from "./update-quantity.js";

async function getAllData() {
  let { data, error } = await client
    .from("data")
    .select(`*, product_details(*)`);

  if (error) {
    console.error(error);
  }

  getQueryParams(data);
}

function getQueryParams(products) {
  let params = new URLSearchParams(window.location.search);
  let productId = +params.get("productId");

  let findProduct = products.find((ele) => ele.id === productId);
  if (findProduct) {
    handleProductsDetails(findProduct);
  }
}

let app = document.querySelector("#product-details");
function handleProductsDetails(product) {
  let {
    description,
    dimensions,
    brand,
    material,
    image_url,
    quantity,
    stoke,
    weight
  } = product.product_details;
  let { id, title, image_url: url, price } = product;

  app.innerHTML = `
      <figure>
        <img src="${url}" alt="" />
      </figure>
      <div class="product-detail">
        <div class="slider">
          <ul class="image-list">
            <li>
              <img src="${image_url}/image1.png" alt="" />
            </li>
            <li>
              <img src="${image_url}/image2.png" alt="" />
            </li>
            <li>
              <img src="${image_url}/image3.png" alt="" />  
            </li>
          </ul>
        </div>

        <div class="product-title">
          <nav>
            <ul>
              <li><a href="./index.html">Home</a></li>
              <li><a href="./products-list.html">Products</a></li>
              <li>${title}</li>
            </ul>
          </nav>
          <h3>${title}</h3>
          <span>$${price}</span>
          <p>
            ${description}
          </p>

          <ul class="product-info">
            <li>
              <div class="icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-tag-icon lucide-tag"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>
                <h4>Brand</h4>
              </div>
              <p>${brand}</p>
            </li>
            <li>
              <div class="icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layers-icon lucide-layers"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>
                <h4>Material</h4>
              </div>
              <p>${material}</p>
            </li>
            <li>
              <div class="icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-box-icon lucide-box"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
                <h4>Dimensions</h4>
              </div>
              <p>${dimensions}</p>
            </li>
            <li>
              <div class="icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-weight-icon lucide-weight"><circle cx="12" cy="5" r="3"/><path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"/></svg>
                <h4>Weight</h4>
              </div>
              <p>${weight}</p>
            </li>
            <li>
              <div class="icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package-icon lucide-package"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/></svg>
                <h4>Quantity in Stock</h4>
              </div>
              <p>${stoke}</p>
            </li>
          </ul>

          <div class="quantity">
            <h4>Quantity</h4>
            <ul class="increment_decrement">
              <li>
                <button type="button" class="btn-increment" data-id="${id}">+</button>
              </li>
              <li>
                <p id="quantity" class="quantity-${id}" data-id="${id}">${quantity}</p>
              </li>
              <li>
                <button type="button" class="btn-decrement" data-id="${id}">-</button>
              </li>
            </ul>
          </div>

          <div class="btn-actions">
            <button type="button" class="add-to-cart">
              <i data-lucide="shopping-cart"></i>
              <span>Add to Cart</span>
            </button>

            <button type="button" class="add-to-wishlist">
              <i data-lucide="heart"></i>
              <span>Add to Wishlist</span>
            </button>
          </div>

          <div class="details">
            <div class="delivery">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-truck-icon lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
              <div>
                <h4>Free Delivery</h4>
                <p>One orders over $50</p>
              </div>
            </div>
            <div class="warranty">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check-icon lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
              <div>
                <h4>Warranty</h4>
                <p>1 year warranty</p>
              </div>
            </div>
            <div class="secure-payment">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock-keyhole-icon lucide-lock-keyhole"><circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/></svg>
              <div>
                <h4>Secure Payment</h4>
                <p>100% secure payment</p>
              </div>
            </div>
          </div>

        </div>
      </div>
  `;

  changeImageProduct();

  let btnIncrement = document.querySelector(".btn-increment");
  btnIncrement.addEventListener("click", () => {
    let productId = +btnIncrement.dataset.id;
    updateQuantity(productId, "increment");
  });

  let btnDecrement = document.querySelector(".btn-decrement");
  btnDecrement.addEventListener("click", () => {
    let productId = +btnDecrement.dataset.id;
    updateQuantity(productId, "decrement");
  });
}

getAllData();
