const shoes = [
    {
        id: "basic",
        name: "Basic Sneakers",
        level: 1,
        description: "Classic everyday sneakers with a sporty look.",
        ability: "Comfortable Steps",
        speed: 20, flight: 0, magic: 0,
        color: "#eeeeee",
        accent: "#7554d9",
        glow: "#55418b",
        type: "sneaker"
    },
    {
        id: "cloud",
        name: "Cloud Sandals",
        level: 2,
        description: "Comfortable open sandals with soft cushioned soles.",
        ability: "Cloud Float",
        speed: 30, flight: 20, magic: 10,
        color: "#e9f8ff",
        accent: "#62c9ff",
        glow: "#205a85",
        type: "sandal"
    },
    {
        id: "cloudsneakers",
        name: "Cloud Sneakers",
        level: 3,
        description: "Chunky modern running shoes with lightweight cushioning.",
        ability: "Sky Dash",
        speed: 50, flight: 35, magic: 15,
        color: "#b9e9ff",
        accent: "#397bff",
        glow: "#224a9b",
        type: "running"
    },
    {
        id: "aero",
        name: "Aero Heels",
        level: 4,
        description: "Elegant pointed-toe heels for a fashionable look.",
        ability: "Air Balance",
        speed: 55, flight: 45, magic: 25,
        color: "#ffb5e8",
        accent: "#d45dba",
        glow: "#8c376f",
        type: "heels"
    },
    {
        id: "lightning",
        name: "Lightning Boots",
        level: 5,
        description: "Stylish ankle boots with a bold sporty finish.",
        ability: "Lightning Speed",
        speed: 85, flight: 50, magic: 35,
        color: "#ffe66d",
        accent: "#ff9f1c",
        glow: "#94601b",
        type: "ankle"
    },
    {
        id: "crystal",
        name: "Crystal Shoes",
        level: 6,
        description: "Elegant transparent glass-style dress shoes.",
        ability: "Crystal Shield",
        speed: 65, flight: 70, magic: 80,
        color: "#b8fff4",
        accent: "#5de0d0",
        glow: "#236d7c",
        type: "crystal"
    },
    {
        id: "galaxy",
        name: "Galaxy Sneakers",
        level: 8,
        description: "Modern high-performance sneakers with a cosmic finish.",
        ability: "Cosmic Flight",
        speed: 90, flight: 90, magic: 85,
        color: "#c8b5ff",
        accent: "#8b5cf6",
        glow: "#49318f",
        type: "high"
    },
    {
        id: "phoenix",
        name: "Phoenix Boots",
        level: 10,
        description: "Fashionable knee-high boots with a striking finish.",
        ability: "Phoenix Burst",
        speed: 100, flight: 100, magic: 100,
        color: "#ffbd78",
        accent: "#ff4f36",
        glow: "#9c3826",
        type: "tall"
    }
];

let selectedShoe = shoes[0];

/* PLAYER PROGRESS */

function getXP() {
    return Number(localStorage.getItem("skyshoesXP")) || 0;
}

function getLevel() {
    return Math.floor(getXP() / 100) + 1;
}

function getOwned() {
    let owned = JSON.parse(
        localStorage.getItem("skyshoesOwnedShoes") || '["basic"]'
    );

    if (!owned.includes("basic")) {
        owned.push("basic");
    }

    return owned;
}

function saveOwned(owned) {
    localStorage.setItem(
        "skyshoesOwnedShoes",
        JSON.stringify(owned)
    );
}

/* SHOE ILLUSTRATIONS */

function getShoeSVG(shoe) {

    const c = shoe.color;
    const a = shoe.accent;
    const type = shoe.type;
    const id = shoe.id;

    let body = "";

    if (type === "sneaker") {

        body = `
        <path d="M55 150 L115 125 L155 82
        Q170 65 188 92 L220 133
        Q255 151 310 158 L365 174
        Q390 184 375 204 L350 215
        L80 215 Q48 207 55 150Z"
        fill="${c}" stroke="#b7bdcf" stroke-width="3"/>

        <path d="M115 125 L155 82 L188 92
        L210 145 L160 172 L90 178Z"
        fill="${a}"/>

        <path d="M145 112 L195 143 M136 127 L187 157
        M128 143 L178 170"
        stroke="white" stroke-width="7" stroke-linecap="round"/>

        <path d="M55 184 Q210 202 376 184
        L375 203 Q367 219 350 219
        L80 219 Q48 210 55 184Z"
        fill="#fff" stroke="#c5c8d4" stroke-width="3"/>

        <path d="M235 151 L263 164 L245 176"
        fill="none" stroke="${a}" stroke-width="7"/>`;
    }

    else if (type === "sandal") {

        body = `
        <path d="M90 66 Q110 45 135 67
        L162 170 Q170 193 148 205
        L105 209 Q80 197 85 171Z"
        fill="${c}" stroke="#b8c4d0" stroke-width="3"/>

        <path d="M240 66 Q265 45 287 67
        L314 170 Q322 193 298 205
        L255 209 Q230 197 235 171Z"
        fill="${c}" stroke="#b8c4d0" stroke-width="3"/>

        <path d="M90 126 Q130 93 162 136
        M240 126 Q280 93 314 136"
        fill="none" stroke="${a}" stroke-width="18"
        stroke-linecap="round"/>

        <path d="M100 170 Q125 152 152 174
        M250 170 Q275 152 304 174"
        fill="none" stroke="${a}" stroke-width="12"
        stroke-linecap="round"/>

        <path d="M84 194 Q124 212 160 190
        M234 194 Q274 212 312 190"
        fill="none" stroke="#fff" stroke-width="8"/>`;
    }

    else if (type === "running") {

        body = `
        <path d="M65 147 L110 125 L150 68
        Q165 55 187 81 L230 130
        Q265 148 319 155 L369 174
        Q391 184 378 204 L350 218
        L75 218 Q44 207 65 147Z"
        fill="${c}" stroke="#a6c6dd" stroke-width="3"/>

        <path d="M110 125 L150 68 Q165 55 187 81
        L220 135 L177 166 L88 177Z"
        fill="${a}"/>

        <path d="M128 104 L190 130
        M119 120 L182 146
        M110 137 L171 163"
        stroke="white" stroke-width="8" stroke-linecap="round"/>

        <path d="M60 177 Q170 185 380 175
        L378 207 Q370 222 345 222
        L75 222 Q43 216 60 177Z"
        fill="#f9fcff" stroke="${a}" stroke-width="4"/>

        <path d="M82 196 Q205 211 355 194"
        stroke="${a}" stroke-width="6" fill="none"/>`;
    }

    else if (type === "heels") {

        body = `
        <path d="M55 147 Q90 133 130 111
        L190 75 Q210 65 227 96
        Q250 132 285 143
        L350 155 Q374 165 378 183
        L360 195 L242 190
        L211 217 L195 217
        L214 178 Q150 177 110 190
        L72 187 Q45 177 55 147Z"
        fill="${c}" stroke="#d49abf" stroke-width="3"/>

        <path d="M190 75 Q210 65 227 96
        L252 137 L210 155 L168 115Z"
        fill="${a}"/>

        <path d="M214 178 L242 190 L224 217
        L204 217 L211 190"
        fill="${a}" stroke="white" stroke-width="3"/>

        <path d="M72 181 Q200 190 365 179"
        fill="none" stroke="white" stroke-width="6"/>

        <path d="M130 115 L184 145 L171 163"
        fill="none" stroke="white" stroke-width="6"/>`;
    }

    else if (type === "ankle") {

        body = `
        <path d="M115 42 L195 42 L200 140
        Q230 156 290 158 L355 173
        Q383 184 371 205 L348 217
        L78 217 Q47 207 60 180
        L111 145Z"
        fill="${c}" stroke="#c8a35c" stroke-width="3"/>

        <path d="M115 42 L195 42 L194 144
        L110 145Z" fill="${a}"/>

        <path d="M125 61 L184 61 M123 83 L186 83
        M121 105 L188 105"
        stroke="white" stroke-width="6" stroke-linecap="round"/>

        <path d="M190 147 L215 158 L196 184"
        stroke="#fff36a" stroke-width="8" fill="none"/>

        <path d="M60 184 Q210 205 371 184
        L371 205 Q365 219 348 220
        L78 220 Q47 211 60 184Z"
        fill="#fff" stroke="${a}" stroke-width="4"/>`;
    }

    else if (type === "crystal") {

        body = `
        <path d="M60 152 L115 130 L160 79
        Q176 63 195 91 L226 132
        Q260 150 314 157 L368 175
        Q389 184 376 204 L350 216
        L78 216 Q48 207 60 152Z"
        fill="${c}" fill-opacity=".55"
        stroke="white" stroke-width="4"/>

        <path d="M160 79 L195 91 L215 145
        L163 170 L115 130Z"
        fill="${a}" fill-opacity=".55"
        stroke="white" stroke-width="3"/>

        <path d="M195 91 L226 132 L215 145Z"
        fill="white" fill-opacity=".9"/>

        <path d="M226 132 L314 157 L278 184
        L215 145Z"
        fill="white" fill-opacity=".35"/>

        <path d="M60 185 Q220 205 376 185
        L376 205 Q365 220 350 220
        L78 220 Q48 210 60 185Z"
        fill="white" fill-opacity=".8"
        stroke="${a}" stroke-width="3"/>`;
    }

    else if (type === "high") {

        body = `
        <path d="M87 128 L115 72 Q125 48 150 61
        L194 83 L224 132 Q260 150 312 157
        L366 175 Q387 185 373 205
        L350 218 L80 218 Q48 208 60 179Z"
        fill="${c}" stroke="#bcb0dc" stroke-width="3"/>

        <path d="M115 72 L150 61 L194 83
        L209 140 L160 166 L91 173Z"
        fill="${a}"/>

        <path d="M126 91 L188 112
        M118 108 L181 131
        M109 127 L172 151"
        stroke="white" stroke-width="7" stroke-linecap="round"/>

        <path d="M60 184 Q218 205 373 184
        L373 205 Q363 221 350 221
        L80 221 Q48 212 60 184Z"
        fill="#282050" stroke="white" stroke-width="4"/>

        <circle cx="280" cy="170" r="5" fill="white"/>
        <circle cx="310" cy="177" r="4" fill="#fff36a"/>`;
    }

    else if (type === "tall") {

        body = `
        <path d="M110 20 L202 20 L203 141
        Q230 155 290 159 L354 174
        Q383 185 371 205 L348 218
        L78 218 Q48 208 60 180
        L107 145Z"
        fill="${c}" stroke="#d19a65" stroke-width="4"/>

        <path d="M110 20 L202 20 L199 144
        L108 145Z" fill="${a}"/>

        <path d="M125 46 L188 46
        M124 68 L188 68
        M122 90 L188 90
        M120 112 L189 112"
        stroke="#fff0d7" stroke-width="5" stroke-linecap="round"/>

        <path d="M60 184 Q220 204 371 184
        L371 205 Q362 220 348 220
        L78 220 Q48 212 60 184Z"
        fill="#49202b" stroke="#ffbd78" stroke-width="4"/>

        <path d="M230 149 Q251 132 254 151
        Q273 133 276 160 L254 180 L229 170Z"
        fill="#ff7040" stroke="#ffe0a0" stroke-width="3"/>`;
    }

    return `
    <svg viewBox="0 0 420 260"
         xmlns="http://www.w3.org/2000/svg"
         aria-label="${shoe.name}">

        <defs>
            <linearGradient id="${id}-shine" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="white" stop-opacity=".4"/>
                <stop offset="100%" stop-color="white" stop-opacity="0"/>
            </linearGradient>
        </defs>

        <ellipse cx="210" cy="226" rx="155" ry="12"
                 fill="black" opacity=".35"/>

        ${body}

        <path d="M80 153 Q150 115 185 90"
              stroke="white" stroke-opacity=".3"
              stroke-width="5" fill="none"/>
    </svg>`;
}

/* DISPLAY COLLECTION */

function renderShoes() {
    const grid = document.getElementById("shoeGrid");
    const owned = getOwned();
    const level = getLevel();

    grid.innerHTML = "";

    shoes.forEach(shoe => {
        const unlocked = level >= shoe.level;
        const collected = owned.includes(shoe.id);

        const card = document.createElement("div");

        card.className =
            "shoe-card" +
            (!unlocked ? " locked" : "") +
            (selectedShoe.id === shoe.id ? " selected" : "");

        card.innerHTML = `
            <div class="shoe-visual" style="--glow:${shoe.glow}">
                ${getShoeSVG(shoe)}
            </div>

            <h3>${shoe.name}</h3>
            <p>${shoe.description}</p>

            <span class="level-tag">LEVEL ${shoe.level}</span>

            ${
                collected
                ? '<p class="locked-label">✓ Unlocked</p>'
                : unlocked
                    ? '<p class="locked-label">Ready to unlock</p>'
                    : `<p class="locked-label">🔒 Unlock at Level ${shoe.level}</p>`
            }
        `;

        card.addEventListener("click", () => {
            selectedShoe = shoe;
            renderShoes();
            showDetails();
        });

        grid.appendChild(card);
    });

    document.getElementById("shoeCount").textContent =
        `${owned.length} / ${shoes.length} Unlocked`;
}

/* SELECTED SHOE */

function showDetails() {
    const shoe = selectedShoe;
    const owned = getOwned();

    const unlocked = getLevel() >= shoe.level;
    const collected = owned.includes(shoe.id);

    const art = document.getElementById("selectedArt");

    art.style.setProperty("--glow", shoe.glow);
    art.innerHTML = getShoeSVG(shoe);

    document.getElementById("selectedName").textContent = shoe.name;
    document.getElementById("selectedDescription").textContent =
        shoe.description;

    document.getElementById("speedStat").textContent = shoe.speed;
    document.getElementById("flightStat").textContent = shoe.flight;
    document.getElementById("magicStat").textContent = shoe.magic;

    document.getElementById("selectedAbility").textContent =
        "Special ability: " + shoe.ability;

    const button = document.getElementById("equipButton");
    const message = document.getElementById("shoeMessage");

    button.disabled = false;
    message.textContent = "";

    if (!unlocked) {
        button.disabled = true;
        button.textContent = `Unlock at Level ${shoe.level}`;
        button.onclick = null;
    }

    else if (!collected) {
        button.textContent = "Unlock Shoe";

        button.onclick = function () {
            const updatedOwned = getOwned();

            if (!updatedOwned.includes(shoe.id) &&
                getLevel() >= shoe.level) {

                updatedOwned.push(shoe.id);
                saveOwned(updatedOwned);

                renderShoes();
                showDetails();

                message.textContent = "Congratulations! Shoe unlocked!";
            }
        };
    }

    else {
        const equipped =
            localStorage.getItem("skyshoesEquipped") || "basic";

        if (equipped === shoe.id) {
            button.textContent = "Currently Equipped";
            button.disabled = true;
            button.onclick = null;
        }

        else {
            button.textContent = "Equip Shoes";

            button.onclick = function () {
                localStorage.setItem("skyshoesEquipped", shoe.id);
                message.textContent = `${shoe.name} equipped successfully!`;
                showDetails();
            };
        }
    }
}

/* EXPERIENCE */

function updateProgress() {
    const xp = getXP();
    const level = getLevel();
    const currentXP = xp % 100;

    document.getElementById("playerLevel").textContent =
        "Level " + level;

    document.getElementById("xpText").textContent =
        `${currentXP} / 100 XP`;

    document.getElementById("xpBar").style.width =
        currentXP + "%";
}

/* START */

updateProgress();
renderShoes();
showDetails();