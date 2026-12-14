// ==========================================
// SKYSHOES - CONNECTED MARKETPLACE
// ==========================================

const WALLET_KEY = "skyshoesWallet";
const PURCHASE_KEY = "skyshoesPurchasedItems";
const OWNED_SHOES_KEY = "skyshoesOwnedShoes";

// ==========================================
// PLAYER DATA
// ==========================================

let wallet = Number(localStorage.getItem(WALLET_KEY));

if (!Number.isFinite(wallet)) {
    wallet = 500;
}

let purchasedItems = JSON.parse(
    localStorage.getItem(PURCHASE_KEY) || "[]"
);

let ownedShoes = JSON.parse(
    localStorage.getItem(OWNED_SHOES_KEY) || '["sneakers"]'
);

// Make sure the starter sneakers are always owned.
if (!ownedShoes.includes("sneakers")) {
    ownedShoes.push("sneakers");
}

// ==========================================
// STORE PRODUCTS
// ==========================================

const stores = {

    fashion: {
        icon: "👗",
        name: "Fashion Store",
        description: "Discover outfits for every occasion.",
        products: [
            { id: "casual", name: "Casual Outfit", icon: "👕", price: 50 },
            { id: "college", name: "College Outfit", icon: "🎒", price: 70 },
            { id: "formal", name: "Formal Outfit", icon: "🤵", price: 100 },
            { id: "sporty", name: "Sporty Outfit", icon: "🏃", price: 80 },
            { id: "party", name: "Party Outfit", icon: "👗", price: 120 },
            { id: "fantasy", name: "Fantasy Outfit", icon: "🧚", price: 150 }
        ]
    },

    shoes: {
        icon: "👟",
        name: "Flying Shoe Store",
        description: "Find the perfect footwear for your adventures.",
        products: [
            { id: "sneakers", name: "Flying Sneakers", icon: "👟", price: 100 },
            { id: "heels", name: "Flying Heels", icon: "👠", price: 150 },
            { id: "boots", name: "Flying Boots", icon: "🥾", price: 130 },
            { id: "sandals", name: "Flying Sandals", icon: "🩴", price: 90 },
            { id: "magic", name: "Magic Shoes", icon: "✨", price: 250 },
            { id: "space", name: "Space Shoes", icon: "🚀", price: 300 }
        ]
    },

    accessories: {
        icon: "💎",
        name: "Accessories Store",
        description: "Complete your personal style.",
        products: [
            { id: "necklace", name: "Crystal Necklace", icon: "📿", price: 45 },
            { id: "watch", name: "Smart Watch", icon: "⌚", price: 80 },
            { id: "glasses", name: "Cool Glasses", icon: "🕶️", price: 35 },
            { id: "bag", name: "Designer Bag", icon: "👜", price: 90 },
            { id: "crown", name: "Royal Crown", icon: "👑", price: 150 }
        ]
    },

    beauty: {
        icon: "💄",
        name: "Beauty Store",
        description: "Explore beauty and personal-care items.",
        products: [
            { id: "perfume", name: "Luxury Perfume", icon: "🌸", price: 60 },
            { id: "makeup", name: "Makeup Kit", icon: "💄", price: 75 },
            { id: "skincare", name: "Skincare Set", icon: "🧴", price: 65 },
            { id: "haircare", name: "Hair Care Set", icon: "🪮", price: 50 }
        ]
    },

    tech: {
        icon: "📱",
        name: "Technology Store",
        description: "Discover gadgets and futuristic technology.",
        products: [
            { id: "phone", name: "Smartphone", icon: "📱", price: 200 },
            { id: "laptop", name: "Laptop", icon: "💻", price: 350 },
            { id: "headphones", name: "Headphones", icon: "🎧", price: 100 },
            { id: "camera", name: "Digital Camera", icon: "📷", price: 180 },
            { id: "tablet", name: "Tablet", icon: "📲", price: 220 }
        ]
    },

    lifestyle: {
        icon: "🏡",
        name: "Lifestyle Store",
        description: "Find everything for your everyday life.",
        products: [
            { id: "lamp", name: "Decorative Lamp", icon: "💡", price: 40 },
            { id: "plant", name: "Indoor Plant", icon: "🪴", price: 30 },
            { id: "pillow", name: "Soft Pillow", icon: "🛏️", price: 25 },
            { id: "painting", name: "Wall Painting", icon: "🖼️", price: 55 },
            { id: "speaker", name: "Music Speaker", icon: "🔊", price: 90 }
        ]
    }

};


// ==========================================
// SAVE PLAYER DATA
// ==========================================

function saveMallData() {

    localStorage.setItem(WALLET_KEY, wallet);

    localStorage.setItem(
        PURCHASE_KEY,
        JSON.stringify(purchasedItems)
    );

    localStorage.setItem(
        OWNED_SHOES_KEY,
        JSON.stringify(ownedShoes)
    );

}


// ==========================================
// UPDATE WALLET
// ==========================================

function updateMallWallet() {

    const walletElement = document.getElementById("mallWallet");

    if (walletElement) {
        walletElement.textContent = wallet;
    }

}


// ==========================================
// OPEN STORE
// ==========================================

function openStore(storeId) {

    const store = stores[storeId];

    if (!store) {
        return;
    }

    const popup = document.getElementById("storePopup");

    document.getElementById("storeIcon").textContent = store.icon;

    document.getElementById("storeTitle").textContent = store.name;

    document.getElementById("storeDescription").textContent =
        store.description;

    const productGrid = document.getElementById("productGrid");

    productGrid.innerHTML = "";

    store.products.forEach(product => {

        const alreadyPurchased = purchasedItems.some(
            item => item.id === product.id
        );

        const productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-icon">${product.icon}</div>

            <h3>${product.name}</h3>

            <p class="product-price">🪙 ${product.price}</p>

            <button
                class="buy-button"
                ${alreadyPurchased ? "disabled" : ""}
                onclick="buyProduct('${storeId}', '${product.id}')">

                ${alreadyPurchased ? "PURCHASED" : "BUY NOW"}

            </button>
        `;

        productGrid.appendChild(productCard);

    });

    document.getElementById("storeMessage").textContent = "";

    popup.classList.add("active");

}


// ==========================================
// BUY PRODUCT
// ==========================================

function buyProduct(storeId, productId) {

    const store = stores[storeId];

    if (!store) {
        return;
    }

    const product = store.products.find(
        item => item.id === productId
    );

    if (!product) {
        return;
    }

    const alreadyPurchased = purchasedItems.some(
        item => item.id === productId
    );

    if (alreadyPurchased) {

        showMallNotification("You already own this item!");

        return;

    }

    if (wallet < product.price) {

        document.getElementById("storeMessage").textContent =
            "You don't have enough coins!";

        return;

    }

    // DEDUCT MONEY

    wallet -= product.price;

    // SAVE PURCHASE

    const purchase = {

        id: product.id,

        name: product.name,

        icon: product.icon,

        price: product.price,

        store: store.name,

        purchasedAt: new Date().toLocaleString()

    };

    purchasedItems.push(purchase);

    // ADD SHOES TO WARDROBE

    if (storeId === "shoes") {

        if (!ownedShoes.includes(product.id)) {

            ownedShoes.push(product.id);

        }

    }

    // SAVE EVERYTHING

    saveMallData();

    // UPDATE PAGE

    updateMallWallet();

    displayPurchasedItems();

    document.getElementById("storeMessage").textContent =
        product.name + " purchased successfully!";

    showMallNotification(product.name + " purchased!");

    // REFRESH STORE BUTTONS

    openStore(storeId);

    document.getElementById("storeMessage").textContent =
        product.name + " purchased successfully!";

}


// ==========================================
// PURCHASE HISTORY
// ==========================================

function displayPurchasedItems() {

    const container = document.getElementById("purchasedItems");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (purchasedItems.length === 0) {

        container.innerHTML =
            "<p>You haven't purchased anything yet.</p>";

        return;

    }

    purchasedItems.slice().reverse().forEach(item => {

        const card = document.createElement("div");

        card.className = "purchased-item";

        card.innerHTML = `
            <span>${item.icon}</span>

            <div>
                <h4>${item.name}</h4>
                <p>🪙 ${item.price} coins</p>
            </div>
        `;

        container.appendChild(card);

    });

}


// ==========================================
// CLOSE STORE
// ==========================================

function closeStore() {

    const popup = document.getElementById("storePopup");

    if (popup) {
        popup.classList.remove("active");
    }

}


// ==========================================
// NOTIFICATION
// ==========================================

function showMallNotification(message) {

    const notification =
        document.getElementById("mallNotification");

    if (!notification) {
        return;
    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(window.mallNotificationTimer);

    window.mallNotificationTimer = setTimeout(() => {

        notification.classList.remove("show");

    }, 2500);

}


// ==========================================
// CLOSE POPUP BY CLICKING OUTSIDE
// ==========================================

document.addEventListener("click", function(event) {

    const popup = document.getElementById("storePopup");

    if (popup && event.target === popup) {

        closeStore();

    }

});


// ==========================================
// CLOSE POPUP WITH ESCAPE
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeStore();

    }

});


// ==========================================
// INITIALISE MARKETPLACE
// ==========================================

function initialiseMall() {

    saveMallData();

    updateMallWallet();

    displayPurchasedItems();

}

document.addEventListener("DOMContentLoaded", initialiseMall);