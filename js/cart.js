
let cart = document.getElementById("cart-container")
let cartItems = JSON.parse(localStorage.getItem("cartItems"))

function cartRender () {
    cart.innerHTML = "";

    if(cartItems.length) {
        document.getElementById("cartNoThing").innerHTML = "";
        document.querySelector(".price_and_payment").style.display = "flex";
        cartItems.forEach(ele => {
            cart.innerHTML += `
        <div class="card" id="cart-${ele.id}">
            <div class="image"> <img src="${ele.photoLink}" alt=""> </div>
            <div class="products">
                <p class="product-name">${ele.name}</p>
                <p>category : ${ele.category}</p>
                <p>price : $${ele.price}</p>
                <p>total price : $${ele.price*ele.counter}</p>
                <div class="products-action">
                    <div class="counter">
                        <button class="btn btn-outline-secondary" onclick="decrease(${ele.id})">-</button>
                        <p>${ele.counter}</p>
                        <button class="btn btn-outline-secondary" onclick="increase(${ele.id})">+</button>
                    </div>
                    <button class="btn btn-danger" onclick="remove(${ele.id})">Remove From Cart</button>
                </div>
            </div>
        </div>
            `
        })
        totalPrice();
    }
    else {
        document.getElementById("cartNoThing").innerHTML = `<p>No Thing Added</p>`;
        document.querySelector(".price_and_payment").style.display = "none";
    }
}
document.addEventListener("DOMContentLoaded", cartRender);

function totalPrice() {
    let tp = document.querySelector(".price_and_payment h3")
    let count = cartItems.reduce((total, ele) => {
        return total + (ele.price * ele.counter);
    }, 0);
    tp.innerHTML = `Total Price : $${count}`;
}

function remove(id)
{
    let item = cartItems.find(ele => ele.id == id);
    item.counter = 0;

    cartItems = cartItems.filter(ele => ele.id != id);

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    cartRender ();
}

function increase(id)
{
    let item = cartItems.find(ele => ele.id == id);
    item.counter++;
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    cartRender ();
}
function decrease(id)
{
    let item = cartItems.find(ele => ele.id == id);
    item.counter--;

    if (item.counter <= 0) {
        cartItems = cartItems.filter(ele => ele.id != id);
    }

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    cartRender ();
}

//*==================

let favContainer = document.getElementById("fav-container")
let favItems = JSON.parse(localStorage.getItem("favItems")) || [];

function favRender() {
    favContainer.innerHTML = ``;

    if(favItems.length) {
        document.getElementById("favNoThing").innerHTML = "";
        favItems.forEach(ele => {
            favContainer.innerHTML += `
            <div class="fav-card">
                <div class="fav-card-content">
                    <h3>${ele.name}</h3>
                    <p>category : ${ele.category}</p>
                    <button class="btn btn-outline-danger" onclick="removeFav(${ele.id})">Remove From Favorite</button>
                </div>
                <div class="fav-image"><img src="${ele.photoLink}" alt=""></div>
            </div>
            `
    })
    }
    else {
        document.getElementById("favNoThing").innerHTML = `<p>No Thing Added</p>`
    }
}
document.addEventListener("DOMContentLoaded", favRender);

function removeFav(itemId)
{
    favItems = favItems.filter(ele => ele.id != itemId);
    localStorage.setItem("favItems", JSON.stringify(favItems));
    favRender();
}
