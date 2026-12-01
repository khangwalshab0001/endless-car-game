import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

export function createField() {
    const field = new THREE.Group();
    const soilMat = new THREE.MeshStandardMaterial({ color: 0x80603a, roughness: 1 });
    const soil = new THREE.Mesh(new THREE.BoxGeometry(18, 0.18, 18), soilMat);
    soil.position.y = 0.02;
    soil.receiveShadow = true;
    field.add(soil);

    const grassMats = [
        new THREE.MeshStandardMaterial({ color: 0x718b37, roughness: 1 }),
        new THREE.MeshStandardMaterial({ color: 0x9b9a45, roughness: 1 }),
        new THREE.MeshStandardMaterial({ color: 0x526f2e, roughness: 1 })
    ];
    const flowerMats = [
        new THREE.MeshStandardMaterial({ color: 0xe5c84b, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: 0xd67b91, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ color: 0xf0e6c8, roughness: 0.9 })
    ];
    let seed = 9182;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

    // Small individual crop/grass clumps instead of flat green bars.
    for (let i = 0; i < 240; i++) {
        const x = (rand() - 0.5) * 17;
        const z = (rand() - 0.5) * 17;
        const h = 0.22 + rand() * 0.42;
        const blade = new THREE.Mesh(
            new THREE.ConeGeometry(0.055 + rand() * 0.035, h, 4),
            grassMats[Math.floor(rand() * grassMats.length)]
        );
        blade.position.set(x, 0.12 + h / 2, z);
        blade.rotation.z = (rand() - 0.5) * 0.45;
        blade.rotation.x = (rand() - 0.5) * 0.45;
        field.add(blade);

        if (i % 8 === 0) {
            const flower = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 6), flowerMats[Math.floor(rand() * flowerMats.length)]);
            flower.position.set(x, 0.28 + h, z);
            field.add(flower);
        }
    }
    return field;
}
