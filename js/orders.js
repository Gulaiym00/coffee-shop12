let list = document.querySelector(".list");
let totalPriceText = document.querySelector(".checkout .total span");

orderRead();
function orderRead() {
  list.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("orders")) || [];
  if (data.length === 0) {
    return (list.innerHTML = `
      <h1>Orders is not maded yet</h1>
    `);
  }
  data.forEach((el) => {
    // createElement
    let orderCard = document.createElement("div");
    orderCard.classList.add("order-card");
    let img = document.createElement("img");
    img.src = el.image;
    let orderTitle = document.createElement("div");
    orderTitle.classList.add("order-title");
    let name = document.createElement("h2");
    name.innerText = el.name;
    let price = document.createElement("h2");
    price.innerText = `$${el.subPrice}`;
    let counter = document.createElement("div");
    counter.classList.add("counter");
    let delBtn = document.createElement("button");
    delBtn.innerText = "delete order";
    let counterBlock = document.createElement("div");
    counterBlock.classList.add("counter-block");
    let minusBtn = document.createElement("button");
    minusBtn.innerText = "-";
    let count = document.createElement("p");
    count.innerText = `${el.count}x`;
    let plusBtn = document.createElement("button");
    plusBtn.innerText = "+";
    // append
    orderCard.append(img, orderTitle, counter);
    orderTitle.append(name, price);
    counter.append(delBtn, counterBlock);
    counterBlock.append(minusBtn, count, plusBtn);
    list.append(orderCard);
    // actions
    delBtn.addEventListener("click", () => {
      deleteFromOrder(el.id);
    });
    plusBtn.addEventListener("click", () => {
      increment(el.id);
      price.innerText = el.subPrice;
    });
    minusBtn.addEventListener("click", () => {
      decrement(el.id);
    });
    totalPriceSum();
  });
}

function deleteFromOrder(id) {
  let data = JSON.parse(localStorage.getItem("orders")) || [];
  data = data.filter((el) => el.id !== id);
  localStorage.setItem("orders", JSON.stringify(data));
  totalPriceSum();
  orderRead();
}
function increment(id) {
  let data = JSON.parse(localStorage.getItem("orders")) || [];
  data = data.map((el) => (el.id === id ? { ...el, count: el.count + 1 } : el));
  data = data.map((el) =>
    el.id === id ? { ...el, subPrice: el.price * el.count } : el
  );
  localStorage.setItem("orders", JSON.stringify(data));
  totalPriceSum();
  orderRead();
}
function decrement(id) {
  let data = JSON.parse(localStorage.getItem("orders")) || [];
  data = data.map((el) =>
    el.id === id
      ? {
          ...el,
          count: el.count > 1 ? el.count - 1 : el.count,
        }
      : el
  );
  data = data.map((el) =>
    el.id === id ? { ...el, subPrice: el.price * el.count } : el
  );
  localStorage.setItem("orders", JSON.stringify(data));
  totalPriceSum();
  orderRead();
}
function totalPriceSum() {
  let data = JSON.parse(localStorage.getItem("orders")) || [];
  let sum = localStorage.getItem("sum") || 0;
  sum = data.reduce((acc, el) => acc + +el.subPrice, 0);
  totalPriceText.innerHTML = sum;
  localStorage.setItem("sum", sum);
}
