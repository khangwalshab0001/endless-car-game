import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

export function createTemple() {
    const temple = new THREE.Group();

    const stone = new THREE.MeshStandardMaterial({ color: 0xd8c3a0, roughness: 0.92 });
    const lightStone = new THREE.MeshStandardMaterial({ color: 0xf0dfbd, roughness: 0.88 });
    const saffron = new THREE.MeshStandardMaterial({ color: 0xc96822, roughness: 0.8 });
    const red = new THREE.MeshStandardMaterial({ color: 0x9e3428, roughness: 0.85 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x38251d, roughness: 0.9 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd5a43b, metalness: 0.55, roughness: 0.35 });
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x17110d });

    function addBox(w, h, d, mat, x, y, z, parent = temple) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
    }

    function addCylinder(rt, rb, h, mat, x, y, z, segments = 12) {
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segments), mat);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        temple.add(mesh);
        return mesh;
    }

    // Raised stone platform and layered decorative edges
    addBox(7.1, 0.42, 7.1, stone, 0, 0.21, 0);
    addBox(6.75, 0.16, 6.75, lightStone, 0, 0.50, 0);
    addBox(6.25, 0.18, 6.25, red, 0, 0.66, 0);
    addBox(5.85, 0.18, 5.85, lightStone, 0, 0.82, 0);

    // Main sanctum walls
    addBox(4.9, 3.45, 4.9, stone, 0, 2.52, 0);
    addBox(5.12, 0.24, 5.12, red, 0, 4.30, 0);
    addBox(5.32, 0.20, 5.32, lightStone, 0, 4.48, 0);

    // Front recessed doorway, facing +Z
    addBox(1.55, 2.65, 0.10, dark, 0, 2.15, 2.47);
    addBox(1.95, 0.20, 0.24, red, 0, 3.55, 2.50);
    addBox(1.72, 0.12, 0.28, gold, 0, 3.42, 2.52);
    addBox(0.12, 2.55, 0.22, lightStone, -0.91, 2.15, 2.55);
    addBox(0.12, 2.55, 0.22, lightStone, 0.91, 2.15, 2.55);

    // Door panels and golden detailing
    addBox(0.66, 2.25, 0.07, red, -0.37, 1.95, 2.57);
    addBox(0.66, 2.25, 0.07, red, 0.37, 1.95, 2.57);
    addBox(0.035, 2.12, 0.025, gold, 0, 1.95, 2.62);
    for (const x of [-0.64, -0.37, 0.37, 0.64]) {
        for (const y of [1.05, 1.75, 2.45]) {
            const stud = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), gold);
            stud.position.set(x, y, 2.63);
            temple.add(stud);
        }
    }

    // Porch roof and four carved pillars
    addBox(4.2, 0.22, 1.75, red, 0, 3.72, 3.28);
    addBox(4.35, 0.14, 1.9, lightStone, 0, 3.88, 3.28);
    for (const x of [-1.65, 1.65]) {
        for (const z of [2.72, 3.85]) {
            addCylinder(0.17, 0.22, 2.75, lightStone, x, 2.30, z, 10);
            addCylinder(0.24, 0.24, 0.18, gold, x, 0.98, z, 10);
            addCylinder(0.24, 0.24, 0.18, gold, x, 3.62, z, 10);
            addCylinder(0.20, 0.20, 0.16, red, x, 3.48, z, 10);
        }
    }

    // Broad entrance steps
    for (let i = 0; i < 3; i++) {
        addBox(3.4 - i * 0.28, 0.18, 0.48, lightStone,
            0, 0.09 + i * 0.18, 4.05 + i * 0.43);
    }

    // Traditional North Indian shikhara: stacked tapering tiers
    addCylinder(1.95, 2.25, 0.28, red, 0, 4.72, 0, 12);
    const shikhara = new THREE.Mesh(
        new THREE.ConeGeometry(1.82, 3.55, 12, 5),
        saffron
    );
    shikhara.position.set(0, 6.55, 0);
    shikhara.castShadow = true;
    temple.add(shikhara);

    for (let i = 0; i < 5; i++) {
        const y = 5.15 + i * 0.55;
        const radius = 1.48 - i * 0.25;
        addCylinder(radius, radius + 0.12, 0.10, red, 0, y, 0, 12);
        addCylinder(radius * 0.93, radius * 0.93, 0.055, gold, 0, y + 0.07, 0, 12);
    }

    // Kalash and finial
    addCylinder(0.12, 0.18, 0.45, gold, 0, 8.42, 0, 10);
    const kalash = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), gold);
    kalash.position.set(0, 8.72, 0);
    kalash.scale.y = 1.25;
    temple.add(kalash);
    addCylinder(0.045, 0.045, 1.05, gold, 0, 9.28, 0, 8);

    // Small saffron flag
    const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(0.95, 0.48),
        new THREE.MeshStandardMaterial({ color: 0xff741f, side: THREE.DoubleSide, roughness: 0.8 })
    );
    flag.position.set(0.47, 9.48, 0);
    temple.add(flag);

    // Decorative front wall bands and side windows
    addBox(5.0, 0.10, 0.08, red, 0, 3.95, 2.48);
    for (const x of [-1.65, 1.65]) {
        addBox(0.72, 1.0, 0.08, red, x, 2.55, 2.49);
        addBox(0.48, 0.72, 0.06, dark, x, 2.55, 2.55);
        addBox(0.08, 0.86, 0.08, gold, x, 2.55, 2.60);
    }

    // Hanging temple bells under porch roof
    for (const x of [-1.0, 0, 1.0]) {
        addCylinder(0.035, 0.035, 0.28, gold, x, 3.47, 3.35, 8);
        const bell = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 10), gold);
        bell.position.set(x, 3.27, 3.35);
        bell.rotation.x = Math.PI;
        temple.add(bell);
    }

    // Retain a walk-blocking collider around the temple building
    const collisionBox = new THREE.Mesh(
        new THREE.BoxGeometry(5.8, 4, 5.8),
        new THREE.MeshBasicMaterial({ visible: false })
    );
    collisionBox.position.set(0, 2, 0);
    temple.add(collisionBox);
    temple.userData.collider = collisionBox;

    return temple;
}
