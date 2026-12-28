
import * as THREE from
  'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createAvatar(scene) {
  const avatar = new THREE.Group();

  const skin = new THREE.MeshStandardMaterial({
    color: 0xffd2c4,
    roughness: 0.75
  });

  const pinkHair = new THREE.MeshStandardMaterial({
    color: 0xff72c6,
    roughness: 0.65
  });

  function sphere(x, y, z, sx, sy, sz, material) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 32),
      material
    );
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    avatar.add(mesh);
    return mesh;
  }

  // Head
  sphere(0, 1.5, 0, 0.55, 0.7, 0.48, skin);

  // Pink hair
  sphere(0, 1.9, -0.08, 0.59, 0.55, 0.52, pinkHair);
  sphere(-0.48, 1.35, -0.05, 0.16, 0.8, 0.18, pinkHair);
  sphere(0.48, 1.35, -0.05, 0.16, 0.8, 0.18, pinkHair);

  // Eyes
  const eyes = new THREE.MeshStandardMaterial({
    color: 0x30234e
  });
  sphere(-0.2, 1.58, 0.43, 0.09, 0.13, 0.06, eyes);
  sphere(0.2, 1.58, 0.43, 0.09, 0.13, 0.06, eyes);

  // Body and clothes
  const dress = new THREE.MeshStandardMaterial({
    color: 0x9a83ff
  });
  sphere(0, 0.35, 0, 0.48, 0.75, 0.3, dress);

  scene.add(avatar);

  return avatar;
}
