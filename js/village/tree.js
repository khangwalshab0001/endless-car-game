import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

export function createTree() {
    const tree = new THREE.Group();
    const bark = new THREE.MeshStandardMaterial({ color: 0x654326, roughness: 1 });
    const leafMats = [
        new THREE.MeshStandardMaterial({ color: 0x285f2d, roughness: 1 }),
        new THREE.MeshStandardMaterial({ color: 0x367b35, roughness: 1 }),
        new THREE.MeshStandardMaterial({ color: 0x4b873b, roughness: 1 }),
        new THREE.MeshStandardMaterial({ color: 0x6b9846, roughness: 1 })
    ];

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, 3.7, 9), bark);
    trunk.position.y = 1.85;
    trunk.castShadow = true;
    tree.add(trunk);

    // A few angled branches make the crown less like a row of perfect spheres.
    for (let i = 0; i < 4; i++) {
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.13, 1.65, 7), bark);
        const angle = i * Math.PI / 2 + 0.4;
        branch.position.set(Math.cos(angle) * 0.55, 3.15, Math.sin(angle) * 0.55);
        branch.rotation.z = Math.cos(angle) * -0.65;
        branch.rotation.x = Math.sin(angle) * 0.65;
        branch.castShadow = true;
        tree.add(branch);
    }

    // Uneven overlapping leaf clusters create a fuller, more natural crown.
    const clusters = [
        [0, 4.25, 0, 1.45, 1.25, 1.35],
        [-0.95, 4.15, 0.15, 1.05, 1.0, 1.05],
        [0.9, 4.35, -0.2, 1.15, 1.1, 1.0],
        [0.15, 4.45, 0.95, 1.0, 0.95, 1.05],
        [-0.25, 4.75, -0.9, 1.0, 1.0, 0.95],
        [0.15, 5.35, 0.05, 1.05, 1.0, 1.0],
        [-1.0, 4.95, -0.55, 0.78, 0.8, 0.8],
        [1.05, 4.9, 0.55, 0.82, 0.85, 0.82]
    ];
    clusters.forEach((c, i) => {
        const leaves = new THREE.Mesh(
            new THREE.IcosahedronGeometry(1, 2),
            leafMats[i % leafMats.length]
        );
        leaves.position.set(c[0], c[1], c[2]);
        leaves.scale.set(c[3], c[4], c[5]);
        leaves.rotation.set(i * 0.17, i * 0.61, i * 0.11);
        leaves.castShadow = true;
        leaves.receiveShadow = true;
        tree.add(leaves);
    });

    const collider = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 3.7, 1.25),
        new THREE.MeshBasicMaterial({ visible: false })
    );
    collider.position.y = 1.85;
    tree.add(collider);
    tree.userData.collider = collider;
    return tree;
}
