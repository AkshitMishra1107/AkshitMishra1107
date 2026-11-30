const tau = 2 * Math.PI;
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

export function createMotion() {
  return { x: 0.42, y: 0.49, facing: 1, tilt: 0, time: 0, call: null };
}

export function callDolphin(motion, x, y, animated = true) {
  const target = { x: clamp(x, 0.21, 0.79), y: clamp(y, 0.23, 0.77) };
  motion.call = { ...target, time: motion.time };
  if (!animated) {
    if (Math.abs(target.x - motion.x) > 0.01) motion.facing = target.x > motion.x ? 1 : -1;
    motion.x = target.x;
    motion.y = target.y;
    motion.tilt = 0;
  }
}

export function advanceMotion(motion, seconds) {
  motion.time += seconds;
  const elapsed = motion.call ? motion.time - motion.call.time : Infinity;
  const cruisingX = 0.5 + 0.19 * Math.sin(0.71 * motion.time - 0.42);
  const cruisingY = 0.52 + 0.09 * Math.sin(1.13 * motion.time - 0.30);
  const targetX = elapsed < 2.1 ? motion.call.x : cruisingX;
  const targetY = elapsed < 2.1 ? motion.call.y : cruisingY;
  const dx = targetX - motion.x;
  const dy = targetY - motion.y;
  const steering = Math.min(1, seconds * 2.9);
  motion.x += dx * steering;
  motion.y += dy * steering;
  const heading = Math.abs(dx) > 0.008 ? Math.sign(dx) : Math.sign(motion.facing) || 1;
  motion.facing += (heading - motion.facing) * Math.min(1, seconds * 9);
  const tilt = clamp(dy * heading * 2.4, -0.26, 0.26);
  motion.tilt += (tilt - motion.tilt) * Math.min(1, seconds * 4);
}

export function paintWater(ctx, width, height) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#342870');
  gradient.addColorStop(0.57, '#242258');
  gradient.addColorStop(1, '#142744');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(140, 174, 245, 0.20)';
  ctx.lineWidth = 1;
  for (let index = 0; index < 5; index += 1) {
    ctx.beginPath();
    ctx.ellipse(width * 0.54, height * 0.52, width * (0.33 + index * 0.075),
      height * (0.23 + index * 0.072), -0.27, 0, tau);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(178, 206, 247, 0.52)';
  for (let index = 0; index < 14; index += 1) {
    const x = width * (0.08 + (index * 47 % 83) / 100);
    const y = height * (0.10 + (index * 29 % 77) / 100);
    ctx.beginPath();
    ctx.arc(x, y, index % 3 === 0 ? 1.65 : 0.95, 0, tau);
    ctx.fill();
  }
}

function dolphinBody(ctx, tailBeat) {
  ctx.beginPath();
  ctx.moveTo(-71, -11);
  ctx.bezierCurveTo(-47, -28, -27, -34, -10, -33);
  ctx.bezierCurveTo(-5, -54, 5, -70, 25, -75);
  ctx.bezierCurveTo(18, -59, 20, -43, 30, -34);
  ctx.bezierCurveTo(62, -35, 84, -26, 101, -11);
  ctx.bezierCurveTo(112, -8, 127, -8, 135, -4);
  ctx.bezierCurveTo(143, 1, 132, 7, 107, 9);
  ctx.bezierCurveTo(98, 21, 72, 29, 51, 27);
  ctx.bezierCurveTo(25, 40, -5, 31, -43, 21);
  ctx.bezierCurveTo(-68, 15, -82, 10, -104, 5 + tailBeat);
  ctx.bezierCurveTo(-117, 19 + tailBeat, -134, 22 + tailBeat, -149, 19 + tailBeat);
  ctx.bezierCurveTo(-133, 11 + tailBeat, -131, 5 + tailBeat, -131, -1 + tailBeat);
  ctx.bezierCurveTo(-133, -9 + tailBeat, -142, -15 + tailBeat, -150, -22 + tailBeat);
  ctx.bezierCurveTo(-133, -24 + tailBeat, -118, -19 + tailBeat, -102, -5 + tailBeat);
  ctx.bezierCurveTo(-91, -3, -85, -6, -71, -11);
  ctx.closePath();
  const skin = ctx.createLinearGradient(0, -61, 0, 39);
  skin.addColorStop(0, '#9ab6ff');
  skin.addColorStop(0.5, '#6a9ce5');
  skin.addColorStop(0.77, '#87c7f0');
  skin.addColorStop(1, '#c8f5fa');
  ctx.fillStyle = skin;
  ctx.fill();
  ctx.strokeStyle = '#c5ecf9';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function dolphinDetails(ctx) {
  ctx.beginPath();
  ctx.moveTo(-87, 4);
  ctx.bezierCurveTo(-43, 20, 23, 22, 96, 3);
  ctx.bezierCurveTo(105, 1, 119, 1, 131, 1);
  ctx.bezierCurveTo(109, 9, 102, 23, 70, 28);
  ctx.bezierCurveTo(19, 34, -38, 29, -87, 4);
  ctx.fillStyle = '#d5f5fa';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(43, 15);
  ctx.bezierCurveTo(31, 31, 12, 48, -16, 48);
  ctx.bezierCurveTo(-11, 39, 3, 32, 7, 24);
  ctx.bezierCurveTo(13, 15, 21, 13, 43, 15);
  ctx.fillStyle = '#5a86cd';
  ctx.fill();
  ctx.strokeStyle = '#abdaef';
  ctx.stroke();

  ctx.strokeStyle = '#456aa8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(96, 8);
  ctx.quadraticCurveTo(110, 10, 130, 3.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(85, -8.5, 3.7, 0, tau);
  ctx.fillStyle = '#203058';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(86, -9.7, 1.0, 0, tau);
  ctx.fillStyle = '#fbfaff';
  ctx.fill();
}

export function paintSwimmer(ctx, width, height, motion) {
  if (motion.call) {
    const age = motion.time - motion.call.time;
    if (age < 1.35) {
      const scale = Math.min(width, height);
      ctx.strokeStyle = `rgba(176, 249, 231, ${0.64 * (1 - age / 1.35)})`;
      ctx.lineWidth = 1.5;
      for (const offset of [0, 0.055, 0.112]) {
        ctx.beginPath();
        ctx.arc(motion.call.x * width, motion.call.y * height,
          scale * (0.045 + offset + age * 0.17), 0, tau);
        ctx.stroke();
      }
    }
  }

  const scale = Math.min(width / 690, height / 260);
  ctx.save();
  ctx.translate(motion.x * width, motion.y * height);
  ctx.rotate(motion.tilt);
  ctx.scale(scale * motion.facing, scale);
  dolphinBody(ctx, Math.sin(motion.time * 8.2) * 5.5);
  dolphinDetails(ctx);
  ctx.restore();
}
