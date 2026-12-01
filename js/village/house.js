import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

export function createHouse() {
    const house = new THREE.Group();

    // Indian village home: plastered walls, a flat concrete roof and a small veranda.
    const wallColors = [0xd9c6a5, 0xcdbb9b, 0xe0d2b8, 0xc9b69a];
    const wallMat = new THREE.MeshStandardMaterial({
        color: wallColors[Math.floor(Math.random() * wallColors.length)],
        roughness: 0.96
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xf0e6d2, roughness: 0.9 });
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x77766e, roughness: 1 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x4b3022, roughness: 0.88 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x18232a, roughness: 0.85 });
    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x7895a0, metalness: 0.12, roughness: 0.28
    });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x343b3d, metalness: 0.55, roughness: 0.5 });

    function addBox(w, h, d, material, x, y, z, parent = house) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
    }

    // Main plastered structure.
    addBox(8, 5, 8, wallMat, 0, 2.5, 0);

    // Flat RCC roof and raised parapet wall.
    addBox(8.5, 0.32, 8.5, concreteMat, 0, 5.16, 0);
    addBox(8.5, 0.72, 0.22, trimMat, 0, 5.65, -4.12);
    addBox(8.5, 0.72, 0.22, trimMat, 0, 5.65, 4.12);
    addBox(0.22, 0.72, 8.1, trimMat, -4.12, 5.65, 0);
    addBox(0.22, 0.72, 8.1, trimMat, 4.12, 5.65, 0);

    // Front roof fascia and subtle painted border.
    addBox(8.05, 0.16, 0.12, trimMat, 0, 4.92, 4.08);

    // Main wooden entrance, recessed dark opening and lintel.
    addBox(1.55, 3.05, 0.12, darkMat, 0, 1.58, 4.055);
    addBox(1.38, 2.82, 0.12, woodMat, 0, 1.48, 4.13);
    addBox(0.08, 2.72, 0.05, metalMat, 0.53, 1.48, 4.205);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), metalMat);
    knob.position.set(0.48, 1.45, 4.25);
    house.add(knob);
    addBox(1.95, 0.18, 0.32, trimMat, 0, 3.18, 4.12);

    // Two front windows with plaster surrounds, glass and simple metal grills.
    function addFrontWindow(x) {
        addBox(1.75, 1.62, 0.16, trimMat, x, 3.05, 4.06);
        addBox(1.42, 1.30, 0.10, darkMat, x, 3.05, 4.16);
        addBox(1.25, 1.12, 0.06, glassMat, x, 3.05, 4.22);
        addBox(0.055, 1.22, 0.055, metalMat, x - 0.38, 3.05, 4.28);
        addBox(0.055, 1.22, 0.055, metalMat, x, 3.05, 4.28);
        addBox(0.055, 1.22, 0.055, metalMat, x + 0.38, 3.05, 4.28);
        addBox(1.28, 0.055, 0.055, metalMat, x, 3.05, 4.28);
        addBox(1.28, 0.055, 0.055, metalMat, x, 2.72, 4.28);
        addBox(1.95, 0.14, 0.34, trimMat, x, 3.93, 4.12);
        addBox(2.05, 0.13, 0.42, concreteMat, x, 2.17, 4.26);
    }
    addFrontWindow(-2.45);
    addFrontWindow(2.45);

    // Small shaded veranda with two square pillars and a concrete step.
    addBox(7.2, 0.22, 1.65, concreteMat, 0, 0.16, 4.65);
    addBox(0.34, 3.15, 0.34, trimMat, -3.15, 1.72, 5.15);
    addBox(0.34, 3.15, 0.34, trimMat, 3.15, 1.72, 5.15);
    addBox(7.25, 0.22, 1.55, concreteMat, 0, 3.35, 5.15);
    addBox(7.45, 0.12, 1.72, trimMat, 0, 3.48, 5.15);

    // Side ventilation windows add depth when viewed while driving past.
    for (const side of [-1, 1]) {
        addBox(0.14, 1.0, 1.45, trimMat, side * 4.06, 3.15, -1.7);
        addBox(0.08, 0.78, 1.18, darkMat, side * 4.15, 3.15, -1.7);
        addBox(0.05, 0.68, 0.05, metalMat, side * 4.2, 3.15, -2.05);
        addBox(0.05, 0.68, 0.05, metalMat, side * 4.2, 3.15, -1.7);
        addBox(0.05, 0.68, 0.05, metalMat, side * 4.2, 3.15, -1.35);
    }

    // Small rooftop water tank, common on many village homes.
    const tank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.62, 1.05, 16),
        new THREE.MeshStandardMaterial({ color: 0x536f78, roughness: 0.72 })
    );
    tank.position.set(2.55, 6.35, -2.65);
    tank.castShadow = true;
    house.add(tank);
    const tankTop = new THREE.Mesh(
        new THREE.CylinderGeometry(0.64, 0.64, 0.10, 16),
        metalMat
    );
    tankTop.position.set(2.55, 6.92, -2.65);
    house.add(tankTop);

    // Keep the existing collision interface used by main.js.
    const collisionBox = new THREE.Mesh(
        new THREE.BoxGeometry(7.5, 5, 7.5),
        new THREE.MeshBasicMaterial({ visible: false })
    );
    collisionBox.position.set(0, 2.5, 0);
    house.add(collisionBox);
    house.userData.collider = collisionBox;

    return house;
}
