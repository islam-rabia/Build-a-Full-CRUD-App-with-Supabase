function closeSectionEdit() {
  let section = document.querySelector(".edit-product");
  let btnClose = section.querySelector(".btn-close");
  let btnsEdit = document.querySelectorAll(".btn-edit-delete .btn-edit");

  btnsEdit.forEach((btnEdit) => {
    btnEdit.addEventListener("click", () => {
      section.classList.add("show");
      section.classList.remove("hidden");
    });
  });

  btnClose.addEventListener("click", () => {
    section.classList.add("hidden");
    section.classList.remove("show");
  });
}

export { closeSectionEdit };
