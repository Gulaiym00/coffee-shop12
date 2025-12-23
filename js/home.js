let list = document.querySelector(".list");
let modalWindow = document.querySelector(".bg");
let closModal = document.querySelector(".close-modal");
let orderLenth = document.querySelector(".order-length");
readProduct();
function readProduct() {
  list.innerHTML = "";
  let orderData = JSON.parse(localStorage.getItem("orders")) || [];

  let data = JSON.parse(localStorage.getItem("products")) || [];
  if (orderData.length == 0) {
    orderLenth.style.display = "none";
  } else {
    orderLenth.style.display = "block";
    orderLenth.innerText = orderData.length;
  }
  if (data.length === 0) {
    return (list.innerHTML = `<h1>Product is not available</h1>`);
  }
  data.forEach((el) => {
    // createElement
    let card = document.createElement("div");
    card.classList.add("card");
    let tools = document.createElement("div");
    tools.classList.add("tools");
    let delBtn = document.createElement("span");
    delBtn.innerHTML = '<ion-icon name="trash-outline"></ion-icon>';
    let editBtn = document.createElement("span");
    editBtn.innerHTML = '<ion-icon name="create-outline"></ion-icon>';
    let img = document.createElement("img");
    img.src = el.image;
    let title = document.createElement("div");
    title.classList.add("title");
    let info = document.createElement("div");
    info.classList.add("info");
    let name = document.createElement("h2");
    name.innerText = el.name;
    let price = document.createElement("h2");
    price.innerText = `$${el.price}.00`;
    let orderBtn = document.createElement("button");
    orderBtn.innerText = "to order";
    // append
    card.append(tools, img, title);
    tools.append(delBtn, editBtn);
    title.append(info, orderBtn);
    info.append(name, price);
    list.append(card);
    // actions
    card.addEventListener("mouseover", () => {
      tools.style.display = "flex";
    });
    card.addEventListener("mouseout", () => {
      tools.style.display = "none";
    });
    delBtn.addEventListener("click", () => {
      delProducts(el.id);
    });
    orderBtn.addEventListener("click", () => {
      addToOrder(el);
    });
    editBtn.addEventListener("click", () => {
      modalWindow.style.display = "flex";
    });
    closModal.addEventListener("click", () => {
      modalWindow.style.display = "none";
    });
  });
}
function delProducts(touchedID) {
  let data = JSON.parse(localStorage.getItem("products")) || [];
  data = data.filter((el) => el.id !== touchedID);
  localStorage.setItem("products", JSON.stringify(data));
  readProduct();
}
function addToOrder(item) {
  let data = JSON.parse(localStorage.getItem("orders")) || [];
  let isAdded = data.some((el) => el.id === item.id);
  if (isAdded) {
    alert("продукт уже добавлен");
    return;
  } else {
    alert("продукт успешно добавлен в корзину");
    data.push({ ...item, count: 1, subPrice: item.price });
    localStorage.setItem("orders", JSON.stringify(data));
  }
}
