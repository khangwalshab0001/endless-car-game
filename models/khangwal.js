import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";

// First playable Khangwal model: black T-shirt, blue jeans and black shoes.
export function createKhangwal() {
  const person = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xb87950, roughness: 0.9 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.8 });
  const jeans = new THREE.MeshStandardMaterial({ color: 0x244d91, roughness: 0.9 });
  const shoes = new THREE.MeshStandardMaterial({ color: 0x080808, roughness: 0.9 });
  const hair = new THREE.MeshStandardMaterial({ color: 0x17120f, roughness: 1 });
  const sphere = (w,h,d,mat,x,y,z) => { const m=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),mat); m.scale.set(w,h,d); m.position.set(x,y,z); person.add(m); return m; };
  const limb = (w,h,d,mat,x,y,z) => { const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat); m.position.set(x,y,z); person.add(m); return m; };
  limb(0.72,0.85,0.38,shirt,0,1.55,0);
  sphere(0.23,0.28,0.22,skin,0,2.15,0);
  sphere(0.235,0.105,0.23,hair,0,2.34,-0.015);
  const leftLeg=limb(0.25,0.72,0.28,jeans,-0.19,0.78,0);
  const rightLeg=limb(0.25,0.72,0.28,jeans,0.19,0.78,0);
  limb(0.29,0.16,0.42,shoes,-0.19,0.13,0.07);
  limb(0.29,0.16,0.42,shoes,0.19,0.13,0.07);
  const leftArm=limb(0.22,0.72,0.23,shirt,-0.48,1.55,0);
  const rightArm=limb(0.22,0.72,0.23,shirt,0.48,1.55,0);
  sphere(0.12,0.14,0.12,skin,-0.48,1.16,0);
  sphere(0.12,0.14,0.12,skin,0.48,1.16,0);
  person.userData.walkParts={leftLeg,rightLeg,leftArm,rightArm};
  person.visible=false;
  person.position.set(2.5,0,0);
  return person;
}
