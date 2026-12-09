import { client } from "../client.js";

async function orderSummary() {
  let { data, error } = await client
    .from("cart")
    .select(`*, data(*), product_details(*)`);
  if (error) {
    console.error(error);
    return;
  }

  subTotal(data);
  total();
}

function subTotal(products) {
  let orderSummaryList = document.querySelector(".order-summary-list");
  let subTotalEle = orderSummaryList.querySelector(".subtotal .subtotal-price");
  let span = orderSummaryList.querySelector(".subtotal span");

  span.innerHTML = `(${products.length} items)`;

  let result = 0;
  products.forEach((element) => {
    let { price } = element.data;
    let { quantity } = element.product_details;

    let subTotal = quantity * price;
    result = result + subTotal;
  });

  subTotalEle.innerHTML = `$${result}`;
}

function total() {
  let orderSummaryList = document.querySelector(".order-summary-list");
  let subTotalEle = orderSummaryList.querySelector(".subtotal .subtotal-price");
  let totalEle = orderSummaryList.querySelector(".total .total-price");
  let discountEle = orderSummaryList.querySelector(".discount .discount-price");

  let subTotal = +subTotalEle.innerHTML.replace("$", "");
  let discount = +discountEle.innerHTML.replace("%", "");

  let fixedDiscount = (subTotal * discount) / 100;
  let total = subTotal - fixedDiscount;

  totalEle.innerHTML = `$${total}`;
}

export { orderSummary };
