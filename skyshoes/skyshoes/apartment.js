// =====================================
// SKYSHOES APARTMENT SYSTEM
// =====================================


// PLAYER DATA

let wallet = Number(localStorage.getItem("skyshoesWallet")) || 500;

let energy = Number(localStorage.getItem("skyshoesEnergy") ?? 100);

let experience = Number(localStorage.getItem("skyshoesXP")) || 0;


// APARTMENT COLOURS

const roomColours = {
    purple: "linear-gradient(#8b83bc, #c5a8bb)",
    pink: "linear-gradient(#d88eb8, #f1c6d3)",
    blue: "linear-gradient(#79a9d7, #c1dced)",
    green: "linear-gradient(#79b79a, #c4dfc8)",
    beige: "linear-gradient(#c5a98b, #ead8bd)"
};


// ROOM INFORMATION

const rooms = {

    living: {
        label: "YOUR LIVING ROOM",
        title: "A Place to Relax",
        description: "Spend your free time watching television, relaxing and enjoying your home.",
        scene: "living-room",
        actions: [
            { name: "Watch Television", energy: 5, xp: 5 },
            { name: "Relax on Sofa", energy: 15, xp: 5 }
        ]
    },

    bedroom: {
        label: "YOUR BEDROOM",
        title: "Your Personal Sanctuary",
        description: "Rest, sleep and recharge yourself for another exciting day.",
        scene: "bedroom",
        actions: [
            { name: "Sleep", energy: 100, xp: 10 },
            { name: "Take a Nap", energy: 35, xp: 5 }
        ]
    },

    kitchen: {
        label: "YOUR KITCHEN",
        title: "Let's Make Something!",
        description: "Prepare delicious meals and enjoy your favourite snacks.",
        scene: "kitchen",
        actions: [
            { name: "Cook a Meal", energy: 25, xp: 15, cost: 20 },
            { name: "Make a Snack", energy: 15, xp: 5, cost: 10 }
        ]
    },

    wardrobe: {
        label: "YOUR WALK-IN WARDROBE",
        title: "Your Fashion Corner",
        description: "Your personal space for outfits, accessories and flying footwear.",
        scene: "wardrobe",
        actions: [
            { name: "Visit Shoe Collection", page: "shoes.html" },
            { name: "Customise Character", page: "character.html" }
        ]
    }

};


// UPDATE STATUS

function updateStatus() {

    document.getElementById("wallet").textContent = wallet;

    document.getElementById("energy").textContent = energy + "%";

    document.getElementById("experience").textContent =
        experience + " XP";

    localStorage.setItem("skyshoesWallet", wallet);

    localStorage.setItem("skyshoesEnergy", energy);

    localStorage.setItem("skyshoesXP", experience);

}


// SHOW NOTIFICATION

let notificationTimer;

function notify(message) {

    const box = document.getElementById("notification");

    box.textContent = message;

    box.classList.add("show");

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(() => {

        box.classList.remove("show");

    }, 2500);

}


// DISPLAY ROOM

function showRoom(roomName) {

    const room = rooms[roomName];

    if (!room) return;

    document.getElementById("roomLabel").textContent =
        room.label;

    document.getElementById("roomTitle").textContent =
        room.title;

    document.getElementById("roomDescription").textContent =
        room.description;

    const scene = document.getElementById("roomScene");

    scene.className = "room-scene " + room.scene;

    const actions = document.getElementById("roomActions");

    actions.innerHTML = "";

    room.actions.forEach((action, index) => {

        const button = document.createElement("button");

        button.textContent = action.name;

        button.addEventListener("click", () => {

            performRoomAction(roomName, index);

        });

        actions.appendChild(button);

    });

    document.querySelectorAll(".room-button").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.room === roomName
        );

    });

}


// PERFORM ROOM ACTION

function performRoomAction(roomName, actionIndex) {

    const action = rooms[roomName].actions[actionIndex];

    if (action.page) {

        window.location.href = action.page;

        return;

    }

    const cost = action.cost || 0;

    if (wallet < cost) {

        notify("You don't have enough coins!");

        return;

    }

    wallet -= cost;

    energy = Math.max(0, Math.min(100, energy + action.energy));

    experience += action.xp;

    updateStatus();

    notify(action.name + " completed! +" + action.xp + " XP ✨");

}


// ROOM BUTTONS

document.querySelectorAll(".room-button").forEach(button => {

    button.addEventListener("click", function() {

        showRoom(this.dataset.room);

    });

});


// INTERIOR CUSTOMISATION

function loadDecoration() {

    const savedColour =
        localStorage.getItem("skyshoesApartmentColour") || "purple";

    document.getElementById("roomScene").style.background =
        roomColours[savedColour];

    document.getElementById("decorationMessage").textContent =
        "Your apartment colour is " + savedColour + ".";

}


document.querySelectorAll(".colour-option").forEach(button => {

    button.addEventListener("click", function() {

        const colour = this.dataset.colour;

        localStorage.setItem("skyshoesApartmentColour", colour);

        document.getElementById("roomScene").style.background =
            roomColours[colour];

        document.getElementById("decorationMessage").textContent =
            "Your apartment has been updated! ✨";

        notify("Apartment decorated successfully!");

    });

});


// START

updateStatus();

showRoom("living");

loadDecoration();