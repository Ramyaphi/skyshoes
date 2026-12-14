// ==========================================
// SKYSHOES - VIRTUAL LIFE SYSTEM
// ==========================================


// ==========================================
// PLAYER DATA
// ==========================================

function getSavedNumber(key, defaultValue) {

    const saved = localStorage.getItem(key);

    if (saved === null) {
        return defaultValue;
    }

    const number = Number(saved);

    return Number.isFinite(number) ? number : defaultValue;
}


let playerData = {

    wallet: getSavedNumber("skyshoesWallet", 500),

    energy: getSavedNumber("skyshoesEnergy", 100),

    experience: getSavedNumber("skyshoesXP", 0)

};


// ==========================================
// LOCATIONS AND ACTIVITIES
// ==========================================

const places = {

    college: {

        icon: "🎓",

        name: "College",

        description: "Learn new things and build your future.",

        activities: [

            {
                name: "Attend Class",
                cost: 0,
                energy: -20,
                xp: 30
            },

            {
                name: "Study in Library",
                cost: 0,
                energy: -15,
                xp: 25
            },

            {
                name: "Meet Classmates",
                cost: 0,
                energy: -5,
                xp: 10
            },

            {
                name: "Join a Club",
                cost: 20,
                energy: -10,
                xp: 20
            }

        ]

    },


    park: {

        icon: "🌳",

        name: "City Park",

        description: "Enjoy nature and spend time outdoors.",

        activities: [

            {
                name: "Take a Walk",
                cost: 0,
                energy: -5,
                xp: 10
            },

            {
                name: "Exercise",
                cost: 0,
                energy: -20,
                xp: 25
            },

            {
                name: "Enjoy Nature",
                cost: 0,
                energy: 10,
                xp: 10
            },

            {
                name: "Feed the Birds",
                cost: 5,
                energy: 0,
                xp: 15
            }

        ]

    },


    beach: {

        icon: "🏖️",

        name: "Beach",

        description: "Spend a beautiful day beside the ocean.",

        activities: [

            {
                name: "Swim",
                cost: 0,
                energy: -15,
                xp: 20
            },

            {
                name: "Build a Sandcastle",
                cost: 0,
                energy: -5,
                xp: 10
            },

            {
                name: "Watch the Sunset",
                cost: 0,
                energy: 10,
                xp: 15
            },

            {
                name: "Buy Coconut Water",
                cost: 15,
                energy: 15,
                xp: 5
            }

        ]

    }

};


// ==========================================
// SAVE PLAYER DATA
// ==========================================

function savePlayerData() {

    localStorage.setItem(
        "skyshoesWallet",
        playerData.wallet
    );

    localStorage.setItem(
        "skyshoesEnergy",
        playerData.energy
    );

    localStorage.setItem(
        "skyshoesXP",
        playerData.experience
    );

}


// ==========================================
// LOAD CHARACTER
// ==========================================

function loadPlayer() {

    const savedCharacter =
        localStorage.getItem("skyshoesCharacter");

    if (!savedCharacter) {

        document.getElementById("playerName").textContent =
            "Explorer";

        return;

    }

    try {

        const character = JSON.parse(savedCharacter);

        document.getElementById("playerName").textContent =
            character.name || "Explorer";

    }

    catch (error) {

        console.log("Character information could not be loaded.");

    }

}


// ==========================================
// UPDATE STATUS
// ==========================================

function updateStatus() {

    playerData.energy = Math.max(
        0,
        Math.min(100, playerData.energy)
    );

    document.getElementById("wallet").textContent =
        playerData.wallet;

    document.getElementById("energy").textContent =
        playerData.energy + "%";

    document.getElementById("experience").textContent =
        playerData.experience + " XP";

    document.getElementById("energyFill").style.width =
        playerData.energy + "%";

    savePlayerData();

}


// ==========================================
// VISIT A LOCATION
// ==========================================

function visitPlace(placeType) {

    // DIRECT PAGE NAVIGATION

    const destinations = {

        apartment: "apartment.html",

        mall: "mall.html",

        restaurant: "restaurant.html"

    };


    if (destinations[placeType]) {

        window.location.href =
            destinations[placeType];

        return;

    }


    // OPEN ACTIVITY POPUP

    const place = places[placeType];

    if (!place) return;


    document.getElementById("activityIcon").textContent =
        place.icon;

    document.getElementById("activityTitle").textContent =
        place.name;

    document.getElementById("activityDescription").textContent =
        place.description;

    document.getElementById("activityMessage").textContent =
        "";


    const options =
        document.getElementById("activityOptions");

    options.innerHTML = "";


    place.activities.forEach(function(activity, index) {

        const button = document.createElement("button");

        let priceText =
            activity.cost === 0
                ? "FREE"
                : activity.cost + " coins";


        button.textContent =
            activity.name + " | " + priceText;


        button.addEventListener("click", function() {

            performActivity(placeType, index);

        });


        options.appendChild(button);

    });


    document.getElementById("activityPopup")
        .classList.add("active");

}


// ==========================================
// PERFORM AN ACTIVITY
// ==========================================

function performActivity(placeType, activityIndex) {

    const place = places[placeType];

    if (!place) return;


    const activity =
        place.activities[activityIndex];

    if (!activity) return;


    const message =
        document.getElementById("activityMessage");


    // CHECK MONEY

    if (playerData.wallet < activity.cost) {

        message.textContent =
            "Not enough coins! Visit the marketplace.";

        return;

    }


    // CHECK ENERGY

    if (
        activity.energy < 0 &&
        playerData.energy < Math.abs(activity.energy)
    ) {

        message.textContent =
            "You are tired! Go home and get some rest. 💤";

        return;

    }


    // APPLY CHANGES

    playerData.wallet -= activity.cost;

    playerData.energy += activity.energy;

    playerData.energy = Math.max(
        0,
        Math.min(100, playerData.energy)
    );

    playerData.experience += activity.xp;


    // SAVE AND UPDATE

    updateStatus();


    // SUCCESS MESSAGE

    let energyMessage = "";

    if (activity.energy > 0) {

        energyMessage =
            " Energy +" + activity.energy + "%.";

    }

    else if (activity.energy < 0) {

        energyMessage =
            " Energy " + activity.energy + "%.";

    }


    message.textContent =
        "Activity completed! +" +
        activity.xp +
        " XP earned." +
        energyMessage +
        " ✨";

}


// ==========================================
// CLOSE POPUP
// ==========================================

function closePopup() {

    document.getElementById("activityPopup")
        .classList.remove("active");

}


// ==========================================
// CLICK OUTSIDE POPUP
// ==========================================

const activityPopup =
    document.getElementById("activityPopup");


activityPopup.addEventListener("click", function(event) {

    if (event.target === activityPopup) {

        closePopup();

    }

});


// ==========================================
// ESCAPE KEY
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closePopup();

    }

});


// ==========================================
// START VIRTUAL LIFE
// ==========================================

loadPlayer();

updateStatus();