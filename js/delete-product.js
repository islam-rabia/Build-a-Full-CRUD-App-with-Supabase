import { client } from "../client.js";
import { readProduct } from "./read-product.js";

async function deleteProduct(productId) {
  let { data, error } = await client
    .from("data")
    .delete()
    .eq("id", productId)
    .select("*");

  if (error) {
    console.error(error);
    return;
  }

  console.log(data);
  readProduct();
}

export { deleteProduct };
