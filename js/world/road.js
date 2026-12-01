import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

function makeAsphaltTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#343638";
    ctx.fillRect(0, 0, 512, 512);
    // Fine, low-contrast aggregate gives the road a worn asphalt finish.
    let seed = 24681;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < 18000; i++) {
        const v = rand() > 0.5 ? 255 : 0;
        const alpha = 0.025 + rand() * 0.10;
        ctx.fillStyle = `rgba(${v},${v},${v},${alpha})`;
        const s = 0.5 + rand() * 1.8;
        ctx.fillRect(rand() * 512, rand() * 512, s, s);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 22);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
}

function makeDirtTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#8a704d";
    ctx.fillRect(0, 0, 256, 256);
    let seed = 9217;
    const rand = () => { seed = (seed * 1103515245 + 12345) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < 4200; i++) {
        const shade = rand() > 0.5 ? "#b39a6a" : "#59452f";
        ctx.globalAlpha = 0.08 + rand() * 0.18;
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.ellipse(rand() * 256, rand() * 256, 0.8 + rand() * 2.8, 0.6 + rand() * 1.8, rand() * 3, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 24);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

export function createRoad(scene) {
    const asphalt = new THREE.MeshStandardMaterial({ map: makeAsphaltTexture(), color: 0xffffff, roughness: 0.96 });
    const dirt = new THREE.MeshStandardMaterial({ map: makeDirtTexture(), color: 0xffffff, roughness: 1 });
    const edgePaint = new THREE.MeshStandardMaterial({ color: 0xd9d8ce, roughness: 0.9 });
    const lanePaint = new THREE.MeshStandardMaterial({ color: 0xf4f1df, roughness: 0.85 });

    const addRoad = (width, length, x, z) => {
        const road = new THREE.Mesh(new THREE.BoxGeometry(width, 0.22, length), asphalt);
        road.position.set(x, 0.1, z);
        road.receiveShadow = true;
        scene.add(road);
        return road;
    };
    const addShoulders = (width, length, x, z, horizontal = false) => {
        const shoulder = new THREE.Mesh(new THREE.BoxGeometry(width, 0.075, length), dirt);
        shoulder.position.set(x, 0.025, z);
        shoulder.receiveShadow = true;
        scene.add(shoulder);
    };

    // Main village road and the existing chowk/side-road layout are preserved.
    addRoad(22, 220, 0, -20);
    addRoad(26, 26, 0, 20);
    addRoad(22, 80, 0, 73);
    addRoad(90, 22, 56, 20);
    addRoad(90, 22, -56, 20);

    // Natural dirt shoulders along the long village road.
    addShoulders(3.2, 300, -12.6, 0);
    addShoulders(3.2, 300, 12.6, 0);
    // Thin pale road-edge lines, inset slightly from the shoulder.
    for (const x of [-10.55, 10.55]) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 218), edgePaint);
        line.position.set(x, 0.225, -20);
        scene.add(line);
    }
    // Broken center line.
    for (let z = -140; z < 150; z += 10) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 4.6), lanePaint);
        line.position.set(0, 0.235, z);
        scene.add(line);
    }
    // Short edge guides on the two cross streets.
    for (const z of [9.5, 30.5]) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(88, 0.025, 0.14), edgePaint);
        line.position.set(56, 0.225, z);
        scene.add(line);
        const westLine = line.clone();
        westLine.position.x = -56;
        scene.add(westLine);
    }
    return scene;
}
