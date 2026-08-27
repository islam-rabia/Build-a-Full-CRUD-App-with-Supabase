function changeImageProduct() {
  let imgLists = document.querySelectorAll(".image-list li");

  imgLists.forEach((ele) => {
    ele.addEventListener("click", () => {
      imgLists.forEach((item) => {
        item.classList.remove("active");
      });
      ele.classList.add("active");
      changesSrcImage(ele);
    });
  });
}

function changesSrcImage(ele) {
  let app = document.querySelector("#product-details figure img");

  app.src = ele.querySelector("img").src;
}

export { changeImageProduct };
