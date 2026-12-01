import { scene, camera, renderer } from "./core/scene.js";
import { createPlayer } from "./models/player.js";
import { createKhangwal } from "./models/khangwal.js";
import { createRoad } from "./js/world/road.js";
import { createMap } from "./js/world/map.js";
import { createHouse } from "./js/village/house.js";
import { createTree } from "./js/village/tree.js";
import { createPole } from "./js/village/pole.js";
import { createShop } from "./js/village/shop.js";
import { createTemple } from "./js/village/temple.js";
import { createField } from "./js/village/field.js";
import { createChabutra } from "./js/village/chabutra.js";
import { createHighway } from "./js/highway/highway.js";
import { createPetrolPump } from "./js/highway/petrolPump.js";
import { createBridge } from "./js/highway/bridge.js";
import { createForest } from "./js/highway/forest.js";
import { createMountains } from "./js/highway/mountains.js";
import { createCity } from "./js/highway/city.js";
import { createForestRoad } from "./js/highway/forestRoad.js";
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";
const player = createPlayer(); // Existing black Scorpio model
const steeringWheel = player.userData.steeringWheel;
const frontWheels = player.userData.frontWheels;
const rollingWheels = player.userData.rollingWheels || [];
let steeringAngle = 0;
let wheelSpin = 0;
const khangwal = createKhangwal();
scene.add(khangwal);
let onFoot = false;
let jumpVelocity = 0;
let walkTime = 0;
const playerCollider = new THREE.Box3();
const colliders = [];
const keys = {
    up: false,
    down: false,
    left: false,
    right: false,
    run: false,
    jump: false
};
const joystick = { x: 0, y: 0 };
const upBtn = document.getElementById("up"); // Accelerator
const downBtn = document.getElementById("down"); // Brake
const steeringControl = document.getElementById("steeringWheelControl");
const steeringWheelGraphic = document.getElementById("steeringWheelGraphic");
let steeringControlValue = 0;
let steeringPointerId = null;
const enterExitBtn = document.getElementById("enterExit");
const joystickBase = document.getElementById("joystick");
const joystickKnob = document.getElementById("joystickKnob");
const runBtn = document.getElementById("run");
const jumpBtn = document.getElementById("jump");

const cameraModeBtn = document.getElementById("cameraMode");
let cameraMode = "orbit"; // orbit = exterior 360°, cockpit = driver's seat
let orbitYaw = 0;
let orbitHeight = 4.2;
const orbitRadius = 9.5;
let cameraDragPointer = null;
let lastCameraPointerX = 0;
let lastCameraPointerY = 0;


function holdButton(button, key) {
  if (!button) return;
  button.addEventListener("pointerdown", e => { e.preventDefault(); keys[key] = true; button.setPointerCapture?.(e.pointerId); });
  const release = e => { e.preventDefault(); keys[key] = false; };
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("lostpointercapture", release);
}
holdButton(upBtn, "up"); holdButton(downBtn, "down");
holdButton(runBtn, "run"); holdButton(jumpBtn, "jump");

// Touch steering wheel: rotate a finger around the wheel, like a real steering wheel.
if (steeringControl && steeringWheelGraphic) {
  let pointerStartAngle = 0;
  let steeringStartValue = 0;
  const pointerAngle = (event) => {
    const rect = steeringControl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return Math.atan2(event.clientY - cy, event.clientX - cx);
  };
  const moveSteering = (event) => {
    let delta = pointerAngle(event) - pointerStartAngle;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    steeringControlValue = THREE.MathUtils.clamp(steeringStartValue + delta / 1.65, -1, 1);
    steeringWheelGraphic.style.transform = `rotate(${steeringControlValue * 150}deg)`;
  };
  const releaseSteering = (event) => {
    if (event && steeringPointerId !== event.pointerId) return;
    steeringPointerId = null;
    steeringControlValue = 0;
    steeringWheelGraphic.style.transform = "rotate(0deg)";
  };
  steeringControl.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    steeringPointerId = event.pointerId;
    pointerStartAngle = pointerAngle(event);
    steeringStartValue = steeringControlValue;
    steeringControl.setPointerCapture(event.pointerId);
  });
  steeringControl.addEventListener("pointermove", (event) => {
    if (event.pointerId === steeringPointerId) moveSteering(event);
  });
  steeringControl.addEventListener("pointerup", releaseSteering);
  steeringControl.addEventListener("pointercancel", releaseSteering);
  steeringControl.addEventListener("lostpointercapture", releaseSteering);
}

if (joystickBase && joystickKnob) {
  let activePointer = null;
  const moveStick = e => {
    const r = joystickBase.getBoundingClientRect();
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    let dx=e.clientX-cx, dy=e.clientY-cy;
    const max=r.width*0.32, len=Math.hypot(dx,dy);
    if(len>max){dx=dx/len*max;dy=dy/len*max;}
    joystick.x=dx/max; joystick.y=dy/max;
    joystickKnob.style.transform=`translate(${dx}px, ${dy}px)`;
  };
  joystickBase.addEventListener("pointerdown", e=>{activePointer=e.pointerId;joystickBase.setPointerCapture(e.pointerId);moveStick(e);});
  joystickBase.addEventListener("pointermove", e=>{if(e.pointerId===activePointer)moveStick(e);});
  const resetStick=()=>{activePointer=null;joystick.x=0;joystick.y=0;joystickKnob.style.transform="translate(0, 0)";};
  joystickBase.addEventListener("pointerup",resetStick); joystickBase.addEventListener("pointercancel",resetStick);
}
if (enterExitBtn) enterExitBtn.addEventListener("click", () => {
  if (!onFoot) {
    onFoot = true; document.body.classList.add("on-foot");
    khangwal.position.set(player.position.x + 2.8, 0, player.position.z);
    khangwal.rotation.y = player.rotation.y;
    khangwal.visible = true;
    enterExitBtn.textContent = "🚙 Enter";
  } else {
    const distance = khangwal.position.distanceTo(player.position);
    if (distance < 7) {
      onFoot = false; document.body.classList.remove("on-foot"); khangwal.visible = false;
      enterExitBtn.textContent = "🚶 Exit";
    } else {
      enterExitBtn.textContent = "Come closer";
      setTimeout(() => { if (enterExitBtn) enterExitBtn.textContent = "🚙 Enter"; }, 900);
    }
  }
});

if (cameraModeBtn) {
    cameraModeBtn.addEventListener("click", () => {
        cameraMode = cameraMode === "orbit" ? "cockpit" : "orbit";
        cameraModeBtn.textContent = cameraMode === "cockpit" ? "🌐 360°" : "🚘 अंदर";
    });
}

// Drag anywhere on the game view to orbit the exterior camera through 360°.
// Controls remain independently touchable.
renderer.domElement.addEventListener("pointerdown", (event) => {
    if (onFoot || cameraMode === "cockpit") return;
    cameraDragPointer = event.pointerId;
    lastCameraPointerX = event.clientX;
    lastCameraPointerY = event.clientY;
    renderer.domElement.setPointerCapture?.(event.pointerId);
});
renderer.domElement.addEventListener("pointermove", (event) => {
    if (event.pointerId !== cameraDragPointer) return;
    const dx = event.clientX - lastCameraPointerX;
    const dy = event.clientY - lastCameraPointerY;
    orbitYaw -= dx * 0.008;
    orbitHeight = THREE.MathUtils.clamp(orbitHeight + dy * 0.018, 1.8, 8.5);
    lastCameraPointerX = event.clientX;
    lastCameraPointerY = event.clientY;
});
const stopCameraDrag = (event) => {
    if (event.pointerId === cameraDragPointer) cameraDragPointer = null;
};
renderer.domElement.addEventListener("pointerup", stopCameraDrag);
renderer.domElement.addEventListener("pointercancel", stopCameraDrag);

let speed = 0;
const MAX_FORWARD_SPEED = 0.28;
const MAX_REVERSE_SPEED = 0.12;
scene.add(player);

// Houses (Village Layout V2)

const housePositions = [

    // West Side
    { x: -85, z: 18 },
    { x: -70, z: 55 },

    // North Side
    { x: -28, z: 110 },
    { x: 30, z: 110 },

    // East Side
    { x: 70, z: 55 },
    { x: 85, z: 18 },

    // South Side
    { x: -45, z: -55 },
    { x: 45, z: -55 },

    // Village Inside
    { x: -30, z: 45 },
    { x: 30, z: 45 },

    // Village Edge
    { x: -65, z: 90 },
    { x: 65, z: 90 }

];

housePositions.forEach(pos => {

    const house = createHouse();

    house.position.set(pos.x, 0, pos.z);

    scene.add(house);
    colliders.push(house);

});

// Village Trees
// Left side trees
for (let i = -60; i <= 60; i += 12) {

    const tree = createTree();
    tree.position.set(-18, 0, i);

    scene.add(tree);
    colliders.push(tree);
}

// Right side trees
for (let i = -60; i <= 60; i += 12) {

    const tree = createTree();
    tree.position.set(18, 0, i);

    scene.add(tree);
    colliders.push(tree);
}

// Trees near house
for (let i = 0; i < 8; i++) {

    const tree = createTree();

    tree.position.set(
        -35 + Math.random() * 20,
        0,
        -35 + Math.random() * 20
    );

    scene.add(tree);
    colliders.push(tree);
}
// Left side poles
for (let i = -60; i <= 60; i += 20) {

    const pole = createPole();
    pole.position.set(-13, 0, i);

    scene.add(pole);
    colliders.push(pole);
}

// Right side poles
for (let i = -60; i <= 60; i += 20) {

    const pole = createPole();
    pole.position.set(13, 0, i);

    scene.add(pole);
    colliders.push(pole);
}
const shop = createShop();
shop.position.set(32, 0, 28);
shop.rotation.y = -Math.PI / 2;

scene.add(shop);
colliders.push(shop);
const temple = createTemple();
temple.position.set(-32, 0, 28);
temple.rotation.y = Math.PI / 2;

scene.add(temple);
colliders.push(temple);
const chabutra = createChabutra();

chabutra.position.set(0, 0, 20);

scene.add(chabutra);
// Big Banyan Tree
const banyan = createTree();

banyan.scale.set(2.5, 2.5, 2.5);
banyan.position.set(0, 0, 20);

scene.add(banyan);
const field1 = createField();
field1.position.set(45, 0, 35);
scene.add(field1);
const field2 = createField();
field2.position.set(-55, 0, -35);
scene.add(field2);
createMap(scene);
createRoad(scene);
const highway = createHighway();
scene.add(highway);
const petrolPump = createPetrolPump();

petrolPump.position.set(-35, 0, -480);

scene.add(petrolPump);
const bridge = createBridge();

bridge.position.set(0, 0, -650);

scene.add(bridge);
const forest = createForest();

forest.position.set(0, 0, -950);

scene.add(forest);
const mountains = createMountains();

mountains.position.set(0, 0, -1250);

scene.add(mountains);
const forestRoad = createForestRoad();

forestRoad.position.set(35, 0, -1100);

scene.add(forestRoad);
const city = createCity();

city.position.set(0, 0, -1600);

scene.add(city);
camera.position.set(0,4,10);
camera.lookAt(player.position);
function checkCollision() {

    for (const object of colliders) {

        if (!object.userData.collider) continue;

        const objectBox = new THREE.Box3().setFromObject(object.userData.collider);

        if (playerCollider.intersectsBox(objectBox)) {
            return true;
        }
    }

    return false;
}
function animate() {
    requestAnimationFrame(animate);

    const controlled = onFoot ? khangwal : player;
    const oldPosition = controlled.position.clone();
    const oldCarRotation = player.rotation.y;

    if (!onFoot) {
        // Gentle acceleration, braking and reverse instead of instant fixed-speed motion.
        if (keys.up) speed = Math.min(MAX_FORWARD_SPEED, speed + 0.0035);
        else if (keys.down) speed = Math.max(-MAX_REVERSE_SPEED, speed - 0.006);
        else speed *= 0.985;
        if (Math.abs(speed) < 0.001) speed = 0;

        const steeringTarget = steeringControlValue * 0.52;
        steeringAngle += (steeringTarget - steeringAngle) * 0.18;
        if (frontWheels) frontWheels.rotation.y = steeringAngle;
        if (steeringWheel) steeringWheel.rotation.z = -steeringAngle * 1.55;

        if (Math.abs(speed) > 0.0005) {
            player.translateZ(speed);
            // Ackermann-like bicycle approximation: turning depends on steering angle and speed.
            player.rotation.y += (speed * Math.tan(steeringAngle)) / 3.1;
            wheelSpin -= speed / 0.48;
            for (const wheel of rollingWheels) wheel.rotation.x = wheelSpin;
        }
        playerCollider.setFromCenterAndSize(player.position.clone().setY(2.5), new THREE.Vector3(2.2, 5, 4.8));
        if (checkCollision()) {
            player.position.copy(oldPosition);
            player.rotation.y = oldCarRotation;
            speed = 0;
        }
    } else {
        const moving = Math.abs(joystick.x) + Math.abs(joystick.y) > 0.08;
        const moveSpeed = keys.run ? 0.16 : 0.085;
        if (moving) {
            khangwal.position.x += joystick.x * moveSpeed;
            khangwal.position.z += joystick.y * moveSpeed;
            khangwal.rotation.y = Math.atan2(joystick.x, joystick.y);
            walkTime += keys.run ? 0.24 : 0.14;
            const parts = khangwal.userData.walkParts;
            parts.leftLeg.rotation.x = Math.sin(walkTime) * 0.55;
            parts.rightLeg.rotation.x = -Math.sin(walkTime) * 0.55;
            parts.leftArm.rotation.x = -Math.sin(walkTime) * 0.35;
            parts.rightArm.rotation.x = Math.sin(walkTime) * 0.35;
        } else {
            const parts = khangwal.userData.walkParts;
            parts.leftLeg.rotation.x *= 0.75; parts.rightLeg.rotation.x *= 0.75;
            parts.leftArm.rotation.x *= 0.75; parts.rightArm.rotation.x *= 0.75;
        }
        if (keys.jump && khangwal.position.y <= 0.001) jumpVelocity = 0.19;
        keys.jump = false;
        jumpVelocity -= 0.009;
        khangwal.position.y = Math.max(0, khangwal.position.y + jumpVelocity);
        if (khangwal.position.y === 0) jumpVelocity = 0;
    }

    const target = onFoot ? khangwal : player;

    if (onFoot) {
        camera.position.x += (target.position.x - camera.position.x) * 0.10;
        camera.position.y += (4.5 - camera.position.y) * 0.08;
        camera.position.z += ((target.position.z + 10) - camera.position.z) * 0.10;
        camera.lookAt(target.position.x, target.position.y + 1.2, target.position.z);
    } else if (cameraMode === "cockpit" && player.userData.cockpitCamera) {
        const eye = player.userData.cockpitCamera.getWorldPosition(new THREE.Vector3());
        const lookPoint = player.localToWorld(new THREE.Vector3(0.55, 1.58, 9));
        camera.position.copy(eye);
        camera.lookAt(lookPoint);
    } else {
        const desired = new THREE.Vector3(
            target.position.x + Math.sin(orbitYaw) * orbitRadius,
            target.position.y + orbitHeight,
            target.position.z + Math.cos(orbitYaw) * orbitRadius
        );
        camera.position.lerp(desired, 0.14);
        camera.lookAt(target.position.x, target.position.y + 1.2, target.position.z);
    }
    renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
