let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];


function displayWishlist(){

let output = "";


if(wishlist.length === 0){

document.getElementById("wishlistItems").innerHTML =
"<h2>No Products In Wishlist ❤️</h2>";

return;

}


wishlist.forEach((item,index)=>{


output += `

<div class="wishlist-item">


<img src="${item.image}" alt="${item.name}">


<div class="wishlist-info">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

</div>


<button class="remove-btn" onclick="removeWishlist(${index})">

Remove

</button>


</div>

`;

});


document.getElementById("wishlistItems").innerHTML=output;


}



function removeWishlist(index){

wishlist.splice(index,1);

localStorage.setItem("wishlist",JSON.stringify(wishlist));

displayWishlist();

}


displayWishlist();