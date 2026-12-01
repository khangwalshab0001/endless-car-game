import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

export function createShop() {
    const shop = new THREE.Group();

    const plaster = new THREE.MeshStandardMaterial({ color: 0xd9bd91, roughness: 0.92 });
    const trim = new THREE.MeshStandardMaterial({ color: 0xf4e6c9, roughness: 0.85 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x49352b, roughness: 0.8 });
    const metal = new THREE.MeshStandardMaterial({ color: 0x777d80, metalness: 0.72, roughness: 0.38 });
    const red = new THREE.MeshStandardMaterial({ color: 0x9e2b20, roughness: 0.8 });
    const green = new THREE.MeshStandardMaterial({ color: 0x276b43, roughness: 0.75 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x9bc6d4, metalness: 0.12, roughness: 0.25 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x81502e, roughness: 0.82 });

    function addBox(w, h, d, material, x, y, z, parent = shop) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
    }

    // Main village shop structure: same footprint and overall dimensions as before.
    addBox(6, 4, 5, plaster, 0, 2, 0);

    // Raised plinth and decorative roof parapet.
    addBox(6.18, 0.22, 5.18, dark, 0, 0.12, 0);
    addBox(6.35, 0.22, 5.35, trim, 0, 4.12, 0);
    addBox(6.45, 0.18, 5.45, red, 0, 4.31, 0);
    addBox(6.1, 0.12, 5.1, trim, 0, 4.43, 0);

    // Front entrance frame and shutter.
    addBox(3.38, 2.78, 0.18, dark, 0, 1.48, 2.53);
    addBox(3.08, 2.52, 0.12, metal, 0, 1.43, 2.64);
    for (let y = 0.25; y < 2.62; y += 0.22) {
        addBox(3.02, 0.035, 0.035, trim, 0, y, 2.72);
    }
    addBox(0.18, 0.14, 0.08, dark, 1.22, 1.42, 2.76);

    // Side pilasters and front corner details.
    for (const x of [-2.82, 2.82]) {
        addBox(0.28, 3.7, 0.28, trim, x, 2.05, 2.48);
        addBox(0.38, 0.18, 0.38, red, x, 0.28, 2.48);
        addBox(0.38, 0.18, 0.38, red, x, 3.88, 2.48);
    }

    // Large signboard with a canvas-textured shop name.
    const signCanvas = document.createElement("canvas");
    signCanvas.width = 1024;
    signCanvas.height = 256;
    const ctx = signCanvas.getContext("2d");
    ctx.fillStyle = "#174f39";
    ctx.fillRect(0, 0, 1024, 256);
    ctx.strokeStyle = "#f5d78c";
    ctx.lineWidth = 18;
    ctx.strokeRect(12, 12, 1000, 232);
    ctx.fillStyle = "#fff4d6";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 104px sans-serif";
    ctx.fillText("GENERAL STORE", 512, 112);
    ctx.font = "bold 48px sans-serif";
    ctx.fillText("KIRYANA  •  DAILY NEEDS", 512, 194);
    const signTexture = new THREE.CanvasTexture(signCanvas);
    signTexture.colorSpace = THREE.SRGBColorSpace;
    const signMat = new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.65 });
    addBox(4.25, 0.9, 0.16, dark, 0, 3.48, 2.62);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.08, 0.74), signMat);
    sign.position.set(0, 3.48, 2.715);
    shop.add(sign);

    // Traditional striped awning over the entrance.
    addBox(4.35, 0.12, 0.9, red, 0, 2.86, 3.02);
    for (let i = 0; i < 7; i++) {
        const stripe = addBox(0.08, 0.13, 0.92, trim, -2.02 + i * 0.68, 2.86, 3.03);
    }
    addBox(4.38, 0.16, 0.12, dark, 0, 2.77, 3.45);

    // Small display windows on either side of the shutter.
    for (const x of [-2.15, 2.15]) {
        addBox(0.92, 1.25, 0.16, dark, x, 2.15, 2.54);
        addBox(0.72, 1.05, 0.06, glass, x, 2.15, 2.64);
        addBox(0.08, 1.08, 0.06, trim, x, 2.15, 2.69);
        addBox(0.78, 0.07, 0.07, trim, x, 2.15, 2.69);
        addBox(1.05, 0.12, 0.32, trim, x, 1.48, 2.68);
    }

    // Side-wall ventilation window and a small exterior light.
    addBox(0.12, 0.75, 1.25, dark, 3.04, 2.65, -0.45);
    addBox(0.08, 0.58, 1.05, glass, 3.11, 2.65, -0.45);
    addBox(0.18, 0.12, 0.32, trim, 0, 2.98, 2.72);
    const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.16, 0.18),
        new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0x8a4b12, emissiveIntensity: 0.45 })
    );
    lamp.position.set(0, 2.95, 2.82);
    shop.add(lamp);

    // Two small display crates and sacks near the shop front.
    for (const x of [-2.05, 2.05]) {
        addBox(0.62, 0.42, 0.55, wood, x, 0.43, 3.05);
        addBox(0.48, 0.24, 0.42, green, x, 0.76, 3.05);
    }

    // Simple jars / tins on the display ledge.
    const jarMaterials = [
        new THREE.MeshStandardMaterial({ color: 0xd18a3b, roughness: 0.42 }),
        new THREE.MeshStandardMaterial({ color: 0x4f91a0, roughness: 0.4 }),
        new THREE.MeshStandardMaterial({ color: 0xb94b36, roughness: 0.42 })
    ];
    for (let i = 0; i < 3; i++) {
        const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.36, 16), jarMaterials[i]);
        jar.position.set(-0.52 + i * 0.52, 1.03, 3.0);
        jar.castShadow = true;
        shop.add(jar);
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.045, 16), metal);
        lid.position.set(-0.52 + i * 0.52, 1.23, 3.0);
        shop.add(lid);
    }

    // Preserve the original collision footprint and public API.
    const collisionBox = new THREE.Mesh(
        new THREE.BoxGeometry(5.8, 4, 4.8),
        new THREE.MeshBasicMaterial({ visible: false })
    );
    collisionBox.position.set(0, 2, 0);
    shop.add(collisionBox);
    shop.userData.collider = collisionBox;

    return shop;
}
