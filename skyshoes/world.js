import * as THREE from 'three';

// ======================================
// WORLD INFORMATION
// ======================================

const worlds = {

    ordinary: {
        name: 'Ordinary World',
        description: 'Experience everyday life in a beautiful modern city.',
        sky: '#85baf0',
        ground: '#63845d',
        locations: [
            ['🏠', 'My Apartment', 'Your personal home. Relax, decorate and rest.', 'apartment.html'],
            ['🎓', 'College', 'Attend classes, meet friends and explore campus.', 'life.html'],
            ['🏢', 'Office', 'Build your career and gain experience.', 'life.html'],
            ['🛍️', 'Shopping Mall', 'Discover fashion, accessories and technology.', 'mall.html'],
            ['🍕', 'Restaurant', 'Enjoy delicious food and drinks.', 'restaurant.html'],
            ['🌳', 'City Park', 'Relax, walk and spend time outdoors.', 'life.html'],
            ['🏖️', 'City Beach', 'Enjoy the sea and beautiful sunsets.', 'life.html'],
            ['🎡', 'Entertainment Centre', 'Have fun and discover new activities.', 'life.html']
        ]
    },

    space: {
        name: 'Space World',
        description: 'Travel between planets, explore galaxies and discover the unknown.',
        sky: '#090b2b',
        ground: '#25254c',
        locations: [
            ['🌌', 'Galaxy Centre', 'Explore distant galaxies.'],
            ['🪐', 'Planet Nova', 'Discover a mysterious planet.'],
            ['🚀', 'Space Station', 'Visit a futuristic space station.'],
            ['👽', 'Alien City', 'Meet the residents of another world.'],
            ['🌙', 'Moon Base', 'Explore life on the moon.'],
            ['✨', 'Cosmic Garden', 'Discover glowing cosmic plants.']
        ]
    },

    island: {
        name: 'Island World',
        description: 'Escape to tropical islands, crystal-clear beaches and underwater cities.',
        sky: '#65c9e9',
        ground: '#e3d49c',
        locations: [
            ['🏝️', 'Tropical Island', 'Discover your own paradise.'],
            ['🏨', 'Beach Resort', 'Relax in a beautiful resort.'],
            ['🌊', 'Underwater City', 'Explore a city beneath the ocean.'],
            ['🚤', 'Boat Harbour', 'Travel across the islands.'],
            ['🐚', 'Coral Kingdom', 'Discover beautiful underwater life.'],
            ['💎', 'Treasure Cove', 'Search for hidden treasures.']
        ]
    },

    fantasy: {
        name: 'Fantasy World',
        description: 'Enter magical kingdoms filled with castles and enchanted forests.',
        sky: '#46346e',
        ground: '#50634d',
        locations: [
            ['🏰', 'Royal Castle', 'Visit the magical royal kingdom.'],
            ['🌲', 'Enchanted Forest', 'Discover mysterious forest paths.'],
            ['🐉', 'Dragon Valley', 'Meet legendary creatures.'],
            ['🪄', 'Wizard Academy', 'Learn magical abilities.'],
            ['🌺', 'Magic Garden', 'Explore enchanted flowers.'],
            ['🔮', 'Crystal Palace', 'Discover ancient secrets.']
        ]
    },

    chocolate: {
        name: 'Chocolate World',
        description: 'Explore a sweet world made of chocolate and candy.',
        sky: '#a77b83',
        ground: '#78452f',
        locations: [
            ['🍫', 'Chocolate City', 'Explore a city made of chocolate.'],
            ['🍬', 'Candy Town', 'Visit a colourful candy village.'],
            ['🏰', 'Chocolate Castle', 'Discover a delicious castle.'],
            ['🍩', 'Dessert Cafe', 'Enjoy sweet treats.'],
            ['🍪', 'Gingerbread House', 'Explore a magical little house.'],
            ['🍦', 'Ice Cream Valley', 'Discover a frozen dessert paradise.']
        ]
    },

    fairy: {
        name: 'Fairy World',
        description: 'Discover beautiful fairy villages, magical gardens and glowing lakes.',
        sky: '#b5a3d9',
        ground: '#54765f',
        locations: [
            ['🧚', 'Fairy Village', 'Visit a village of magical people.'],
            ['🌸', 'Fairy Garden', 'Explore glowing flowers.'],
            ['🦋', 'Butterfly Forest', 'Discover beautiful butterflies.'],
            ['🏯', 'Fairy Palace', 'Visit the magical palace.'],
            ['💧', 'Magic Lake', 'Discover a mysterious lake.'],
            ['✨', 'Starlight Valley', 'Explore a glowing valley.']
        ]
    }

};

// ======================================
// LOCATION DISPLAY
// ======================================

let selectedLocation = null;

function displayLocations(worldId) {

    const grid = document.getElementById('locationGrid');

    grid.innerHTML = '';

    worlds[worldId].locations.forEach(location => {

        const card = document.createElement('div');

        card.className = 'location-card';

        card.innerHTML = `
            <div class="location-icon">${location[0]}</div>
            <h3>${location[1]}</h3>
            <p>${location[2]}</p>
            <span>Explore location →</span>
        `;

        card.addEventListener('click', () => {
            openWorldPopup(location);
        });

        grid.appendChild(card);

    });

}

// ======================================
// WORLD POPUP
// ======================================

function openWorldPopup(location) {

    selectedLocation = location;

    document.getElementById('popupLocationIcon').textContent = location[0];

    document.getElementById('popupLocationName').textContent = location[1];

    document.getElementById('popupLocationDescription').textContent = location[2];

    document.getElementById('worldPopup').classList.add('show');

}

window.closeWorldPopup = function() {

    document.getElementById('worldPopup').classList.remove('show');

};

window.visitSelectedLocation = function() {

    if (!selectedLocation) return;

    const destination = selectedLocation[3];

    if (destination) {

        window.location.href = destination;

    } else {

        alert(
            'Your adventure in ' + selectedLocation[1] +
            ' is coming soon! ✨'
        );

        closeWorldPopup();

    }

};

// ======================================
// 3D WORLD SCENE
// ======================================

const sceneContainer = document.getElementById('worldScene');

const scene = new THREE.Scene();

scene.background = new THREE.Color('#85baf0');

scene.fog = new THREE.Fog('#85baf0', 18, 55);

const camera = new THREE.PerspectiveCamera(
    55,
    sceneContainer.clientWidth / sceneContainer.clientHeight,
    0.1,
    100
);

camera.position.set(10, 9, 15);

camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    sceneContainer.clientWidth,
    sceneContainer.clientHeight
);

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.shadowMap.enabled = true;

renderer.outputColorSpace = THREE.SRGBColorSpace;

sceneContainer.appendChild(renderer.domElement);

// ======================================
// CAMERA DRAG CONTROLS
// ======================================

let dragging = false;

let previousX = 0;

let previousY = 0;

let cameraAngle = 0;

let cameraHeight = 9;

renderer.domElement.addEventListener('pointerdown', event => {

    dragging = true;

    previousX = event.clientX;

    previousY = event.clientY;

});

window.addEventListener('pointerup', () => {
    dragging = false;
});

window.addEventListener('pointermove', event => {

    if (!dragging) return;

    const deltaX = event.clientX - previousX;

    const deltaY = event.clientY - previousY;

    cameraAngle -= deltaX * 0.005;

    cameraHeight = THREE.MathUtils.clamp(
        cameraHeight + deltaY * 0.025,
        5,
        16
    );

    previousX = event.clientX;

    previousY = event.clientY;

});

// ======================================
// LIGHTS
// ======================================

scene.add(new THREE.HemisphereLight(0xffffff, 0x526078, 2));

const sun = new THREE.DirectionalLight(0xffffff, 2.5);

sun.position.set(8, 15, 10);

sun.castShadow = true;

scene.add(sun);

// ======================================
// MATERIALS AND OBJECTS
// ======================================

function material(color) {

    return new THREE.MeshStandardMaterial({
        color,
        roughness: 0.85
    });

}

function addBox(x, y, z, width, height, depth, color) {

    const object = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        material(color)
    );

    object.position.set(x, y, z);

    object.castShadow = true;

    object.receiveShadow = true;

    scene.add(object);

    return object;

}

function addSphere(x, y, z, radius, color) {

    const object = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 18, 18),
        material(color)
    );

    object.position.set(x, y, z);

    object.castShadow = true;

    scene.add(object);

    return object;

}

// ======================================
// WORLD BUILDING
// ======================================

let worldObjects = [];

function clearWorld() {

    worldObjects.forEach(object => {

        scene.remove(object);

        object.traverse(child => {

            if (child.geometry) child.geometry.dispose();

            if (child.material) {

                if (Array.isArray(child.material)) {
                    child.material.forEach(m => m.dispose());
                } else {
                    child.material.dispose();
                }

            }

        });

    });

    worldObjects = [];

}

function remember(object) {

    worldObjects.push(object);

    return object;

}

function createCity() {

    // Ground

    remember(addBox(0, -0.35, 0, 40, 0.5, 40, '#63845d'));

    // Roads

    remember(addBox(0, -0.07, 0, 5, 0.08, 40, '#353b4c'));

    remember(addBox(0, -0.06, 0, 40, 0.08, 4, '#353b4c'));

    // Road markings

    for (let i = -17; i <= 17; i += 5) {

        remember(addBox(0, 0, i, 0.12, 0.02, 2, '#f2e5a4'));

        remember(addBox(i, 0, 0, 2, 0.02, 0.12, '#f2e5a4'));

    }

    // Buildings

    const buildings = [
        [-8, 2, -8, 4, 5, 4, '#e7b5a0'],
        [0, 3, -10, 4, 7, 4, '#a6a9d7'],
        [8, 2, -8, 4, 5, 4, '#d9c3e9'],
        [-9, 2, 6, 4, 5, 4, '#d7a8c4'],
        [9, 3, 7, 4, 7, 4, '#b5c8d7'],
        [-15, 2, -1, 4, 5, 4, '#e6d1a5'],
        [15, 2, -1, 4, 5, 4, '#d7b4a1']
    ];

    buildings.forEach(data => {

        const [x, y, z, w, h, d, color] = data;

        remember(addBox(x, y, z, w, h, d, color));

        // Roof

        remember(addBox(x, y + h / 2 + 0.15, z, w + 0.3, 0.3, d + 0.3, '#44465e'));

        // Windows

        for (let floor = 0; floor < Math.floor(h / 1.5); floor++) {

            for (let window = -1; window <= 1; window++) {

                const windowObject = addBox(
                    x + window,
                    y - h / 2 + 1 + floor * 1.5,
                    z + d / 2 + 0.06,
                    0.55,
                    0.7,
                    0.08,
                    '#8fe3ed'
                );

                remember(windowObject);

            }

        }

    });

    // Trees

    for (let i = 0; i < 12; i++) {

        const x = (Math.random() - 0.5) * 30;

        const z = (Math.random() - 0.5) * 30;

        remember(addBox(x, 0.5, z, 0.25, 1.5, 0.25, '#74513c'));

        remember(addSphere(x, 1.6, z, 0.9, '#4d9665'));

    }

    // Sun

    remember(addSphere(-12, 13, -16, 2, '#fff0a6'));

}

// ======================================
// OTHER WORLD ENVIRONMENTS
// ======================================

function createFantasy() {

    remember(addBox(0, -0.3, 0, 40, 0.5, 40, '#53694d'));

    // Castle towers

    for (let i = -1; i <= 1; i += 2) {

        remember(addBox(i * 4, 2, -5, 3, 5, 3, '#b7a0d8'));

        const roof = new THREE.Mesh(
            new THREE.ConeGeometry(2, 3, 4),
            material('#7e5aab')
        );

        roof.position.set(i * 4, 6, -5);

        scene.add(roof);

        remember(roof);

    }

    remember(addBox(0, 2, -5, 6, 5, 3, '#d2b8e6'));

    // Magical trees

    for (let i = 0; i < 12; i++) {

        const x = (Math.random() - 0.5) * 25;

        const z = (Math.random() - 0.5) * 25;

        remember(addBox(x, 1, z, 0.3, 2, 0.3, '#684c54'));

        remember(addSphere(x, 2.5, z, 1, '#8f72b7'));

    }

}

function createIsland() {

    remember(addBox(0, -0.3, 0, 40, 0.5, 40, '#e4d39a'));

    // Ocean

    remember(addBox(0, -0.65, 0, 80, 0.1, 80, '#329ec4'));

    // Island

    const island = new THREE.Mesh(
        new THREE.CylinderGeometry(12, 14, 0.6, 48),
        material('#e6d49a')
    );

    island.position.y = -0.15;

    scene.add(island);

    remember(island);

    // Palm trees

    for (let i = 0; i < 9; i++) {

        const x = (Math.random() - 0.5) * 16;

        const z = (Math.random() - 0.5) * 16;

        remember(addBox(x, 1, z, 0.3, 3, 0.3, '#825a36'));

        for (let leaf = 0; leaf < 5; leaf++) {

            const angle = leaf * Math.PI * 2 / 5;

            remember(addSphere(
                x + Math.cos(angle) * 1.1,
                2.8,
                z + Math.sin(angle) * 1.1,
                0.65,
                '#338b60'
            ));

        }

    }

}

function createSpace() {

    remember(addBox(0, -0.3, 0, 40, 0.5, 40, '#202047'));

    for (let i = 0; i < 30; i++) {

        remember(addSphere(
            (Math.random() - 0.5) * 35,
            Math.random() * 15,
            (Math.random() - 0.5) * 35,
            0.12,
            '#ffffff'
        ));

    }

    // Planets

    remember(addSphere(-7, 4, -6, 3, '#8c6bce'));

    remember(addSphere(8, 6, -12, 2, '#e3a4bb'));

    remember(addSphere(0, 2, 5, 1.5, '#6eadd6'));

}

function createChocolate() {

    remember(addBox(0, -0.3, 0, 40, 0.5, 40, '#75452f'));

    // Chocolate buildings

    for (let i = -1; i <= 1; i++) {

        remember(addBox(i * 6, 2, -5, 4, 4, 4, '#a66a45'));

        remember(addBox(i * 6, 4.3, -5, 4.5, 0.4, 4.5, '#60351f'));

    }

    // Candy decorations

    for (let i = 0; i < 18; i++) {

        remember(addSphere(
            (Math.random() - 0.5) * 25,
            0.5 + Math.random() * 2,
            (Math.random() - 0.5) * 25,
            0.45,
            ['#f28cb4', '#e8c5ff', '#f9e3a5'][i % 3]
        ));

    }

}

function createFairy() {

    remember(addBox(0, -0.3, 0, 40, 0.5, 40, '#62865e'));

    // Fairy palace

    remember(addBox(0, 2, -7, 7, 4, 4, '#e5c7ed'));

    for (let i = -1; i <= 1; i += 2) {

        const tower = new THREE.Mesh(
            new THREE.CylinderGeometry(1, 1.3, 6, 16),
            material('#c5a4e8')
        );

        tower.position.set(i * 4, 3, -7);

        scene.add(tower);

        remember(tower);

        const roof = new THREE.Mesh(
            new THREE.ConeGeometry(1.5, 2, 16),
            material('#eaa6d0')
        );

        roof.position.set(i * 4, 7, -7);

        scene.add(roof);

        remember(roof);

    }

    // Glowing flowers

    for (let i = 0; i < 25; i++) {

        remember(addSphere(
            (Math.random() - 0.5) * 25,
            0.4,
            (Math.random() - 0.5) * 25,
            0.22,
            ['#ffb4dc', '#c9a6ff', '#fff2a8'][i % 3]
        ));

    }

}

// ======================================
// WORLD SELECTION
// ======================================

let currentWorld = 'ordinary';

function buildWorld(worldId) {

    clearWorld();

    const data = worlds[worldId];

    scene.background = new THREE.Color(data.sky);

    scene.fog.color.set(data.sky);

    if (worldId === 'ordinary') createCity();

    if (worldId === 'fantasy') createFantasy();

    if (worldId === 'island') createIsland();

    if (worldId === 'space') createSpace();

    if (worldId === 'chocolate') createChocolate();

    if (worldId === 'fairy') createFairy();

}

window.selectWorld = function(worldId) {

    if (!worlds[worldId]) return;

    currentWorld = worldId;

    document.getElementById('worldName').textContent =
        worlds[worldId].name;

    document.getElementById('worldDescription').textContent =
        worlds[worldId].description;

    document.querySelectorAll('.world-buttons button').forEach(button => {

        button.classList.remove('selected');

        if (button.textContent.toLowerCase().includes(worldId)) {
            button.classList.add('selected');
        }

    });

    localStorage.setItem('skyshoesCurrentWorld', worldId);

    const url = new URL(window.location.href);

    url.searchParams.set('world', worldId);

    window.history.replaceState({}, '', url);

    displayLocations(worldId);

    buildWorld(worldId);

};

// ======================================
// ANIMATION
// ======================================

function animate() {

    requestAnimationFrame(animate);

    const radius = 18;

    camera.position.x = Math.sin(cameraAngle) * radius;

    camera.position.z = Math.cos(cameraAngle) * radius;

    camera.position.y = cameraHeight;

    camera.lookAt(0, 1, 0);

    renderer.render(scene, camera);

}

animate();

// ======================================
// RESIZE
// ======================================

window.addEventListener('resize', () => {

    camera.aspect =
        sceneContainer.clientWidth / sceneContainer.clientHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        sceneContainer.clientWidth,
        sceneContainer.clientHeight
    );

});

// ======================================
// STARTUP
// ======================================

document.getElementById('worldPopup').addEventListener('click', event => {

    if (event.target.id === 'worldPopup') {
        closeWorldPopup();
    }

});

window.addEventListener('keydown', event => {

    if (event.key === 'Escape') {
        closeWorldPopup();
    }

});

const urlWorld = new URLSearchParams(window.location.search).get('world');

const savedWorld = localStorage.getItem('skyshoesCurrentWorld');

const startingWorld = worlds[urlWorld]
    ? urlWorld
    : worlds[savedWorld]
        ? savedWorld
        : 'ordinary';

selectWorld(startingWorld);