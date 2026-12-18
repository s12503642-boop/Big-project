let params = new URLSearchParams(window.location.search);
let id = Number(params.get("id"));    

let product;
for (let i = 0; i < products.length; i++) {
  if (products[i].id === id) {
    product = products[i];
  }
}

document.querySelector("#name").innerText  = product.name;
document.querySelector("#price").innerText = product.price + " ₪";
document.querySelector("#desc").innerText  = product.description;
document.title = product.name + " | QUDS Raw Materials";

let $mainImg = document.querySelector("#mainImg");
$mainImg.setAttribute("src", product.images[0]);
$mainImg.setAttribute("alt", product.name);

let $thumbs = document.querySelector("#thumbs");

for (let i = 0; i < product.images.length; i++) {
  let image = product.images[i];

  let $thumb = document.createElement("img");
  $thumb.setAttribute("src", image);
  $thumb.setAttribute("alt", product.name + " photo " + (i + 1));

  $thumb.addEventListener("click", function () {
    $mainImg.setAttribute("src", image);   
  });

  $thumbs.appendChild($thumb);
}

let cart = [];
let $count = document.querySelector("#count");
let $total = document.querySelector("#total");

document.querySelector("#addBtn").addEventListener("click", function () {
  cart.push(product);
  $count.innerText = cart.length;

  let total = 0;
  for (let j = 0; j < cart.length; j++) {
    total = total + cart[j].price;
  }
  $total.innerText = "Total: " + total + " ₪";
});