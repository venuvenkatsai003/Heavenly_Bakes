const products = [

  {
    name: "Butter Croissant",
    price: 120,
    category: "croissant",
    image: "./Assets/Croissant.jpeg"
  },

  {
    name: "Chocolate Cake",
    price: 450,
    category: "cake",
    image: "./Assets/choclateCake.jpg"
  },

  {
    name: "Fresh Bread",
    price: 90,
    category: "bread",
    image: "./Assets/Bread.jpg"
  },

  {
    name: "Fruit Tart",
    price: 180,
    category: "fruitTart",
    image: "./Assets/fruitTart.jpg"
  },

  {
    name: "French Croissant",
    price: 140,
    category: "croissant",
    image: "./Assets/Croissant.jpeg"
  },

  {
    name: "Chocolate Pastry",
    price: 220,
    category: "cake",
    image: "./Assets/choclateCake.jpg"
  },

  {
    name: "Whole Wheat Bread",
    price: 110,
    category: "bread",
    image: "./Assets/Bread.jpg"
  },

  {
    name: "Mixed Berry Tart",
    price: 210,
    category: "fruitTart",
    image: "./Assets/fruitTart.jpg"
  }

];

const productContainer =
  document.getElementById("product-container");

const filterButtons =
  document.querySelectorAll("#menu_btn button");

let cart = [];

function renderProducts(category = "all") {

  productContainer.innerHTML = "";

  const filteredProducts =
    category === "all"
      ? products
      : products.filter(product =>
          product.category === category
        );

  filteredProducts.forEach(product => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">

      <div class="card-content">

        <h2>${product.name}</h2>

        <p class="price">
          ₹${product.price}
        </p>

        <div class="quantity-box">

          <button class="minus">-</button>

          <span class="quantity">1</span>

          <button class="plus">+</button>

        </div>

        <button class="add-btn">
          Add to Cart
        </button>

      </div>
    `;

    const quantityElement =
      card.querySelector(".quantity");

    let quantity = 1;

    card.querySelector(".plus")
      .addEventListener("click", () => {

        quantity++;

        quantityElement.innerText = quantity;

      });

    card.querySelector(".minus")
      .addEventListener("click", () => {

        if (quantity > 1) {

          quantity--;

          quantityElement.innerText = quantity;

        }

      });

    card.querySelector(".add-btn")
      .addEventListener("click", () => {

        addToCart(product, quantity);

      });

    productContainer.appendChild(card);

  });

}

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    renderProducts(button.dataset.category);

  });

});

function addToCart(product, quantity) {

  const existingItem =
    cart.find(item =>
      item.name === product.name
    );

  if (existingItem) {

    existingItem.quantity += quantity;

  } else {

    cart.push({
      ...product,
      quantity
    });

  }

  updateCart();

}

function updateCart() {

  const sidebarItems =
    document.getElementById("sidebar_items");

  const cartQuantity =
    document.getElementById("cart_quantity");

  const cartPrice =
    document.getElementById("cart_price");

  sidebarItems.innerHTML = "";

  let totalQuantity = 0;
  let totalPrice = 0;

  cart.forEach((item, index) => {

    totalQuantity += item.quantity;

    totalPrice += item.price * item.quantity;

    const div = document.createElement("div");

    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">

      <div>

        <h4>${item.name}</h4>

        <p>Qty: ${item.quantity}</p>

        <p>₹${item.price * item.quantity}</p>

      </div>

      <button onclick="removeItem(${index})">
        ✖
      </button>
    `;

    sidebarItems.appendChild(div);

  });

  cartQuantity.innerText = totalQuantity;

  cartPrice.innerText = `₹${totalPrice}`;

}

function removeItem(index) {

  cart.splice(index, 1);

  updateCart();

}

window.removeItem = removeItem;

const sidebar =
  document.getElementById("sidebar");

const cartIcon =
  document.getElementById("cart_icon");

const closeSidebar =
  document.getElementById("close_sidebar");

cartIcon.addEventListener("click", () => {

  sidebar.classList.add("open");

});

closeSidebar.addEventListener("click", () => {

  sidebar.classList.remove("open");

});

const menuToggle =
  document.getElementById("menu-toggle");

const navLinks =
  document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("show-menu");

});

renderProducts();