import { client } from "../client.js";
import { updateProduct } from "./update-product.js";

async function setValuesInputs(productId) {
  let inputsList = document.querySelector(".inputs-product-list");
  let inputName = inputsList.querySelector(".name-product input");
  let inputDesc = inputsList.querySelector(".desc-product input");
  let inputCategory = inputsList.querySelector(".category-product select");
  let inputPrice = inputsList.querySelector(".price-product input");
  let inputImageUrl = inputsList.querySelector(".image-product input");

  let { data: findProduct, error } = await client
    .from("data")
    .select(`*, categories(*)`)
    .eq("id", productId)
    .single();

  if (error) {
    console.error(error);
    return;
  }

  if (findProduct) {
    inputName.value = findProduct.title;
    inputDesc.value = findProduct.description;
    inputCategory.value = findProduct.categories.id;
    inputPrice.value = findProduct.price;
    inputImageUrl.value = findProduct.image_url;
  }

  updateProduct(
    productId,
    inputName,
    inputDesc,
    inputCategory,
    inputPrice,
    inputImageUrl
  );
}

export { setValuesInputs };
