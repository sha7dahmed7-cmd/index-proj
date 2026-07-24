// ================= PRODUCTS =================

const products = [
{
id:1,
name:"White Rose Bouquet",
category: "Flowers",
price:50,
image:"WhatsApp Image 2026-07-23 at 2.29.41 AM.jpeg"
},
{
id:2,
name:"White Tulip Bouquet",
category: "Flowers",
price:55
,
image:"WhatsApp Image 2026-07-23 at 2.29.40 AM.jpeg"
},
{
id:3,
name:"Pink Rose Bouquet",
category: "Flowers",
price:35,
image:"WhatsApp Image 2026-07-23n at 2.30.03 AM.jpeg"
},
{
id:4,
name:"Beige Rose Bouquet",
category: "Flowers",
price:45,
image:"WhatsApp Imajge 2026-07-23 at 2.29.44 AM.jpeg"
},

];

// ================= LOCAL STORAGE =================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= SHOW PRODUCTS =================

const productsContainer =
document.getElementById("products-container");

if(productsContainer){

productsContainer.innerHTML =
products.map(product=>`

<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<p>${product.category}</p>

<h3>${product.name}</h3>

<div class="price">
$${product.price}
</div>

<button class="btn"
onclick="addToCart(${product.id})">
Add to Cart
</button>

</div>

</div>

`).join("");

}

// ================= ADD TO CART =================

function addToCart(id){

const product =
products.find(item=>item.id===id);

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

updateCartCount();

alert(product.name + " added to cart!");

}

// ================= CART COUNT =================

function updateCartCount(){

const counter =
document.getElementById("cart-count");

if(counter){

counter.innerText = cart.length;

}

}

updateCartCount();
// ================= SHOW CART =================

const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const finalPriceElement = document.getElementById("final-price");

function displayCart() {

    if (!cartItems) return;

    if (cart.length === 0) {

        cartItems.innerHTML = "<h2>Your cart is empty.</h2>";

        if (totalPrice) {
            totalPrice.innerHTML = "$0";
        }

        return;
    }

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>${item.category}</p>

                <h4>$${item.price}</h4>

            </div>

            <button
            class="remove-btn"
            onclick="removeFromCart(${index})">

            Remove

            </button>

        </div>

        `;

    });

    if (totalPrice) {

        totalPrice.innerHTML = "$" + total;

    }

}

// ================= REMOVE PRODUCT =================

function removeFromCart(index) {

    cart.splice(index, 1);

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    displayCart();

    updateCartCount();

}

displayCart();
// ================= CONFIRM ORDER =================

const checkoutBtn = document.getElementById("checkout-btn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        alert("✅ Your order has been confirmed successfully!\n\nThank you for shopping with Flower House 🌸");

        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));

        displayCart();
        updateCartCount();

    });

}
// ================= CONTACT FORM =================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        document.getElementById("success-message").style.display = "block";

        contactForm.reset();

    });

}