import { client } from "../client.js";
import { readProduct } from "./read-product.js";

function updateProduct(
  productId,
  inputName,
  inputDesc,
  inputCategory,
  inputPrice,
  inputImageUrl
) {
  let btnEdit = document.querySelector("form .btn-edit");
  let section = document.querySelector(".edit-product");

  btnEdit.onclick = async () => {
    let { data, error } = await client
      .from("data")
      .update({
        title: inputName.value,
        description: inputDesc.value,
        category: inputCategory.value,
        price: inputPrice.value,
        image_url: `https://qzygeklhfdzinltvxnkc.supabase.co/storage/v1/object/public/image/${inputImageUrl.value}.png`
      })
      .eq("id", productId)
      .select();

    if (error) {
      console.error(error);
      return;
    }

    console.log(data);
    readProduct();
    section.classList.remove("show");
  };
}

export { updateProduct };
