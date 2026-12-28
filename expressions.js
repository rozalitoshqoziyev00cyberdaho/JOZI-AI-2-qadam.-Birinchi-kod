export function setupExpressions(avatar) {
  if (!avatar) return;

  let blinkTimer = 0;
  let blinkDelay = 3;

  const originalRotation = avatar.rotation.y;

  function animateExpressions(delta) {
    blinkTimer += delta;

    if (blinkTimer >= blinkDelay) {
      avatar.scale.y = 0.96;
      blinkDelay = 3 + Math.random() * 3;
      blinkTimer = 0;
    } else {
      avatar.scale.y += (1 - avatar.scale.y) * 0.15;
    }

    avatar.rotation.y =
      originalRotation + Math.sin(Date.now() * 0.001) * 0.04;
  }

  return { animateExpressions };
}