import { handleDataDrawer } from "../cart/handle-data-drawer.js";
import { client } from "../client.js";

async function handleAddCart(productId) {
  let { data: cartItem, error: errorItem } = await client
    .from("cart")
    .select("*")
    .eq("product_id", productId)
    .maybeSingle();

  if (errorItem) {
    console.error(errorItem);
    return;
  }

  if (cartItem == null) {
    let { error } = await client.from("cart").insert({
      product_id: productId
    });

    if (error) {
      console.log(error);
      return;
    }
  }

  let { data: details, error: errorDetails } = await client
    .from("product_details")
    .select("quantity")
    .eq("product_id", productId)
    .single();

  if (errorDetails) {
    console.error(errorDetails);
    return;
  }

  let { data: updateDetails, error: errorUpdate } = await client
    .from("product_details")
    .update({
      quantity: details.quantity + 1
    })
    .select("*")
    .eq("product_id", productId);

  if (errorUpdate) {
    console.error(errorUpdate);
    return;
  }

  let quantityElement = document.querySelector(`.quantity-${productId}`);

  let findProduct = updateDetails.find((ele) => ele.id === productId);
  quantityElement.innerHTML = findProduct.quantity;

  handleDataDrawer();
}

export { handleAddCart };
