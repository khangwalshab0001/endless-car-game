import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

// Detailed procedural black SUV model. Front of the vehicle faces +Z.
export function createPlayer() {
  const car = new THREE.Group();
  car.name = "Scorpio S11";

  const paint = new THREE.MeshStandardMaterial({ color: 0x090b0e, metalness: 0.78, roughness: 0.24 });
  const paint2 = new THREE.MeshStandardMaterial({ color: 0x171a1e, metalness: 0.72, roughness: 0.3 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x182a39, metalness: 0.18, roughness: 0.12, transparent: true, opacity: 0.30, clearcoat: 1, clearcoatRoughness: 0.08 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x08090a, roughness: 0.94 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xaeb8c2, metalness: 0.95, roughness: 0.18 });
  const darkChrome = new THREE.MeshStandardMaterial({ color: 0x343b43, metalness: 0.9, roughness: 0.25 });
  const lamp = new THREE.MeshStandardMaterial({ color: 0xf4fbff, emissive: 0xdcefff, emissiveIntensity: 0.75, roughness: 0.16 });
  const redLamp = new THREE.MeshStandardMaterial({ color: 0x8c1015, emissive: 0x570509, emissiveIntensity: 0.45, roughness: 0.25 });
  const amber = new THREE.MeshStandardMaterial({ color: 0xff9a22, emissive: 0x9a3b00, emissiveIntensity: 0.35 });

  function mesh(geometry, material, pos, parent = car) {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(...pos);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function box(w, h, d, material, pos, parent = car, bevel = false) {
    // Small layered body panels create a more sculpted SUV silhouette.
    return mesh(new THREE.BoxGeometry(w, h, d), material, pos, parent);
  }

  // Chassis and high-riding lower body
  box(2.42, 0.52, 4.62, paint, [0, 0.91, -0.02]);
  box(2.5, 0.23, 4.32, paint2, [0, 0.66, -0.03]);
  box(2.18, 0.28, 1.35, paint, [0, 1.13, 1.55]); // bonnet
  box(2.22, 0.12, 1.24, paint2, [0, 1.28, 1.53]);
  box(2.28, 0.18, 1.0, paint, [0, 1.04, -1.82]); // rear deck

  // Tall cabin, roof and subtle roof rails
  box(1.98, 0.86, 2.55, paint, [0, 1.69, -0.25]);
  box(2.02, 0.12, 2.62, paint2, [0, 2.15, -0.25]);
  box(0.07, 0.08, 2.15, darkChrome, [-0.82, 2.25, -0.25]);
  box(0.07, 0.08, 2.15, darkChrome, [0.82, 2.25, -0.25]);

  // Windscreen and rear glass, slightly sloped
  const windshield = box(1.78, 0.72, 0.07, glass, [0, 1.73, 1.02]);
  windshield.rotation.x = -0.22;
  const rearGlass = box(1.72, 0.66, 0.07, glass, [0, 1.72, -1.53]);
  rearGlass.rotation.x = 0.18;
  // Side windows and pillars
  for (const side of [-1, 1]) {
    const x = side * 1.005;
    const frontWindow = box(0.045, 0.57, 1.03, glass, [x, 1.76, 0.42]);
    const rearWindow = box(0.045, 0.57, 1.03, glass, [x, 1.76, -0.76]);
    box(0.075, 0.78, 0.09, paint2, [side * 1.02, 1.72, 1.02]);
    box(0.075, 0.78, 0.09, paint2, [side * 1.02, 1.72, -1.52]);
    box(0.065, 0.75, 0.08, paint2, [side * 1.02, 1.72, -0.18]);
    // Door seams, handles, mirrors and side step
    box(0.018, 0.66, 0.018, darkChrome, [side * 1.22, 1.02, -0.12]);
    box(0.045, 0.055, 0.22, chrome, [side * 1.235, 1.27, 0.34]);
    box(0.16, 0.12, 0.22, paint, [side * 1.12, 1.55, 0.94]);
    box(0.19, 0.045, 0.27, darkChrome, [side * 1.12, 1.48, 0.94]);
    box(0.13, 0.12, 3.25, darkChrome, [side * 1.18, 0.57, -0.08]);
    // Wheel arch lips
    for (const z of [1.48, -1.48]) {
      const arch = mesh(new THREE.TorusGeometry(0.56, 0.065, 8, 28, Math.PI), paint2, [side * 1.17, 0.73, z]);
      arch.rotation.z = side === 1 ? Math.PI : 0;
      arch.rotation.y = Math.PI / 2;
    }
  }

  // Front grille with vertical chrome slats
  box(1.05, 0.43, 0.075, rubber, [0, 0.91, 2.365]);
  for (let i = -3; i <= 3; i++) box(0.035, 0.36, 0.045, chrome, [i * 0.135, 0.91, 2.415]);
  // Front headlamp housings, projector lamps and indicators
  for (const side of [-1, 1]) {
    box(0.52, 0.27, 0.12, darkChrome, [side * 0.88, 1.12, 2.34]);
    box(0.36, 0.16, 0.045, lamp, [side * 0.88, 1.14, 2.415]);
    box(0.10, 0.13, 0.05, amber, [side * 1.08, 1.12, 2.42]);
    box(0.48, 0.10, 0.10, paint2, [side * 0.86, 0.78, 2.34]);
    // Rear vertical lamps
    box(0.19, 0.78, 0.13, darkChrome, [side * 1.13, 1.28, -2.34]);
    box(0.13, 0.28, 0.045, redLamp, [side * 1.13, 1.45, -2.42]);
    box(0.13, 0.18, 0.045, lamp, [side * 1.13, 1.18, -2.42]);
    box(0.13, 0.18, 0.045, redLamp, [side * 1.13, 0.96, -2.42]);
  }
  // Bumpers and lower skid plates
  box(2.58, 0.27, 0.24, paint2, [0, 0.53, 2.43]);
  box(2.58, 0.25, 0.24, paint2, [0, 0.53, -2.42]);
  box(1.1, 0.08, 0.18, chrome, [0, 0.45, 2.55]);
  box(1.1, 0.08, 0.18, darkChrome, [0, 0.45, -2.54]);
  // Rear mounted spare-wheel carrier
  const spare = new THREE.Group();
  const spareTyre = mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.24, 32), rubber, [0, 0, 0], spare);
  spareTyre.rotation.x = Math.PI / 2;
  const spareRim = mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.26, 24), chrome, [0, 0, 0], spare);
  spareRim.rotation.x = Math.PI / 2;
  spare.position.set(0, 1.35, -2.53);
  car.add(spare);

  // Four detailed wheels with alloy spokes and hubs
  // Axle pivots are placed at the wheelbase positions. Front wheels are
  // children of a pivot at the front axle, so steering never swings them
  // around the vehicle's centre and makes them look detached.
  const frontWheels = new THREE.Group();
  const rearWheels = new THREE.Group();
  const rollingWheels = [];
  frontWheels.position.set(0, 0, 1.55);
  rearWheels.position.set(0, 0, -1.55);
  for (const x of [-1.22, 1.22]) for (const z of [-1.55, 1.55]) {
    const w = new THREE.Group();
    const tyre = mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.34, 36), rubber, [0, 0, 0], w);
    tyre.rotation.z = Math.PI / 2;
    const rim = mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.355, 32), darkChrome, [0, 0, 0], w);
    rim.rotation.z = Math.PI / 2;
    const outer = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.37, 32), chrome, [0, 0, 0], w);
    outer.rotation.z = Math.PI / 2;
    const hub = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.39, 20), chrome, [0, 0, 0], w);
    hub.rotation.z = Math.PI / 2;
    for (let s = 0; s < 8; s++) {
      const spoke = box(0.045, 0.30, 0.045, chrome, [0, 0, 0], w);
      spoke.position.y = Math.cos(s * Math.PI / 4) * 0.14;
      spoke.position.z = Math.sin(s * Math.PI / 4) * 0.14;
      spoke.rotation.x = -s * Math.PI / 4;
    }
    w.position.set(x, 0.49, 0);
    rollingWheels.push(w);
    if (z > 0) frontWheels.add(w);
    else rearWheels.add(w);
  }
  car.add(frontWheels);
  car.add(rearWheels);
  car.userData.frontWheels = frontWheels;
  car.userData.rearWheels = rearWheels;
  car.userData.rollingWheels = rollingWheels;

  // Number plate, badges and small exterior details
  box(0.62, 0.13, 0.025, chrome, [0, 0.72, 2.56]);
  box(0.62, 0.13, 0.025, chrome, [0, 0.72, -2.55]);
  box(0.42, 0.035, 0.03, darkChrome, [0, 1.36, 2.31]);
  // Front fog lamps
  for (const side of [-1, 1]) {
    const fog = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 20), lamp, [side * 0.98, 0.57, 2.56]);
    fog.rotation.x = Math.PI / 2;
  }


  // Realistic right-hand-drive cabin details (India): seats, dashboard and steering.
  const cabinDark = new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.82 });
  const cabinSoft = new THREE.MeshStandardMaterial({ color: 0x292d32, roughness: 0.94 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x202326, roughness: 0.96 });
  const screenMat = new THREE.MeshStandardMaterial({ color: 0x101c25, emissive: 0x07131d, emissiveIntensity: 0.35, roughness: 0.25 });
  const instrumentMat = new THREE.MeshStandardMaterial({ color: 0x080b0e, emissive: 0x111c25, emissiveIntensity: 0.22 });

  // Dashboard spans the front of the cabin.
  box(1.82, 0.20, 0.38, cabinDark, [0, 1.16, 0.91]);
  box(1.78, 0.07, 0.28, cabinSoft, [0, 1.28, 0.91]);
  box(0.48, 0.20, 0.045, screenMat, [0, 1.34, 1.02]);
  box(0.30, 0.12, 0.035, instrumentMat, [-0.58, 1.34, 1.02]);
  box(0.30, 0.12, 0.035, instrumentMat, [0.58, 1.34, 1.02]);

  // Right-hand steering wheel: rim, hub and spokes are one assembly,
  // so every part rotates together when the player steers.
  const steeringColumn = mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.30, 16), darkChrome, [0.55, 1.24, 0.91]);
  steeringColumn.rotation.x = Math.PI / 2;
  const steeringAssembly = new THREE.Group();
  steeringAssembly.position.set(0.55, 1.30, 0.78);
  mesh(new THREE.TorusGeometry(0.17, 0.025, 10, 36), rubber, [0, 0, 0], steeringAssembly);
  mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.035, 20), chrome, [0, 0, 0], steeringAssembly).rotation.x = Math.PI / 2;
  box(0.035, 0.145, 0.035, darkChrome, [0, -0.075, 0], steeringAssembly);
  box(0.145, 0.035, 0.035, darkChrome, [0, -0.02, 0], steeringAssembly);
  car.add(steeringAssembly);
  car.userData.steeringWheel = steeringAssembly;

  // Front seats with headrests and rear bench.
  for (const x of [-0.55, 0.55]) {
    box(0.72, 0.22, 0.78, seatMat, [x, 0.94, -0.38]);
    const back = box(0.72, 0.88, 0.22, seatMat, [x, 1.39, -0.72]);
    back.rotation.x = -0.10;
    box(0.38, 0.30, 0.20, cabinSoft, [x, 1.98, -0.75]);
    box(0.10, 0.06, 0.08, cabinDark, [x, 1.62, -0.55]);
  }
  box(1.55, 0.22, 0.62, seatMat, [0, 0.91, -1.34]);
  box(1.55, 0.72, 0.20, seatMat, [0, 1.35, -1.58]);

  // Center console, gear selector and handbrake.
  box(0.42, 0.18, 0.82, cabinDark, [0, 1.02, 0.02]);
  box(0.13, 0.28, 0.13, darkChrome, [0.05, 1.20, 0.10]);
  const gearKnob = mesh(new THREE.SphereGeometry(0.09, 16, 12), cabinSoft, [0.05, 1.36, 0.10]);
  box(0.07, 0.22, 0.07, darkChrome, [-0.19, 1.15, 0.12]);

  // Interior door cards and rear-view mirror.
  for (const side of [-1, 1]) {
    box(0.08, 0.48, 1.82, cabinDark, [side * 0.91, 1.08, -0.35]);
    box(0.10, 0.06, 0.32, chrome, [side * 0.96, 1.18, 0.12]);
  }
  box(0.34, 0.09, 0.06, darkChrome, [0, 2.02, 0.78]);
  box(0.30, 0.06, 0.035, glass, [0, 2.02, 0.82]);

  // Invisible camera anchor at the Indian driver's eye position.
  const cockpitAnchor = new THREE.Object3D();
  cockpitAnchor.position.set(0.55, 1.78, 0.12);
  car.add(cockpitAnchor);
  car.userData.cockpitCamera = cockpitAnchor;

  car.position.set(0, 0, 0);
  car.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return car;
}
