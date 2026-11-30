import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

// Detailed procedural black Scorpio-style SUV. Keeps the existing createPlayer() API.
export function createPlayer() {
  const car = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({ color: 0x090b0e, metalness: 0.78, roughness: 0.24 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x101216, metalness: 0.35, roughness: 0.62 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x182b3b, metalness: 0.25, roughness: 0.12, transparent: true, opacity: 0.78, clearcoat: 1 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0x9da5ad, metalness: 0.95, roughness: 0.2 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x090909, roughness: 0.94 });
  const silver = new THREE.MeshStandardMaterial({ color: 0x777f88, metalness: 0.95, roughness: 0.22 });
  const headlamp = new THREE.MeshStandardMaterial({ color: 0xeaf5ff, emissive: 0xb9dfff, emissiveIntensity: 0.65, metalness: 0.15, roughness: 0.18 });
  const red = new THREE.MeshStandardMaterial({ color: 0x9e1018, emissive: 0x300000, roughness: 0.3 });

  function box(parent, w, h, d, material, x, y, z, rx=0, ry=0, rz=0) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  }
  function cylinder(parent, radius, depth, material, x, y, z, segments=32) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, segments), material);
    mesh.rotation.z = Math.PI / 2; mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  }

  // Tall, squared SUV body and raised bonnet
  box(car, 2.52, 0.82, 4.85, paint, 0, 0.82, 0);
  box(car, 2.28, 0.30, 1.32, paint, 0, 1.12, 1.78);
  box(car, 2.28, 0.30, 0.62, paint, 0, 1.12, -2.02);
  // Roof and pillars
  box(car, 1.96, 0.18, 2.65, paint, 0, 2.08, -0.18);
  for (const x of [-0.91, 0.91]) {
    box(car, 0.13, 0.92, 0.14, paint, x, 1.62, 1.02, -0.16);
    box(car, 0.13, 0.92, 0.14, paint, x, 1.62, -1.43, 0.16);
    box(car, 0.12, 0.88, 0.13, paint, x, 1.62, -0.20);
  }
  // Front and rear glass, side windows
  box(car, 1.78, 0.66, 0.075, glass, 0, 1.66, 1.08, -0.23);
  box(car, 1.78, 0.62, 0.075, glass, 0, 1.66, -1.48, 0.20);
  for (const x of [-0.985, 0.985]) {
    box(car, 0.045, 0.60, 0.88, glass, x, 1.68, 0.43);
    box(car, 0.045, 0.60, 0.86, glass, x, 1.68, -0.68);
  }
  // Front grille: dark inset with six bright vertical slats
  box(car, 1.18, 0.42, 0.07, dark, 0, 0.91, 2.455);
  for (let i=0;i<6;i++) box(car, 0.055, 0.34, 0.035, chrome, -0.43+i*0.172, 0.91, 2.50);
  // Headlight housings and lenses
  for (const x of [-0.91, 0.91]) {
    box(car, 0.48, 0.30, 0.10, dark, x, 1.16, 2.45);
    box(car, 0.38, 0.19, 0.045, headlamp, x, 1.17, 2.515);
    box(car, 0.18, 0.10, 0.045, chrome, x + (x<0?0.11:-0.11), 1.17, 2.52);
    // Rear lamps
    box(car, 0.24, 0.64, 0.10, dark, x*1.02, 1.02, -2.45);
    box(car, 0.16, 0.23, 0.045, red, x*1.02, 1.18, -2.51);
    box(car, 0.16, 0.14, 0.045, headlamp, x*1.02, 0.94, -2.51);
  }
  // Bumpers, lower skid plate, side steps
  box(car, 2.58, 0.30, 0.28, dark, 0, 0.43, 2.49);
  box(car, 2.58, 0.28, 0.28, dark, 0, 0.43, -2.49);
  box(car, 1.10, 0.12, 0.06, silver, 0, 0.34, 2.64);
  for (const x of [-1.30, 1.30]) box(car, 0.16, 0.18, 2.65, dark, x, 0.47, -0.05);
  // Wheel arches, tyres and alloy rims
  for (const x of [-1.27, 1.27]) for (const z of [-1.58, 1.58]) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.095, 10, 32, Math.PI), dark);
    arch.rotation.y = Math.PI / 2; arch.position.set(x, 0.57, z); arch.castShadow = true; car.add(arch);
    const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.48,0.48,0.34,40), rubber);
    tyre.rotation.z = Math.PI/2; tyre.position.set(x,0.49,z); tyre.castShadow=true; car.add(tyre);
    cylinder(car,0.29,0.355,silver,x,0.49,z,32);
    cylinder(car,0.105,0.37,dark,x,0.49,z,24);
    for(let s=0;s<8;s++) {
      const a=s*Math.PI/4;
      box(car,0.055,0.055,0.035,chrome,x+Math.cos(a)*0.19,0.49+Math.sin(a)*0.19,z+0.19);
    }
  }
  // Mirrors, door seams, handles and trim
  for (const x of [-1.31,1.31]) {
    box(car,0.22,0.18,0.25, dark, x,1.54,0.93);
    box(car,0.09,0.06,0.16, chrome, x*1.055,1.57,0.93);
    for (const z of [0.35,-0.83]) {
      box(car,0.035,0.72,0.018,dark,x*1.005,1.12,z);
      box(car,0.035,0.055,0.22,chrome,x*1.025,1.43,z-0.02);
    }
    box(car,0.035,0.10,2.10,dark,x*1.005,0.73,-0.10);
  }
  // Roof rails and subtle roof details
  for (const x of [-0.72,0.72]) {
    box(car,0.07,0.08,2.18,chrome,x,2.22,-0.18);
    for (const z of [-1.08,0.78]) box(car,0.10,0.08,0.12,chrome,x,2.20,z);
  }
  // Rear mounted spare wheel
  const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.43,0.43,0.22,36),rubber);
  spare.position.set(0,1.08,-2.62); spare.rotation.x=Math.PI/2; spare.castShadow=true; car.add(spare);
  const spareRim = new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.25,0.24,32),silver);
  spareRim.rotation.x=Math.PI/2; spareRim.position.set(0,1.08,-2.76); spareRim.castShadow=true; car.add(spareRim);
  // Small side indicators
  for (const x of [-1.29,1.29]) box(car,0.08,0.07,0.15,headlamp,x,1.13,1.16);

  car.position.set(0,0,0);
  return car;
}
