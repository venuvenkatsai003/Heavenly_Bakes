// let filterItem=(category)=>{
//     console.log(category)
// }
function filterItem(category){
    let cards=document.querySelectorAll(".card")
    let button=document.querySelectorAll("#menu_btn>button")
    cards.forEach((card)=>{
        if(category=="all"){
            card.style.display="block"
        }
        else{
            if(card.classList.contains(category)){
                card.style.display="block"
            }
            else{
                card.style.display="none"
            }
        }
    })
    button.forEach((btn)=>{
        btn.classList.remove("active")
    })
    event.target.classList.add("active")
}
//! Add to cart
let cart = [];
let cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    let name = card.querySelector(".card_info>h2").innerText;
    let price = Number(card.querySelector(".card_info>p").innerText.replace("₹", "").replace("/-", ""));
    let quantity = card.querySelector(".card_quantity>.quantity");
    let image = card.querySelector("img").src;

    let plusBtn = card.querySelector(".plus");
    plusBtn.addEventListener("click", () => {
        quantity.innerText = Number(quantity.innerText) + 1;
    });

    let minusBtn = card.querySelector(".minus");
    minusBtn.addEventListener("click", () => {
        let current = Number(quantity.innerText);
        if (current > 0) {
            quantity.innerText = current - 1;
        }
    });

    let addBtn = card.querySelector(".addToCart>button");
    addBtn.addEventListener("click", () => {
        let qty = Number(quantity.innerText);
        if (qty > 0) {
            let existingItem = cart.find(item => item.name === name);

            if (existingItem) {
                existingItem.qty += qty;
            } else {
                cart.push({ name, price, qty, image :image });
                addBtn.classList.add("added");
            }

            quantity.innerText = 0;
            updateCart();
        } else {
            alert("Please add a minimum of 1 item");
        }
    });
});

function updateCart() {
    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach((item) => {
        totalQty += item.qty;
        totalPrice += item.price * item.qty;
    });

    document.getElementById("cart_quantity").innerText = totalQty;
    document.getElementById("cart_price").innerText = `₹${totalPrice.toFixed(2)}`;

    let sidebar_items = document.querySelector("#sidebar_items");
    sidebar_items.innerHTML = "";

     cart.forEach((item, index) => {
        sidebar_items.innerHTML += `
            <div class="items_info">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h1>${item.name}</h1>
                    <p>Quantity: ${item.qty}</p>
                    <h2>₹${(item.price * item.qty).toFixed(2)}</h2>
                </div>
                <button class="remove_btn" onclick="removeItem(${index})">✖</button>
            </div>
        `;
});
}
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// !cart
// let cart_icon=document.getElementById("cart_icon")
// let sidebar=document.getElementById("sidebar")
// cart_icon.addEventListener("click",()=>{
//     // sidebar.style.right="0px"
//     sidebar.style.display="block"
// })
// let close_sidebar=document.getElementById("close_sidebar")
// close_sidebar.addEventListener("click",()=>{
//     // sidebar.style.right="-300px"
//     sidebar.style.display="none"
// })
let cart_icon = document.getElementById("cart_icon");
let sidebar = document.getElementById("sidebar");
let close_sidebar = document.getElementById("close_sidebar");

// Open sidebar
cart_icon.addEventListener("click", () => {
    sidebar.classList.add("open");
});

// Close sidebar
close_sidebar.addEventListener("click", () => {
    sidebar.classList.remove("open");
});
