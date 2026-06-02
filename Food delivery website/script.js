// Welcome Message

function showWelcome(){

    alert("Welcome to FoodExpress!");

}


// Cart Array

let cart = [];

let total = 0;


// Add To Cart

function addToCart(item, price){

    cart.push({item, price});

    total += price;

    displayCart();

}


// Display Cart

function displayCart(){

    let cartItems =
    document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach((food)=>{

        let li =
        document.createElement("li");

        li.innerHTML =
        `${food.item} - ₹${food.price}`;

        cartItems.appendChild(li);

    });

    document.getElementById("total")
    .innerHTML = `Total: ₹${total}`;

}


// Place Order

function placeOrder(){

    if(cart.length === 0){

        alert("Your cart is empty!");

    }
    else{

        alert("Order Placed Successfully!");

    }

}