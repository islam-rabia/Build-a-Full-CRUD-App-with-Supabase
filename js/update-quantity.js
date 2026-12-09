import { client } from "../client.js";

async function updateQuantity(productId, action) {
  let { data: cartProduct, error: errorProduct } = await client
    .from("cart")
    .select("*")
    .eq("product_id", productId)
    .maybeSingle();

  if (errorProduct) {
    console.error(errorProduct);
    return;
  }

  if (cartProduct == null) {
    console.error("product is not in cart");
    return;
  }

  let { data, error } = await client
    .from("product_details")
    .select("*")
    .eq("product_id", productId)
    .single();

  if (error) {
    console.error(error);
    return;
  }

  let newQuantity;
  if (action === "increment") {
    newQuantity = data.quantity + 1;
  } else if (action === "decrement") {
    if (data.quantity === 1) return;
    newQuantity = data.quantity - 1;
  } else {
    console.error("invalid action");
    return;
  }

  let { data: updateData, error: updateError } = await client
    .from("product_details")
    .update({ quantity: newQuantity })
    .eq("product_id", productId)
    .select()
    .single();

  if (updateError) {
    console.error(updateError);
    return;
  }

  let parentList = document.querySelector(".products-list");
  if (parentList) {
    let quantityElement = parentList.querySelector(`.quantity-${productId}`);
    quantityElement.innerHTML = updateData.quantity;
  }

  let cartDrawer = document.querySelector(".cart-drawer-list");
  if (cartDrawer) {
    let quantityElement = cartDrawer.querySelector(`.quantity-${productId}`);
    quantityElement.innerHTML = updateData.quantity;
  }

  let parentCart = document.querySelector(".cart-list");
  if (parentCart) {
    let quantityElement = parentCart.querySelector(`.quantity-${productId}`);
    quantityElement.innerHTML = updateData.quantity;
  }
}

export { updateQuantity };
