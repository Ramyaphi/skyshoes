// ==========================================
// SKYSHOES RESTAURANT SYSTEM
// ==========================================


// ==========================================
// PLAYER DATA
// ==========================================

let wallet = Number(localStorage.getItem("skyshoesWallet"));

if (localStorage.getItem("skyshoesWallet") === null) {
    wallet = 500;
}

let energy = Number(localStorage.getItem("skyshoesEnergy"));

if (localStorage.getItem("skyshoesEnergy") === null) {
    energy = 100;
}


// ==========================================
// FOOD MENU
// ==========================================

const menu = {

    pizza: {
        name: "Italian Pizza",
        icon: "🍕",
        price: 40,
        energy: 20,
        description: "Freshly baked pizza with delicious toppings."
    },

    burger: {
        name: "Classic Burger",
        icon: "🍔",
        price: 35,
        energy: 18,
        description: "A delicious burger for your hungry character."
    },

    noodles: {
        name: "Special Noodles",
        icon: "🍜",
        price: 30,
        energy: 15,
        description: "A warm bowl of flavourful noodles."
    },

    cake: {
        name: "Strawberry Cake",
        icon: "🍰",
        price: 25,
        energy: 10,
        description: "A sweet strawberry dessert."
    },

    icecream: {
        name: "Ice Cream",
        icon: "🍨",
        price: 20,
        energy: 8,
        description: "A refreshing frozen treat."
    },

    donut: {
        name: "Chocolate Donut",
        icon: "🍩",
        price: 15,
        energy: 7,
        description: "A soft and sweet chocolate donut."
    },

    coffee: {
        name: "Hot Coffee",
        icon: "☕",
        price: 15,
        energy: 10,
        description: "Enjoy a relaxing cup of coffee."
    },

    juice: {
        name: "Fresh Juice",
        icon: "🧃",
        price: 20,
        energy: 15,
        description: "A refreshing drink to recharge yourself."
    },

    milkshake: {
        name: "Chocolate Shake",
        icon: "🥤",
        price: 25,
        energy: 18,
        description: "A creamy chocolate milkshake."
    }

};


// ==========================================
// ORDER HISTORY
// ==========================================

let orderHistory = [];

try {

    orderHistory = JSON.parse(
        localStorage.getItem("skyshoesRestaurantOrders")
    ) || [];

} catch (error) {

    orderHistory = [];

}


// ==========================================
// SELECTED FOOD
// ==========================================

let selectedFood = null;


// ==========================================
// SAVE PLAYER DATA
// ==========================================

function savePlayerData() {

    localStorage.setItem(
        "skyshoesWallet",
        wallet
    );

    localStorage.setItem(
        "skyshoesEnergy",
        energy
    );

}


// ==========================================
// UPDATE PLAYER STATUS
// ==========================================

function updateRestaurantStatus() {

    document.getElementById("restaurantWallet")
        .textContent = wallet;

    document.getElementById("restaurantEnergy")
        .textContent = energy + "%";

    savePlayerData();

}


// ==========================================
// OPEN FOOD ORDER POPUP
// ==========================================

function orderFood(foodId) {

    const food = menu[foodId];

    if (!food) return;


    selectedFood = foodId;


    document.getElementById("orderIcon")
        .textContent = food.icon;

    document.getElementById("orderTitle")
        .textContent = food.name;

    document.getElementById("orderDescription")
        .textContent =
        food.description +
        " Price: " + food.price +
        " coins. Energy recovery: +" +
        food.energy + "%.";

    document.getElementById("orderMessage")
        .textContent = "";


    const confirmButton =
        document.getElementById("confirmOrder");

    confirmButton.disabled = false;

    confirmButton.textContent = "CONFIRM ORDER";


    document.getElementById("orderPopup")
        .classList.add("active");

}


// ==========================================
// CONFIRM FOOD ORDER
// ==========================================

function confirmFoodOrder() {

    if (!selectedFood) return;


    const food = menu[selectedFood];

    const message =
        document.getElementById("orderMessage");

    const confirmButton =
        document.getElementById("confirmOrder");


    // CHECK WALLET

    if (wallet < food.price) {

        message.textContent =
            "Not enough coins! You cannot afford this order.";

        return;

    }


    // DEDUCT MONEY

    wallet -= food.price;


    // RESTORE ENERGY

    energy += food.energy;

    energy = Math.min(100, energy);


    // CREATE ORDER RECORD

    const order = {

        name: food.name,

        icon: food.icon,

        price: food.price,

        energy: food.energy,

        date: new Date().toLocaleString()

    };


    // SAVE ORDER

    orderHistory.unshift(order);


    // KEEP ONLY RECENT 20 ORDERS

    orderHistory = orderHistory.slice(0, 20);


    localStorage.setItem(
        "skyshoesRestaurantOrders",
        JSON.stringify(orderHistory)
    );


    // SAVE PLAYER DATA

    savePlayerData();


    // UPDATE SCREEN

    updateRestaurantStatus();

    displayOrderHistory();


    // SHOW SUCCESS MESSAGE

    message.textContent =
        "Your order has been placed successfully! Enjoy your meal! 🎉";

    confirmButton.textContent = "ORDER PLACED ✓";

    confirmButton.disabled = true;


    showRestaurantNotification(
        food.name + " ordered successfully! 🍽️"
    );


    selectedFood = null;

}


// ==========================================
// DISPLAY ORDER HISTORY
// ==========================================

function displayOrderHistory() {

    const container =
        document.getElementById("orderHistory");

    container.innerHTML = "";


    if (orderHistory.length === 0) {

        container.innerHTML = `
            <p>You haven't ordered anything yet.</p>
        `;

        return;

    }


    orderHistory.forEach(function(order) {

        const card = document.createElement("div");

        card.className = "order-card";


        card.innerHTML = `

            <span>${order.icon}</span>

            <h3>${order.name}</h3>

            <p>Price: ${order.price} coins</p>

            <p>Energy gained: +${order.energy}%</p>

        `;


        container.appendChild(card);

    });

}


// ==========================================
// CLOSE ORDER POPUP
// ==========================================

function closeOrderPopup() {

    document.getElementById("orderPopup")
        .classList.remove("active");

    selectedFood = null;

}


// ==========================================
// NOTIFICATIONS
// ==========================================

let notificationTimer;

function showRestaurantNotification(message) {

    const notification =
        document.getElementById("restaurantNotification");

    notification.textContent = message;

    notification.classList.add("show");


    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(function() {

        notification.classList.remove("show");

    }, 2500);

}


// ==========================================
// CLOSE POPUP BY CLICKING OUTSIDE
// ==========================================

document.getElementById("orderPopup")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeOrderPopup();

        }

    });


// ==========================================
// CLOSE POPUP WITH ESCAPE
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeOrderPopup();

    }

});


// ==========================================
// START RESTAURANT
// ==========================================

updateRestaurantStatus();

displayOrderHistory();