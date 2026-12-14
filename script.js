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

