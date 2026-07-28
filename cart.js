// Get cart data from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Cart
function displayCart() {

    let output = "";
    let total = 0;

    if (cart.length === 0) {
        document.getElementById("cartItems").innerHTML =
            "<h2>Your Cart is Empty 🛒</h2>";
        document.getElementById("totalPrice").innerHTML =
            "Total : ₹0";
        return;
    }

    cart.forEach((item, index) => {

        total += item.price;

        output += `
        <div class="cart-item">

            <div class="img-box">
                <img src="${item.image}" alt="${item.name}">
            </div>

            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>

            <button class="remove" onclick="removeItem(${index})">
                Remove
            </button>

        </div>
        `;
    });

    document.getElementById("cartItems").innerHTML = output;
    document.getElementById("totalPrice").innerHTML =
        "Total : ₹" + total;
}

// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your Cart is Empty!");
        return;
    }

    alert("Order Placed Successfully! 🎉");

    cart = [];
    localStorage.removeItem("cart");
    displayCart();
}

// Load Cart
displayCart();
function goToCheckout(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){

        alert("Your cart is empty!");

    }else{

        window.location.href = "checkout.html";

    }

}
function goToCheckout(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){

        alert("Your Cart is Empty!");

    }
    else{

        window.location.href = "checkout.html";

    }

}