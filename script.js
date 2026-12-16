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


  $card.appendChild($img);
  $card.appendChild($name);
  $shop.appendChild($card);}

  let cart = [];

let $shop  = document.querySelector("#shop");
let $count = document.querySelector("#count");
let $total = document.querySelector("#total");

function updateCartSummary() {
  if ($count) {
    $count.innerText = cart.length;
  }

  let total = 0;
  for (let j = 0; j < cart.length; j++) {
    total = total + cart[j].price;
  }

  if ($total) {
    $total.innerText = "Total: " + total + " ₪";
  }
}

function showProducts(list) {
  if (!$shop) return;

  $shop.innerHTML = "";

  if (list.length === 0) {
    let $empty = document.createElement("p");
    $empty.classList.add("empty-msg");
    $empty.innerText = "No matching materials found in QUDS Raw Materials.";
    $shop.appendChild($empty);
    return;
  }

  for (let i = 0; i < list.length; i++) {
    let product = list[i];

    let $card = document.createElement("div");
    $card.classList.add("card");
    if (product.sale) {
      $card.classList.add("sale");
    }

    let $link = document.createElement("a");
    $link.setAttribute("href", "product.html?id=" + product.id);

    let $img = document.createElement("img");
    $img.setAttribute("src", product.images[0]);
    $img.setAttribute("alt", product.name);
    $link.appendChild($img);

    let $name = document.createElement("h3");
    $name.innerText = product.name;

    let $price = document.createElement("p");
    $price.classList.add("price");
    $price.innerText = product.price + " ₪";

    let $btn = document.createElement("button");
    $btn.classList.add("add-cart-btn");
    $btn.setAttribute("type", "button");
    $btn.innerText = "Add to cart";

    $btn.addEventListener("click", function () {
      cart.push(product);
      updateCartSummary();
    });

    $card.appendChild($link);
    $card.appendChild($name);
    $card.appendChild($price);
    $card.appendChild($btn);
    $shop.appendChild($card);
  }
}

if (typeof products !== "undefined") {
  showProducts(products);
}

function filterBy(category) {
  if (typeof products === "undefined") return;

  let filtered = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].category === category) {
      filtered.push(products[i]);
    }
  }
  showProducts(filtered);
}

// أزرار الفلترة المتوافقة مع فئات مواد QUDS Raw Materials
let $allBtn        = document.querySelector("#allBtn");
let $woodBtn       = document.querySelector("#woodBtn");
let $hardwareBtn   = document.querySelector("#hardwareBtn");
let $saleBtn       = document.querySelector("#saleBtn");

if ($allBtn) {
  $allBtn.addEventListener("click", function () {
    showProducts(products);
  });
}

if ($woodBtn) {
  $woodBtn.addEventListener("click", function () {
    filterBy("wood");
  });
}

if ($hardwareBtn) {
  $hardwareBtn.addEventListener("click", function () {
    filterBy("hardware");
  });
}

if ($saleBtn) {
  $saleBtn.addEventListener("click", function () {
    if (typeof products === "undefined") return;

    let filtered = [];
    for (let i = 0; i < products.length; i++) {
      if (products[i].sale) {
        filtered.push(products[i]);
      }
    }
    showProducts(filtered);
  });
}

let $search = document.querySelector("#search");

if ($search) {
  $search.addEventListener("input", function () {
    if (typeof products === "undefined") return;

    let text = $search.value.toLowerCase();
    let filtered = [];
    for (let i = 0; i < products.length; i++) {
      let name = products[i].name.toLowerCase();
      let category = productCategoryText(products[i]);
      if (name.includes(text) || category.includes(text)) {
        filtered.push(products[i]);
      }
    }
    showProducts(filtered);
  });
}

function productCategoryText(product) {
  if (!product.category) return "";
  return String(product.category).toLowerCase();
}