import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==================================
// SHOE COLLECTION
// ==================================

const shoes = {

    sneakers: {
        name: 'Flying Sneakers',
        description: 'Comfortable everyday sneakers. Perfect for exploring your world.',
        icon: '👟',
        price: 0,
        speed: 65,
        balance: 85,
        magic: 15,
        type: 'sneakers',
        color: '#a98cff'
    },

    heels: {
        name: 'Flying Heels',
        description: 'Elegant high heels with a beautiful floating effect.',
        icon: '👠',
        price: 150,
        speed: 45,
        balance: 55,
        magic: 45,
        type: 'heels',
        color: '#e77cae'
    },

    boots: {
        name: 'Flying Boots',
        description: 'Strong boots designed for powerful adventures.',
        icon: '🥾',
        price: 130,
        speed: 55,
        balance: 95,
        magic: 25,
        type: 'boots',
        color: '#ad805d'
    },

    sandals: {
        name: 'Flying Sandals',
        description: 'Lightweight footwear for relaxed flying.',
        icon: '🩴',
        price: 90,
        speed: 70,
        balance: 65,
        magic: 20,
        type: 'sandals',
        color: '#f1b66d'
    },

    magic: {
        name: 'Magic Shoes',
        description: 'Enchanted footwear filled with mysterious magical energy.',
        icon: '✨',
        price: 250,
        speed: 90,
        balance: 75,
        magic: 100,
        type: 'magic',
        color: '#a16aff'
    },

    space: {
        name: 'Space Shoes',
        description: 'Advanced footwear designed for zero-gravity adventures.',
        icon: '🚀',
        price: 300,
        speed: 100,
        balance: 85,
        magic: 65,
        type: 'space',
        color: '#62c6ef'
    }

};

const OWNED_KEY = 'skyshoesOwnedShoes';
const EQUIPPED_KEY = 'skyshoesEquipped';

let selectedShoe = 'sneakers';

function getOwnedShoes() {

    try {

        const owned = JSON.parse(localStorage.getItem(OWNED_KEY));

        if (Array.isArray(owned)) {
            return [...new Set(['sneakers', ...owned.filter(id => shoes[id])])];
        }

    } catch (error) {
        console.log('Using default shoe collection.');
    }

    return ['sneakers'];
}

function getEquippedShoe() {

    const equipped = localStorage.getItem(EQUIPPED_KEY);
    const owned = getOwnedShoes();

    return owned.includes(equipped) ? equipped : 'sneakers';
}

// ==================================
// THREE.JS VIEWER
// ==================================

const viewer = document.getElementById('shoeViewer');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#17182e');

const camera = new THREE.PerspectiveCamera(
    38,
    viewer.clientWidth / viewer.clientHeight,
    0.1,
    100
);

camera.position.set(3, 2.5, 4.5);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(viewer.clientWidth, viewer.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;

viewer.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 3;
controls.maxDistance = 8;
controls.target.set(0, 0.35, 0);

// LIGHTING

scene.add(new THREE.HemisphereLight(0xffffff, 0x665577, 2));

const mainLight = new THREE.DirectionalLight(0xffffff, 3);
mainLight.position.set(3, 5, 5);
scene.add(mainLight);

const pinkLight = new THREE.PointLight(0xff83c6, 35, 8);
pinkLight.position.set(-3, 2, 2);
scene.add(pinkLight);

const blueLight = new THREE.PointLight(0x829aff, 30, 8);
blueLight.position.set(3, 2, -3);
scene.add(blueLight);

// FLOOR

const floor = new THREE.Mesh(
    new THREE.CircleGeometry(2, 64),
    new THREE.MeshStandardMaterial({
        color: '#292644',
        roughness: 0.8
    })
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.12;
scene.add(floor);

// SHOE GROUP

let shoeGroup = new THREE.Group();
scene.add(shoeGroup);

// ==================================
// SHOE MODEL HELPERS
// ==================================

function makeMaterial(color, metalness = 0.05, roughness = 0.5) {

    return new THREE.MeshStandardMaterial({
        color,
        metalness,
        roughness
    });

}

function addBox(parent, x, y, z, sx, sy, sz, color, bevel = false) {

    let geometry;

    if (bevel) {

        geometry = new THREE.BoxGeometry(sx, sy, sz);

    } else {

        geometry = new THREE.BoxGeometry(sx, sy, sz);

    }

    const mesh = new THREE.Mesh(
        geometry,
        makeMaterial(color)
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    parent.add(mesh);

    return mesh;
}

function addSphere(parent, x, y, z, sx, sy, sz, color) {

    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(1, 32, 24),
        makeMaterial(color)
    );

    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);

    mesh.castShadow = true;

    parent.add(mesh);

    return mesh;
}

function addCylinder(parent, x, y, z, radiusTop, radiusBottom, height, color) {

    const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 32),
        makeMaterial(color)
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;

    parent.add(mesh);

    return mesh;
}

// ==================================
// CREATE 3D SHOES
// ==================================

function createShoe(type) {

    shoeGroup.clear();

    const data = shoes[type];

    const mainColor = data.color;

    const soleColor = '#ece8f3';
    const darkColor = '#29243b';

    // SOLE

    const sole = addSphere(
        shoeGroup,
        0, 0.05, 0,
        0.68, 0.12, 0.36,
        soleColor
    );

    // SHOE BODY

    addSphere(
        shoeGroup,
        -0.02, 0.18, 0,
        0.58, 0.23, 0.32,
        mainColor
    );

    // TOE

    addSphere(
        shoeGroup,
        0.43, 0.16, 0,
        0.25, 0.19, 0.31,
        mainColor
    );

    // HEEL / BACK

    addSphere(
        shoeGroup,
        -0.43, 0.19, 0,
        0.20, 0.22, 0.29,
        darkColor
    );

    // TYPE-SPECIFIC DESIGN

    if (type === 'sneakers') {

        addBox(shoeGroup, 0.02, 0.39, 0, 0.36, 0.035, 0.12, '#ffffff');

        for (let i = 0; i < 4; i++) {

            const lace = addBox(
                shoeGroup,
                0.20 - i * 0.10,
                0.40,
                0.08,
                0.035,
                0.025,
                0.22,
                '#ffffff'
            );

            lace.rotation.y = 0.2;

        }

        addBox(shoeGroup, 0, 0.09, 0.25, 0.35, 0.035, 0.025, mainColor);

    }

    if (type === 'heels') {

        addSphere(shoeGroup, 0, 0.33, 0, 0.39, 0.09, 0.25, mainColor);

        addCylinder(
            shoeGroup,
            -0.42, -0.10, 0,
            0.045, 0.06, 0.35,
            darkColor
        );

        addSphere(shoeGroup, 0.30, 0.30, 0, 0.14, 0.09, 0.20, mainColor);

        const strap = addBox(
            shoeGroup, -0.05, 0.40, 0,
            0.06, 0.06, 0.35, '#f8d7e7'
        );

        strap.rotation.z = -0.25;

    }

    if (type === 'boots') {

        addCylinder(
            shoeGroup,
            -0.28, 0.52, 0,
            0.20, 0.19, 0.55,
            mainColor
        );

        addBox(shoeGroup, -0.28, 0.54, 0.19, 0.035, 0.35, 0.025, '#e9d3b0');

        addSphere(shoeGroup, -0.28, 0.81, 0, 0.20, 0.07, 0.20, darkColor);

    }

    if (type === 'sandals') {

        addBox(shoeGroup, 0.05, 0.28, 0, 0.06, 0.07, 0.58, mainColor);

        const strap1 = addBox(shoeGroup, 0.18, 0.30, 0.12, 0.07, 0.07, 0.24, '#f7d9ae');
        strap1.rotation.y = 0.4;

        const strap2 = addBox(shoeGroup, -0.12, 0.30, 0.12, 0.07, 0.07, 0.24, '#f7d9ae');
        strap2.rotation.y = -0.4;

    }

    if (type === 'magic') {

        addSphere(shoeGroup, 0, 0.39, 0, 0.20, 0.08, 0.20, '#e8c6ff');

        for (let i = 0; i < 5; i++) {

            const star = addSphere(
                shoeGroup,
                Math.cos(i * 1.25) * 0.75,
                0.45 + Math.sin(i * 1.25) * 0.20,
                0.05,
                0.035, 0.035, 0.035,
                '#f6d4ff'
            );

        }

        addBox(shoeGroup, 0, 0.35, 0, 0.15, 0.03, 0.30, '#f0d3ff');

    }

    if (type === 'space') {

        addSphere(shoeGroup, 0, 0.37, 0, 0.48, 0.08, 0.28, '#a4dff5');

        addBox(shoeGroup, -0.30, 0.20, 0.18, 0.12, 0.13, 0.08, '#d8f4ff');

        addBox(shoeGroup, -0.30, 0.20, -0.18, 0.12, 0.13, 0.08, '#d8f4ff');

        addSphere(shoeGroup, 0.42, 0.18, 0, 0.13, 0.12, 0.20, '#8ae8ff');

    }

    // DISPLAY ROTATION

    shoeGroup.rotation.y = -0.5;

    // SHADOW

    const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(0.65, 48),
        new THREE.MeshBasicMaterial({
            color: '#080817',
            transparent: true,
            opacity: 0.35
        })
    );

    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.105;
    shoeGroup.add(shadow);

}

// ==================================
// UPDATE SHOE DETAILS
// ==================================

function updateDetails() {

    const shoe = shoes[selectedShoe];
    const owned = getOwnedShoes();
    const equipped = getEquippedShoe();

    document.getElementById('selectedShoeName').textContent = shoe.name;
    document.getElementById('selectedShoeDescription').textContent = shoe.description;

    document.getElementById('detailName').textContent = shoe.name;
    document.getElementById('detailDescription').textContent = shoe.description;

    document.getElementById('speedBar').style.width = shoe.speed + '%';
    document.getElementById('balanceBar').style.width = shoe.balance + '%';
    document.getElementById('magicBar').style.width = shoe.magic + '%';

    document.getElementById('shoePrice').textContent =
        shoe.price === 0 ? 'FREE' : shoe.price + ' COINS';

    const button = document.getElementById('mainShoeButton');

    if (!owned.includes(selectedShoe)) {

        button.textContent = 'Buy in Marketplace';

    } else if (equipped === selectedShoe) {

        button.textContent = '✓ Currently Equipped';

    } else {

        button.textContent = 'Equip Shoes';

    }

    document.querySelectorAll('.shoe-card').forEach(card => {

        card.classList.toggle(
            'selected',
            card.dataset.shoe === selectedShoe
        );

        const id = card.dataset.shoe;
        const span = card.querySelector('span');

        if (owned.includes(id)) {

            span.textContent =
                equipped === id ? '✓ EQUIPPED' : 'OWNED';

        } else {

            span.textContent =
                shoes[id].price + ' coins';

        }

    });

}

// ==================================
// SELECT SHOE
// ==================================

function selectShoe(id) {

    if (!shoes[id]) return;

    selectedShoe = id;

    createShoe(id);
    updateDetails();

    document.getElementById('shoeMessage').textContent = '';

}

// ==================================
// EQUIP OR BUY
// ==================================

document.getElementById('mainShoeButton').addEventListener('click', () => {

    const owned = getOwnedShoes();

    if (!owned.includes(selectedShoe)) {

        localStorage.setItem('skyshoesSelectedStore', 'shoes');

        window.location.href = 'mall.html';

        return;

    }

    localStorage.setItem(EQUIPPED_KEY, selectedShoe);

    document.getElementById('shoeMessage').textContent =
        '♥ ' + shoes[selectedShoe].name + ' equipped successfully!';

    updateDetails();

});

// ==================================
// SHOE CARDS
// ==================================

document.querySelectorAll('.shoe-card').forEach(card => {

    card.addEventListener('click', () => {

        selectShoe(card.dataset.shoe);

    });

});

// ==================================
// ROTATION BUTTON
// ==================================

document.getElementById('rotateShoe').addEventListener('click', () => {

    shoeGroup.rotation.y += Math.PI / 2;

});

// RESET VIEW

document.getElementById('resetShoe').addEventListener('click', () => {

    shoeGroup.rotation.set(0, -0.5, 0);

    camera.position.set(3, 2.5, 4.5);

    controls.target.set(0, 0.35, 0);

    controls.update();

});

// ==================================
// ANIMATION
// ==================================

function animate() {

    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);

}

animate();

// ==================================
// RESPONSIVE
// ==================================

window.addEventListener('resize', () => {

    const width = viewer.clientWidth;
    const height = viewer.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

});

// ==================================
// START
// ==================================

const equipped = getEquippedShoe();

selectShoe(equipped);