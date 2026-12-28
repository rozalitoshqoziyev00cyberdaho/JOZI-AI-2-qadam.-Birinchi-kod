
import * as THREE from
  'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

import { createAvatar } from './avatar.js';
import { createRoom } from './room.js';
import { setupChat } from './chat.js';
import { setupVoice } from './voice.js';

const canvas = document.getElementById('world');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#10132e');

const camera = new THREE.PerspectiveCamera(
  60,
  canvas.clientWidth / canvas.clientHeight,
  0.1,
  100
);

camera.position.set(0, 1, 7);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true
});

renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

scene.add(new THREE.AmbientLight(0xffffff, 1.5));

createRoom(scene);
const jozi = createAvatar(scene);

function animate() {
  requestAnimationFrame(animate);
  jozi.rotation.y = Math.sin(Date.now() * 0.0005) * 0.15;
  renderer.render(scene, camera);
}

animate();

setupChat();

const mic = document.createElement('button');
mic.textContent = '🎤 Gapirish';
document.querySelector('.chat').appendChild(mic);

const voice = setupVoice((text) => {
  const input = document.getElementById('message');
  input.value = text;
  document.querySelector('.chat button').click();
});

mic.addEventListener('click', () => {
  if (voice) voice.start();
});

window.addEventListener('resize', () => {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
});
