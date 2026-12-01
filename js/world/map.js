import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

function makeGroundTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#8b9a55";
    ctx.fillRect(0, 0, 256, 256);
    // Fine natural variation: small grass/soil flecks, repeated seamlessly.
    let seed = 7341;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < 5200; i++) {
        const x = rand() * 256, y = rand() * 256;
        const green = rand() > 0.28;
        ctx.fillStyle = green
            ? `rgba(${35 + Math.floor(rand()*35)},${75 + Math.floor(rand()*65)},${22 + Math.floor(rand()*25)},${0.12 + rand()*0.25})`
            : `rgba(125,95,53,${0.08 + rand()*0.18})`;
        ctx.fillRect(x, y, 1 + rand()*2.5, 1 + rand()*2.5);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(42, 42);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

export function createMap(scene) {
    const groundTexture = makeGroundTexture();
    const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(3000, 3000),
        new THREE.MeshStandardMaterial({ map: groundTexture, color: 0xffffff, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.035;
    ground.receiveShadow = true;
    scene.add(ground);

    // Slightly different natural village ground, retaining the existing layout.
    const village = new THREE.Mesh(
        new THREE.PlaneGeometry(300, 300),
        new THREE.MeshStandardMaterial({ map: groundTexture, color: 0xc0b77b, roughness: 1 })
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
        new THREE.MeshStandardMaterial({ color: 0x8b9871, roughness: 1 })
    );
    mountainBase.rotation.x = -Math.PI / 2;
    mountainBase.position.set(-700, 0.02, -500);
    mountainBase.receiveShadow = true;
    scene.add(mountainBase);
}
