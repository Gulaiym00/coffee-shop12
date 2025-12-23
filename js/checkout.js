let list = document.querySelector(".list");
let totalPriceText = document.querySelector(".total-p .p");
let totalTaxText = document.querySelector(".tax .t");
let total = document.querySelector(".total .t");
readCheckout();
function readCheckout() {
  list.innerHTML = "";
  let orderData = JSON.parse(localStorage.getItem("orders")) || [];
  let totalSum = localStorage.getItem("sum") || 0;
  totalPriceText.innerText = `$${totalSum}`;
  totalTaxText.innerText = `$${(totalSum / 100) * 5}`;
  total.innerText = "$" + (totalSum - (totalSum / 100) * 5);
  orderData.forEach((el) => {
    let card = document.createElement("div");
    card.classList.add("title-card");
    let name = document.createElement("h5");
    name.innerText = el.name;
    let price = document.createElement("h5");
    price.innerText = `$${el.subPrice}`;
    let count = document.createElement("p");
    count.innerText = `${el.count}x`;

    card.append(name, price);
    list.append(card);
  });
}
