// ======================================
// SKYSHOES - WORLD CHARACTER CONNECTION
// ======================================


// SHOE INFORMATION

const worldShoeData = {

    sneakers: {
        name: "Flying Sneakers",
        icon: "👟"
    },

    heels: {
        name: "Flying Heels",
        icon: "👠"
    },

    boots: {
        name: "Flying Boots",
        icon: "🥾"
    },

    sandals: {
        name: "Flying Sandals",
        icon: "🩴"
    },

    magic: {
        name: "Magic Shoes",
        icon: "✨"
    },

    space: {
        name: "Space Shoes",
        icon: "🚀"
    }

};


// HAIRSTYLE INFORMATION

const hairstyleIcons = {

    long: "💇",
    short: "💇‍♂️",
    curly: "🦱",
    ponytail: "👱‍♀️",
    bob: "💇",
    wavy: "💁"

};


// OUTFIT INFORMATION

const outfitNames = {

    casual: "Casual Outfit",
    college: "College Outfit",
    formal: "Formal Outfit",
    sporty: "Sporty Outfit",
    party: "Party Outfit",
    fantasy: "Fantasy Outfit",
    space: "Space Outfit"

};


// LOAD CHARACTER

function loadWorldCharacter() {

    const savedCharacter = localStorage.getItem("skyshoesCharacter");

    if (!savedCharacter) {

        setWorldCharacterDefaults();

        return;

    }

    try {

        const character = JSON.parse(savedCharacter);

        const nameElement = document.getElementById("worldCharacterName");
        const hairElement = document.getElementById("worldHair");
        const faceElement = document.getElementById("worldFace");
        const outfitElement = document.getElementById("worldOutfit");

        if (nameElement) {

            nameElement.textContent = character.name || "Sky Explorer";

        }

        if (hairElement) {

            const hairstyle = character.hairstyle || "long";

            hairElement.textContent =
                hairstyleIcons[hairstyle] || "💇";

            if (character.hair) {

                hairElement.style.color = character.hair;

            }

        }

        if (faceElement) {

            faceElement.textContent = "😊";

            if (character.skin) {

                faceElement.style.backgroundColor = character.skin;

            }

        }

        if (outfitElement) {

            const outfit = character.outfit || "casual";

            outfitElement.textContent =
                outfitNames[outfit] || "Casual Outfit";

        }

    } catch (error) {

        console.error("Could not load character:", error);

        setWorldCharacterDefaults();

    }

}


// DEFAULT CHARACTER

function setWorldCharacterDefaults() {

    const nameElement = document.getElementById("worldCharacterName");
    const hairElement = document.getElementById("worldHair");
    const faceElement = document.getElementById("worldFace");
    const outfitElement = document.getElementById("worldOutfit");

    if (nameElement) {
        nameElement.textContent = "Sky Explorer";
    }

    if (hairElement) {
        hairElement.textContent = "💇";
    }

    if (faceElement) {
        faceElement.textContent = "😊";
    }

    if (outfitElement) {
        outfitElement.textContent = "Casual Outfit";
    }

}


// LOAD EQUIPPED SHOES

function loadWorldShoes() {

    const savedShoe = localStorage.getItem("skyshoesEquipped");

    const shoeId =
        savedShoe && worldShoeData[savedShoe]
            ? savedShoe
            : "sneakers";

    const shoe = worldShoeData[shoeId];

    const shoeIcon = document.getElementById("worldShoeIcon");
    const shoeName = document.getElementById("worldShoeName");

    if (shoeIcon) {

        shoeIcon.textContent = shoe.icon;

    }

    if (shoeName) {

        shoeName.textContent = shoe.name;

    }

}


// INITIALISE WORLD CHARACTER

function initialiseWorldCharacter() {

    loadWorldCharacter();

    loadWorldShoes();

}


// START

document.addEventListener(
    "DOMContentLoaded",
    initialiseWorldCharacter
);