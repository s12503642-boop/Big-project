// 1. Our products: an array 
let products = [
  { name: "Wood", image: "images/wood.jpeg" },
  { name: "Handles", image: "images/Handles.jpeg" },
  { name: "Hinges", image: "images/Hinges.jpeg" },
  { name: "Accessories", image: "images/Accessories.jpeg" },
  { name: "Screws", image: "images/Screws.jpeg" }
];
// 2. The empty box in HTML
let $shop = document.querySelector("#shop");


// 3. Create and display product cards
for (let i = 0; i < products.length; i++) {
  let $card = document.createElement("div");
  $card.classList.add("card");

  let $img = document.createElement("img");
  $img.setAttribute("src", products[i].image);
  $img.setAttribute("alt", products[i].name);

  let $name = document.createElement("h3");
  $name.innerText = products[i].name;

  
















  
  $card.appendChild($img);
  $card.appendChild($name);
  $shop.appendChild($card);}
// Jana's Work: Search and Filter Functions
function openCategory(category) {
  window.location.href = "products.html?category=" + category;
}

// 7. The category buttons
let $allBtn = document.querySelector("#allBtn");
let $woodBtn = document.querySelector("#woodBtn");
let $handlesBtn = document.querySelector("#handlesBtn");
let $hingesBtn = document.querySelector("#hingesBtn");
let $accessoriesBtn = document.querySelector("#accessoriesBtn");
let $screwsBtn = document.querySelector("#screwsBtn");

$allBtn.addEventListener("click", function () {
  openCategory("all");
});

$woodBtn.addEventListener("click", function () {
  openCategory("wood");
});

$handlesBtn.addEventListener("click", function () {
  openCategory("handles");
});

$hingesBtn.addEventListener("click", function () {
  openCategory("hinges");
});

$accessoriesBtn.addEventListener("click", function () {
  openCategory("accessories");
});

$screwsBtn.addEventListener("click", function () {
  openCategory("screws");
});