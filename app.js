// ==========================
// ShopEase JavaScript
// ==========================

// Search Button

const searchBtn = document.querySelector(".search button");

if(searchBtn){

    searchBtn.addEventListener("click", function(){

        window.location.href = "products.html";

    });

}

// Search Input Enter Key

const searchInput = document.querySelector(".search input");

if(searchInput){

    searchInput.addEventListener("keypress", function(e){

        if(e.key === "Enter"){

            window.location.href = "products.html";

        }

    });

}

// Welcome Message

window.onload = function(){

    console.log("Welcome to ShopEase");

};

// Shop Now Button Animation

const btn = document.querySelector(".btn");

if(btn){

btn.addEventListener("mouseover",function(){

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseout",function(){

btn.style.transform="scale(1)";

});

}