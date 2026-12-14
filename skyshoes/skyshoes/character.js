const character = document.getElementById("character");

const fields = [
    "gender",
    "skinColor",
    "hairstyle",
    "hairColor",
    "eyeColor",
    "outfit"
];

function createCharacter() {
    const gender = document.getElementById("gender").value;
    const skin = document.getElementById("skinColor").value;
    const hair = document.getElementById("hairColor").value;
    const eyes = document.getElementById("eyeColor").value;
    const hairstyle = document.getElementById("hairstyle").value;
    const outfit = document.getElementById("outfit").value;

    const outfits = {
        casual: { top: "#a987e8", bottom: "#343c68" },
        college: { top: "#e9e6f5", bottom: "#526a9b" },
        sporty: { top: "#ee779e", bottom: "#343b60" },
        party: { top: "#c66bc8", bottom: "#6e438c" },
        formal: { top: "#39446e", bottom: "#252d4d" },
        fantasy: { top: "#9c79d5", bottom: "#51417e" },
        space: { top: "#4a9dbb", bottom: "#344c82" }
    };

    const clothes = outfits[outfit];

    let hairBack = "";
    let hairFront = "";

    if (hairstyle === "long") {
        hairBack = `
            <path d="M88 145 Q55 100 78 61 Q102 20 160 28
            Q220 26 242 83 Q257 132 230 218
            L215 300 L192 300 L194 143 Z"
            fill="${hair}"/>
        `;

        hairFront = `
            <path d="M87 112 Q76 48 134 35
            Q198 20 224 77 Q208 71 190 79
            Q155 91 130 75 Q112 101 87 112Z"
            fill="${hair}"/>
            <path d="M92 83 Q121 111 154 75"
            stroke="${hair}" stroke-width="19" fill="none"
            stroke-linecap="round"/>
        `;
    }

    if (hairstyle === "short") {
        hairBack = `
            <path d="M88 130 Q68 44 145 30
            Q226 20 237 111 L224 175 L205 145 L110 145Z"
            fill="${hair}"/>
        `;

        hairFront = `
            <path d="M88 105 Q77 45 139 31
            Q200 20 228 75 Q207 71 188 88
            Q148 109 118 82 Q103 105 88 105Z"
            fill="${hair}"/>
        `;
    }

    if (hairstyle === "bob") {
        hairBack = `
            <path d="M82 130 Q66 30 155 28
            Q239 28 238 130 L231 205
            L202 225 L198 140 L112 140
            L110 225 L83 205Z"
            fill="${hair}"/>
        `;

        hairFront = `
            <path d="M87 106 Q75 43 143 30
            Q205 23 228 82 Q196 96 172 78
            Q130 105 87 106Z"
            fill="${hair}"/>
        `;
    }

    if (hairstyle === "ponytail") {
        hairBack = `
            <path d="M205 91 Q268 98 250 190
            Q239 235 210 250 L202 226
            Q235 155 205 91Z"
            fill="${hair}"/>
            <path d="M88 130 Q68 44 145 30
            Q226 20 237 111 L224 175 L205 145 L110 145Z"
            fill="${hair}"/>
        `;

        hairFront = `
            <path d="M88 105 Q77 45 139 31
            Q200 20 228 75 Q207 71 188 88
            Q148 109 118 82 Q103 105 88 105Z"
            fill="${hair}"/>
        `;
    }

    if (hairstyle === "curly") {
        hairBack = `
            <path d="M83 130 Q60 60 105 39
            Q160 4 215 38 Q259 72 235 160
            L220 205 L194 145 L111 145Z"
            fill="${hair}"/>
        `;

        hairFront = `
            <g fill="${hair}">
                <circle cx="96" cy="82" r="25"/>
                <circle cx="122" cy="48" r="28"/>
                <circle cx="158" cy="38" r="27"/>
                <circle cx="193" cy="48" r="28"/>
                <circle cx="218" cy="82" r="25"/>
                <circle cx="111" cy="100" r="21"/>
                <circle cx="190" cy="98" r="21"/>
            </g>
        `;
    }

    const female = gender === "female";

    character.innerHTML = `
    <svg viewBox="0 0 320 510"
         width="100%" height="100%"
         xmlns="http://www.w3.org/2000/svg">

        <defs>
            <linearGradient id="skinShade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="${skin}"/>
                <stop offset="100%" stop-color="${skin}"/>
            </linearGradient>

            <linearGradient id="shirtShade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="${clothes.top}"/>
                <stop offset="100%" stop-color="${clothes.bottom}"/>
            </linearGradient>

            <filter id="shadow">
                <feGaussianBlur stdDeviation="4"/>
            </filter>
        </defs>

        <!-- Ground shadow -->
        <ellipse cx="160" cy="478" rx="75" ry="9"
            fill="#090719" opacity=".35" filter="url(#shadow)"/>

        <!-- Hair behind body -->
        ${hairBack}

        <!-- Legs -->
        <path d="M119 350 L112 437 Q110 453 128 453
        L145 453 L151 350Z" fill="${skin}"/>

        <path d="M168 350 L174 437 Q176 453 192 453
        L207 453 L196 350Z" fill="${skin}"/>

        <!-- Socks -->
        <path d="M112 421 L145 421 L145 454
        L112 454Z" fill="#f2eafa"/>

        <path d="M174 421 L207 421 L207 454
        L174 454Z" fill="#f2eafa"/>

        <!-- Sneakers -->
        <path d="M109 448 Q119 441 145 449
        L153 464 Q151 473 134 474
        L99 471 Q92 464 109 448Z"
        fill="#f8f5ff"/>

        <path d="M176 449 Q191 440 207 449
        L219 464 Q217 473 198 474
        L170 471 Q165 463 176 449Z"
        fill="#f8f5ff"/>

        <path d="M105 465 L150 465 M174 465 L216 465"
        stroke="#b7a9dc" stroke-width="4"
        stroke-linecap="round"/>

        <!-- Neck -->
        <path d="M137 201 L137 246 Q160 263 183 246
        L183 201Z" fill="${skin}"/>

        <!-- Arms -->
        <path d="M112 254 Q90 275 83 337"
        stroke="${skin}" stroke-width="23"
        stroke-linecap="round" fill="none"/>

        <path d="M208 254 Q230 275 237 337"
        stroke="${skin}" stroke-width="23"
        stroke-linecap="round" fill="none"/>

        <!-- Hands -->
        <ellipse cx="83" cy="345" rx="13" ry="17" fill="${skin}"/>
        <ellipse cx="237" cy="345" rx="13" ry="17" fill="${skin}"/>

        <!-- Outfit -->
        <path d="M116 235 Q135 218 145 222
        L160 240 L175 222 Q190 218 204 235
        Q219 252 217 323 L210 355
        L110 355 L103 323 Q101 252 116 235Z"
        fill="url(#shirtShade)"/>

        <!-- Collar -->
        <path d="M139 225 L160 248 L181 225"
        stroke="#ffffff" stroke-opacity=".75"
        stroke-width="5" fill="none"/>

        <!-- Outfit details -->
        <path d="M160 249 L160 347"
        stroke="#ffffff" stroke-opacity=".25"
        stroke-width="2"/>

        <circle cx="172" cy="275" r="3" fill="#f9e6b5"/>
        <circle cx="172" cy="291" r="3" fill="#f9e6b5"/>
        <circle cx="172" cy="307" r="3" fill="#f9e6b5"/>

        <!-- Bottom clothing -->
        <path d="M110 350 L210 350 L203 409
        L163 409 L160 371 L157 409
        L117 409Z"
        fill="${clothes.bottom}"/>

        <!-- Head -->
        <ellipse cx="160" cy="132" rx="68" ry="85"
            fill="url(#skinShade)"/>

        <!-- Ears -->
        <ellipse cx="92" cy="144" rx="11" ry="18" fill="${skin}"/>
        <ellipse cx="228" cy="144" rx="11" ry="18" fill="${skin}"/>

        <!-- Hair on forehead -->
        ${hairFront}

        <!-- Eyebrows -->
        <path d="M118 121 Q132 111 146 121"
            stroke="${hair}" stroke-width="5"
            fill="none" stroke-linecap="round"/>

        <path d="M174 121 Q188 111 202 121"
            stroke="${hair}" stroke-width="5"
            fill="none" stroke-linecap="round"/>

        <!-- Eyes -->
        <g class="avatar-eyes">
            <ellipse cx="133" cy="143" rx="10" ry="13" fill="white"/>
            <ellipse cx="187" cy="143" rx="10" ry="13" fill="white"/>

            <ellipse cx="135" cy="145" rx="6" ry="9" fill="${eyes}"/>
            <ellipse cx="189" cy="145" rx="6" ry="9" fill="${eyes}"/>

            <circle cx="137" cy="141" r="2.5" fill="white"/>
            <circle cx="191" cy="141" r="2.5" fill="white"/>
        </g>

        <!-- Nose -->
        <path d="M160 146 L155 169 Q160 174 165 169"
            stroke="#b87e69" stroke-width="2.5"
            fill="none" stroke-linecap="round"/>

        <!-- Blush -->
        <ellipse cx="112" cy="169" rx="13" ry="7"
            fill="#e98f9e" opacity=".3"/>

        <ellipse cx="208" cy="169" rx="13" ry="7"
            fill="#e98f9e" opacity=".3"/>

        <!-- Lips -->
        <path d="M148 187 Q160 196 172 187"
            stroke="#a64d69" stroke-width="3"
            fill="none" stroke-linecap="round"/>

        ${female ? `
            <circle cx="228" cy="105" r="7" fill="#f5c5df"/>
        ` : ""}

    </svg>
    `;

    document.getElementById("previewOutfit").textContent =
        document.getElementById("outfit").selectedOptions[0].text;

    document.getElementById("previewName").textContent =
        document.getElementById("characterName").value || "Your Character";
}


// Update character when settings change
fields.forEach(id => {
    document.getElementById(id).addEventListener("change", createCharacter);
});

document.getElementById("characterName").addEventListener("input", () => {
    document.getElementById("previewName").textContent =
        document.getElementById("characterName").value || "Your Character";
});


// Random character
document.getElementById("randomButton").addEventListener("click", () => {
    fields.forEach(id => {
        const select = document.getElementById(id);
        select.selectedIndex = Math.floor(Math.random() * select.options.length);
    });

    createCharacter();
});


// Save character
document.getElementById("saveButton").addEventListener("click", () => {
    const data = {
        name: document.getElementById("characterName").value || "My Character",
        gender: document.getElementById("gender").value,
        skin: document.getElementById("skinColor").value,
        hairstyle: document.getElementById("hairstyle").value,
        hair: document.getElementById("hairColor").value,
        eyes: document.getElementById("eyeColor").value,
        outfit: document.getElementById("outfit").value
    };

    localStorage.setItem("skyshoesCharacter", JSON.stringify(data));

    document.getElementById("saveMessage").textContent =
        "♥ Your character has been saved!";
});


// Blinking animation
const blinkStyle = document.createElement("style");

blinkStyle.textContent = `
    .avatar-eyes {
        transform-box: fill-box;
        transform-origin: center;
        animation: avatarBlink 4s infinite;
    }

    @keyframes avatarBlink {
        0%, 44%, 48%, 100% { transform: scaleY(1); }
        46% { transform: scaleY(.08); }
    }
`;

document.head.appendChild(blinkStyle);


// Display character
createCharacter();