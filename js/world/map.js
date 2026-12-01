import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

function makeGroundTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#829052";
    ctx.fillRect(0, 0, 512, 512);
    let seed = 7341;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < 12000; i++) {
        const green = rand() > 0.25;
        ctx.globalAlpha = 0.08 + rand() * 0.18;
        ctx.fillStyle = green ? (rand() > 0.5 ? "#466b32" : "#b1a45c") : "#6e5637";
        const size = 0.7 + rand() * 2.5;
        ctx.fillRect(rand() * 512, rand() * 512, size, size);
    }
    ctx.globalAlpha = 1;
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(55, 55);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
}

export function createMap(scene) {
    const groundTexture = makeGroundTexture();
    const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(3000, 3000),
        new THREE.MeshStandardMaterial({ map: groundTexture, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    scene.add(ground);

    // Keep the same village footprint, with a warmer dusty-green rural tint.
    const village = new THREE.Mesh(
        new THREE.PlaneGeometry(300, 300),
        new THREE.MeshStandardMaterial({ map: groundTexture, color: 0xc2b987, roughness: 1 })
    );
    village.rotation.x = -Math.PI / 2;
    village.position.set(0, 0.005, 0);
    village.receiveShadow = true;
    scene.add(village);

    const city = new THREE.Mesh(
        new THREE.PlaneGeometry(450, 450),
        new THREE.MeshStandardMaterial({ color: 0x77766d, roughness: 1 })
    );
    city.rotation.x = -Math.PI / 2;
    city.position.set(700, 0.015, 0);
    city.receiveShadow = true;
    scene.add(city);

    const mountainBase = new THREE.Mesh(
        new THREE.PlaneGeometry(700, 700),
        new THREE.MeshStandardMaterial({ color: 0x899575, roughness: 1 })
    );
    mountainBase.rotation.x = -Math.PI / 2;
    mountainBase.position.set(-700, 0.02, -500);
    mountainBase.receiveShadow = true;
    scene.add(mountainBase);
}
