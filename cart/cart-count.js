import { client } from "../client.js";

async function cartCount() {
  let { data, error } = await client.from("cart").select("*");

  if (error) {
    console.error(error);
    return;
  }

  let cartCountEle = document.querySelector(".cart-count");
  cartCountEle.innerHTML = data.length;
}

export { cartCount };
