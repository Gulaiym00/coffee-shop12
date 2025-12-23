let imageInput = document.querySelector(".image");
let nameInput = document.querySelector(".name");
let priceInput = document.querySelector(".price");
let createBtn = document.querySelector(".createBtn");

createBtn.addEventListener("click", () => {
  let data = JSON.parse(localStorage.getItem("products")) || [];
  let obj = {
    name: nameInput.value,
    image: imageInput.value,
    price: priceInput.value,
    id: Date.now(),
  };
  data.push(obj);
  localStorage.setItem("products", JSON.stringify(data));
  imageInput.value = "";
  nameInput.value = "";
  priceInput.value = "";
});
