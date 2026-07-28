const products = [
{
id:1,
name:"Nike Running Shoes",
price:2999,
image:"images/nike running shoe.jpg",
rating:"⭐⭐⭐⭐⭐"
},
{
id:2,
name:"Apple Watch",
price:14999,
image:"images/apple watch.jpg",
rating:"⭐⭐⭐⭐⭐"
},
{
id:3,
name:"Wireless Headphones",
price:2499,
image:"images/Wireless Headphones.jpg",
rating:"⭐⭐⭐⭐"
},
{
id:4,
name:"Gaming Mouse",
price:999,
image:"images/gaming mouse.jpg",
rating:"⭐⭐⭐⭐"
},
{
id:5,
name:"Laptop",
price:55999,
image:"images/laptop.jpg",
rating:"⭐⭐⭐⭐⭐"
},
{
id:6,
name:"Smart Phone",
price:24999,
image:"images/Smart Phone.jpg",
rating:"⭐⭐⭐⭐⭐"
},
{
id:7,
name:"Bluetooth Speaker",
price:1899,
image:"images/bluetooth speaker.jpg",
rating:"⭐⭐⭐⭐"
},
{
id:8,
name:"School Bag",
price:899,
image:"images/School Bag.jpg",
rating:"⭐⭐⭐⭐"
},
{
id:9,
name:"Office Chair",
price:4999,
image:"images/office chair.jpg",
rating:"⭐⭐⭐⭐⭐"
},
{
id:10,
name:"LED TV",
price:34999,
image:"images/led tv.jpg",
rating:"⭐⭐⭐⭐⭐"
}
];

// Display Products
function displayProducts(data){

let output="";

data.forEach(function(item){

output += `
<div class="product">

    <img src="${item.image}" alt="${item.name}">

    <h3>${item.name}</h3>

    <h4>${item.rating}</h4>

    <p>₹${item.price}</p>

    <button onclick="addToCart(${item.id})">
        Add To Cart
    </button>

</div>
`;

});

document.getElementById("products").innerHTML = output;

}

displayProducts(products);

// Add To Cart
function addToCart(id){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = products.find(function(item){
        return item.id === id;
    });

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " Added To Cart Successfully!");
}

// Search
const searchBox = document.getElementById("searchBox");

searchBox.addEventListener("keyup", function(){

    let text = this.value.toLowerCase();

    let filtered = products.filter(function(item){

        return item.name.toLowerCase().includes(text);

    });

    displayProducts(filtered);

});

// Sort
const sort = document.getElementById("sort");

sort.addEventListener("change", function(){

    let sorted = [...products];

    if(this.value === "Low To High"){

        sorted.sort(function(a,b){
            return a.price - b.price;
        });

    }

    else if(this.value === "High To Low"){

        sorted.sort(function(a,b){
            return b.price - a.price;
        });

    }

    displayProducts(sorted);

});