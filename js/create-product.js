import { client } from "../client.js";

function createProduct() {
  let inputsList = document.querySelector(".inputs-product-list");
  let inputName = inputsList.querySelector(".name-product input");
  let inputDesc = inputsList.querySelector(".desc-product input");
  let inputCategory = inputsList.querySelector(".category-product input");
  let inputPrice = inputsList.querySelector(".price-product input");
  let btnAdd = document.querySelector(".btn-add");

  btnAdd.addEventListener("click", async () => {
    if (
      inputName.value !== "" &&
      inputDesc.value !== "" &&
      inputCategory.value !== "" &&
      inputPrice.value !== ""
    ) {
      let { data, error } = await client
        .from("data")
        .insert([
          {
            title: inputName.value,
            description: inputDesc.value,
            category: inputCategory.value,
            price: inputPrice.value
          }
        ])
        .select("*");

      if (error) {
        console.error(error);
        return;
      }

      console.log(data);
      inputName.value = "";
      inputCategory.value = "";
      inputPrice.value = "";
    } else {
      console.error("please file inputs");
    }
  });
}

export { createProduct };
