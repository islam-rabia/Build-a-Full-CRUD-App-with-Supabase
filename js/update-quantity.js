import { client } from "../client.js";

async function updateQuantity(productId, action) {
  let { data, error } = await client
    .from("product_details")
    .select("*")
    .eq("id", productId)
    .single();

  if (error) {
    console.error(error);
    return;
  }

  let newQuantity;
  if (action === "increment") {
    newQuantity = data.quantity + 1;
  } else if (action === "decrement") {
    newQuantity = data.quantity - 1;
  } else {
    console.error("invalid action");
    return;
  }

  let { data: updateData, error: updateError } = await client
    .from("product_details")
    .update({ quantity: newQuantity })
    .eq("id", productId)
    .select()
    .single();

  if (updateError) {
    console.error(updateError);
    return;
  }

  let quantityElement = document.querySelector(`.quantity-${productId}`);
  quantityElement.innerHTML = newQuantity;
}

export { updateQuantity };
