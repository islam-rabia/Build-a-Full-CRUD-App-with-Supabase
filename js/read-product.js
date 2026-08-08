import { client } from "../client.js";
import { closeSectionEdit } from "./close-section-edit.js";
import { deleteProduct } from "./delete-product.js";
import { setValuesInputs } from "./setValues-inputs.js";

let app = document.querySelector("tbody");
async function readProduct() {
  let { data, error } = await client
    .from("data")
    .select(`*, categories(*)`)
    .order("id", "asc");

  if (error) {
    console.error(error);
    return;
  }

  console.log(data);

  app.innerHTML = data
    .map((item) => {
      let {
        id,
        image_url,
        title,
        description,
        categories: { name },
        price
      } = item;
      return `
      <tr class="product-${id}">
        <td>${id}</td>
        <td>
          <figure>
            <img src="${image_url}" alt="${title}" />
          </figure>
        </td>
        <td>${title}</td>
        <td>${description}</td>
        <td>${name}</td>
        <td>${price}</td>
        <td class="btn-edit-delete">
          <button class="btn-edit" data-id="${id}">Edit</button>
          <button class="btn-delete" data-id="${id}">Delete</button>
        </td>
      </tr>
    `;
    })
    .join("");

  let btnsEdit = document.querySelectorAll(".btn-edit-delete .btn-edit");
  btnsEdit.forEach((btn) => {
    btn.addEventListener("click", () => {
      let productId = +btn.dataset.id;
      setValuesInputs(productId);
    });
  });

  let btnsDelete = document.querySelectorAll(".btn-edit-delete .btn-delete");
  btnsDelete.forEach((btn) => {
    btn.addEventListener("click", () => {
      let productId = +btn.dataset.id;
      deleteProduct(productId);
    });
  });

  closeSectionEdit();
}

export { readProduct };
