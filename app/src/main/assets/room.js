import * as THREE from
  'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createRoom(scene) {
  const room = new THREE.Group();

  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x25254d,
    roughness: 0.8
  });

  const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0x29264f
  });

  function block(x, y, z, sx, sy, sz, material) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(sx, sy, sz),
      material
    );
    mesh.position.set(x, y, z);
    room.add(mesh);
  }

  // Pol
  block(0, -1, 0, 12, 0.2, 12, floorMaterial);

  // Devorlar
  block(0, 2, -5, 12, 6, 0.2, wallMaterial);
  block(-6, 2, 0, 0.2, 6, 10, wallMaterial);
  block(6, 2, 0, 0.2, 6, 10, wallMaterial);

  // Neon chiroq
  const neon = new THREE.PointLight(0x9d75ff, 25, 12);
  neon.position.set(0, 3, 0);
  room.add(neon);

  // Deraza
  const windowMaterial = new THREE.MeshBasicMaterial({
    color: 0x69cfff
  });
  block(0, 2.5, -4.85, 3, 2, 0.05, windowMaterial);

  // Gilam
  const carpet = new THREE.Mesh(
    new THREE.BoxGeometry(4, 0.06, 3),
    new THREE.MeshStandardMaterial({ color: 0x8c5cae })
  );
  carpet.position.set(0, -0.85, 1);
  room.add(carpet);

  scene.add(room);
  return room;
}