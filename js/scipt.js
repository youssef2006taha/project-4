
//* products =============================================

let container = document.getElementById("products_container")
let card = [
    { id: 1,  photoLink: "./image/card2.jpg", name: "Wireless Earbuds X1", price: 250, category: "Accessories" },
    { id: 2,  photoLink: "./image/card2.jpg", name: "Bluetooth Speaker Mini", price: 320, category: "Tech" },
    { id: 3,  photoLink: "./image/card2.jpg", name: "Smart Watch Lite", price: 480, category: "Tech" },
    { id: 4,  photoLink: "./image/card2.jpg", name: "USB-C Fast Charger", price: 150, category: "Accessories" },
    { id: 5,  photoLink: "./image/card2.jpg", name: "Wireless Mouse Pro", price: 220, category: "Tech" },
    { id: 6,  photoLink: "./image/card2.jpg", name: "Gaming Keyboard RGB", price: 600, category: "Tech" },
    { id: 7,  photoLink: "./image/card2.jpg", name: "Laptop Stand Metal", price: 300, category: "Accessories" },
    { id: 8,  photoLink: "./image/card2.jpg", name: "Portable Powerbank 10000mAh", price: 350, category: "Tech" },
    { id: 9,  photoLink: "./image/card2.jpg", name: "Smartphone Tripod", price: 180, category: "Accessories" },
    { id: 10, photoLink: "./image/card2.jpg", name: "Bluetooth Headphones BT5", price: 420, category: "Tech" },

    { id: 11, photoLink: "./image/card2.jpg", name: "HD Webcam 1080p", price: 390, category: "Tech" },
    { id: 12, photoLink: "./image/card2.jpg", name: "Mechanical Keyboard Silent", price: 700, category: "Tech" },
    { id: 13, photoLink: "./image/card2.jpg", name: "Gaming Mouse RGB", price: 260, category: "Tech" },
    { id: 14, photoLink: "./image/card2.jpg", name: "USB Hub 4 Ports", price: 140, category: "Accessories" },
    { id: 15, photoLink: "./image/card2.jpg", name: "Phone Holder Magnetic", price: 110, category: "Accessories" },
    { id: 16, photoLink: "./image/card2.jpg", name: "Bluetooth Mini Keyboard", price: 280, category: "Accessories" },
    { id: 17, photoLink: "./image/card2.jpg", name: "Tablet Stand Adjustable", price: 200, category: "Accessories" },
    { id: 18, photoLink: "./image/card2.jpg", name: "Wireless Charger Pad", price: 190, category: "Tech" },
    { id: 19, photoLink: "./image/card2.jpg", name: "Smart Glasses Lite", price: 800, category: "Tech" },
    { id: 20, photoLink: "./image/card2.jpg", name: "Action Camera 4K", price: 950, category: "Tech" },

    { id: 21, photoLink: "./image/card2.jpg", name: "Mini Portable Fan USB", price: 120, category: "Accessories" },
    { id: 22, photoLink: "./image/card2.jpg", name: "Bluetooth Car Adapter", price: 160, category: "Accessories" },
    { id: 23, photoLink: "./image/card2.jpg", name: "Smart Home LED Strip", price: 300, category: "Tech" },
    { id: 24, photoLink: "./image/card2.jpg", name: "Laptop Cooling Pad", price: 320, category: "Tech" },
    { id: 25, photoLink: "./image/card2.jpg", name: "Noise Cancelling Earbuds", price: 500, category: "Tech" },
    { id: 26, photoLink: "./image/card2.jpg", name: "Smart Fitness Band", price: 280, category: "Tech" },
    { id: 27, photoLink: "./image/card2.jpg", name: "VR Headset Basic", price: 900, category: "Tech" },
    { id: 28, photoLink: "./image/card2.jpg", name: "Portable SSD 500GB", price: 750, category: "Tech" },
    { id: 29, photoLink: "./image/card2.jpg", name: "USB-C to HDMI Cable", price: 130, category: "Accessories" },
    { id: 30, photoLink: "./image/card2.jpg", name: "Wireless Rechargeable Lamp", price: 260, category: "Accessories" },

    { id: 31, photoLink: "./image/card2.jpg", name: "Smart Key Finder", price: 160, category: "Accessories" },
    { id: 32, photoLink: "./image/card2.jpg", name: "Bluetooth Smart Pen", price: 210, category: "Tech" },
    { id: 33, photoLink: "./image/card2.jpg", name: "Portable Mini Projector", price: 1100, category: "Tech" },
    { id: 34, photoLink: "./image/card2.jpg", name: "USB LED Light Strip", price: 90, category: "Accessories" },
    { id: 35, photoLink: "./image/card2.jpg", name: "Wireless Numeric Pad", price: 150, category: "Accessories" },
    { id: 36, photoLink: "./image/card2.jpg", name: "Smart Alarm Clock", price: 350, category: "Tech" },
    { id: 37, photoLink: "./image/card2.jpg", name: "Gaming Controller Wireless", price: 450, category: "Tech" },
    { id: 38, photoLink: "./image/card2.jpg", name: "USB-C Earphones", price: 140, category: "Accessories" },
    { id: 39, photoLink: "./image/card2.jpg", name: "Smart Power Strip Wifi", price: 300, category: "Tech" },
    { id: 40, photoLink: "./image/card2.jpg", name: "Portable Bluetooth Keyboard", price: 330, category: "Accessories" },

    { id: 41, photoLink: "./image/card2.jpg", name: "Phone Cooling Fan", price: 200, category: "Accessories" },
    { id: 42, photoLink: "./image/card2.jpg", name: "Wireless HDMI Transmitter", price: 700, category: "Tech" },
    { id: 43, photoLink: "./image/card2.jpg", name: "Smart Door Sensor", price: 180, category: "Tech" },
    { id: 44, photoLink: "./image/card2.jpg", name: "Rechargeable Desk Fan", price: 240, category: "Accessories" },
    { id: 45, photoLink: "./image/card2.jpg", name: "USB-C Docking Station", price: 850, category: "Tech" },
    { id: 46, photoLink: "./image/card2.jpg", name: "Portable Solar Charger", price: 450, category: "Tech" },
    { id: 47, photoLink: "./image/card2.jpg", name: "Bluetooth Fitness Scale", price: 380, category: "Tech" },
    { id: 48, photoLink: "./image/card2.jpg", name: "Noise-Isolation Headset", price: 560, category: "Tech" },
];


let favItems = JSON.parse(localStorage.getItem("favItems")) || [];

function favIcon(itemId) {
    if (favItems.find(ele => ele.id == itemId)) {
        return `<i class="fa-solid fa-heart" style="color: red;"></i>`;
    } else {
        return `<i class="fa-regular fa-heart"></i>`;
    }
}

function draw(c)
{
    container.innerHTML = "";
    c.forEach(ele => 
        container.innerHTML += `
        <div class="card item">
        <img src="${ele.photoLink}" class="card-img-top" alt="...">
        <div class="card-body">
            <h5 class="card-title">${ele.name}</h5>
            <p class="card-price">price : $${ele.price}</p>
            <p class="category">category : ${ele.category}</p>
            <div class="action">
                <span class="item-icon" id="fav-${ele.id}" onclick="addFav(${ele.id})">${favIcon(ele.id)}</span>
                <button class="btn btn-primary" id="add-${ele.id}" onclick="addCart(${ele.id})">Add to Cart</button>
                <button class="btn btn-danger" id="rem-${ele.id}" onclick="removeCart(${ele.id})">Remove From Cart</button>
            </div>
        </div>
    </div>
        `
    );
}

//*========

let cartItems = localStorage.getItem("cartItems") ? JSON.parse(localStorage.getItem("cartItems")) : [];
let showProducts = document.querySelector(".showProducts-products");

let showContaner = document.getElementById("showProducts")
document.getElementById("cartIcon").addEventListener("click" , () => {
    if(cartItems.length) {
        if(showContaner.style.display == "flex")
        {
            showContaner.style.display = "none";
        }
        else
        {
            showContaner.style.display = "flex";
        }
    }
    else {
        setTimeout(() => {window.location = "cart.html"}, 1000)
    }
})

let countProductsCart = document.getElementById("countProductsCart")
function counterCart()
{
let counter = 0
cartItems.forEach(ele => {
    counter += ele.counter;
})
if(counter){
    countProductsCart.style.display = "flex";
    if(counter >= 100){
        countProductsCart.innerHTML = "+99";
    }
    else
    {
        countProductsCart.innerHTML = counter;
    }
}
else{
    countProductsCart.style.display = "none";
}
}

function buttonAddRemove(itemId)
{
    let add = document.getElementById(`add-${itemId}`);
    let rem = document.getElementById(`rem-${itemId}`);

    let itemInCart = cartItems.find(ele => ele.id == itemId);

    if (itemInCart) {
        add.style.display = "none";
        rem.style.display = "inline";
    } else {
        add.style.display = "inline";
        rem.style.display = "none";
    }
}


function addCart(itemId)
{
    let item = card.find(ele => ele.id == itemId);

    cartItems.push({
        id : item.id,
        photoLink : item.photoLink,
        name : item.name,
        price : item.price,
        category : item.category,
        counter : 1
    })

    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    cartRender ();
    counterCart();
    buttonAddRemove(itemId);
}

function removeCart(itemId)
{
    cartItems = cartItems.filter(ele => ele.id != itemId);
    if(!cartItems.length){showContaner.style.display = "none";}

    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    cartRender ();
    counterCart();
    buttonAddRemove(itemId);
}

function cartRender () {
    showProducts.innerHTML = "";
    cartItems.forEach(ele => {
        showProducts.innerHTML += `
        <div class="showProducts-card" id="cart-${ele.id}">
                <p class="showProducts-name">${ele.name}</p>
                <div class="showProducts-counter">
                    <button class="btn btn-outline-secondary" onclick="decrease(${ele.id})">-</button>
                    <p class="showProducts-count">${ele.counter}</p>
                    <button class="btn btn-outline-secondary" onclick="increase(${ele.id})">+</button>
                </div>
                <p class="showProducts-price">price : $${ele.price * ele.counter}</p>
            </div>
        `
    })
}

function increase(id)
{
    let item = cartItems.find(ele => ele.id == id);
    item.counter++;
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    cartRender ();
    counterCart();
    buttonAddRemove(id);
}
function decrease(id)
{
    let item = cartItems.find(ele => ele.id == id);
    item.counter--;

    if (item.counter <= 0) {
        cartItems = cartItems.filter(ele => ele.id != id);
        if(!cartItems.length){showContaner.style.display = "none";}
    }

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    cartRender ();
    counterCart();
    buttonAddRemove(id);
}

//*========

function addFav(itemId) {
    let item = card.find(ele => ele.id == itemId);
    if (!item) return;

    if (favItems.some(ele => ele.id == itemId)) {
        favItems = favItems.filter(ele => ele.id != itemId);
    } else {
        favItems.push(item);
    }

    localStorage.setItem("favItems", JSON.stringify(favItems));

    const iconSpan = document.getElementById(`fav-${itemId}`);
    if (iconSpan) iconSpan.innerHTML = favIcon(itemId);
}

//*=====Search=====

let search_select = document.querySelector(".search-container .search-select");
let search_input = document.querySelector(".search-container .search-input");
let search_btn = document.querySelector(".search-container .search-btn");

let searchActive = false;

search_btn.addEventListener("click", () => {
    searchActive = true;
    drawProd();
});

search_select.addEventListener("change", () => {
    if(search_select.value == "All") {
        search_input.value = "";
        search_input.setAttribute("disabled", "");
        searchActive = false;
        drawProd();
    } else {
        search_input.removeAttribute("disabled");
    }
});

function drawProd() {
    let listToDraw = card;

    if(!search_input.hasAttribute("disabled") && searchActive && search_input.value.trim() !== "") {
        const query = search_input.value.trim().toLowerCase();

        if(search_select.value === "S_name") {
            listToDraw = card.filter(ele => ele.name.toLowerCase().includes(query));
        } else if(search_select.value === "S_category") {
            listToDraw = card.filter(ele => ele.category.toLowerCase().includes(query));
        }
    }

    draw(listToDraw);

    // تفعيل أزرار Cart و Favorite بعد الرسم
    listToDraw.forEach(prod => {
        buttonAddRemove(prod.id);
        const iconSpan = document.getElementById(`fav-${prod.id}`);
        if(iconSpan) iconSpan.innerHTML = favIcon(prod.id);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    // رسم المنتجات عند التحميل
    draw(card);

    // تفعيل أزرار Cart و Fav
    card.forEach(prod => {
        buttonAddRemove(prod.id);
        const iconSpan = document.getElementById(`fav-${prod.id}`);
        if(iconSpan) iconSpan.innerHTML = favIcon(prod.id);
    });

    // Cart
    cartRender();
    counterCart();

    // Disable search input في البداية
    search_input.setAttribute("disabled", "");
    searchActive = false;

    // إخفاء الكارت كونتينر لو فاضي
    if(!cartItems.length) showContaner.style.display = "none";
});
