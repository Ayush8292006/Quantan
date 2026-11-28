import * as THREE from 'three';

/**
 * Generates an ultra-crisp 2048x4096 Canvas Texture for the 3D Kiosk Front Face
 * Matches the physical Quantan Pro Kiosk design exactly.
 */
export function createKioskFrontTexture(baseColor = '#FFFFFF') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 2048;
  const ctx = canvas.getContext('2d');

  // 1. Background panel
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Thick black outer rounded border / frame
  ctx.lineWidth = 32;
  ctx.strokeStyle = '#0A0A0A';
  roundRect(ctx, 16, 16, canvas.width - 32, canvas.height - 32, 60, false, true);

  // 3. Top LCD Screen Unit (Black rounded bezel)
  const screenX = 140;
  const screenY = 160;
  const screenW = canvas.width - 280;
  const screenH = 460;

  ctx.fillStyle = '#0F172A'; // Black outer frame
  roundRect(ctx, screenX, screenY, screenW, screenH, 40, true, false);
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#262626';
  roundRect(ctx, screenX, screenY, screenW, screenH, 40, false, true);

  // LCD Active Blue/Navy Display
  const innerScreenX = screenX + 24;
  const innerScreenY = screenY + 24;
  const innerScreenW = screenW - 48;
  const innerScreenH = screenH - 48;

  const screenGrad = ctx.createLinearGradient(innerScreenX, innerScreenY, innerScreenX, innerScreenY + innerScreenH);
  screenGrad.addColorStop(0, '#0284C7');
  screenGrad.addColorStop(1, '#0B1B3A');
  ctx.fillStyle = screenGrad;
  roundRect(ctx, innerScreenX, innerScreenY, innerScreenW, innerScreenH, 24, true, false);

  // Screen Content: QR Code Graphic on left
  const qrX = innerScreenX + 30;
  const qrY = innerScreenY + 40;
  const qrSize = 180;

  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, qrX, qrY, qrSize, qrSize, 16, true, false);

  // Draw QR Modules Pattern
  ctx.fillStyle = '#000000';
  drawSimpleQR(ctx, qrX + 15, qrY + 15, qrSize - 30);

  // Screen Text on right
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 36px "Space Grotesk", sans-serif';
  ctx.fillText('Quantan OS', qrX + qrSize + 40, innerScreenY + 90);

  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 24px "Inter", sans-serif';
  ctx.fillText('Scan to Print', qrX + qrSize + 40, innerScreenY + 135);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.font = '20px "Inter", sans-serif';
  ctx.fillText('⚡ 40 PPM • 🔒 100% Private', qrX + qrSize + 40, innerScreenY + 180);

  // Status icons bar at screen bottom
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  roundRect(ctx, innerScreenX + 20, innerScreenY + innerScreenH - 60, innerScreenW - 40, 44, 12, true, false);
  ctx.fillStyle = '#4ADE80';
  ctx.font = 'bold 18px "Inter", sans-serif';
  ctx.fillText('● SYSTEM READY • 4G LTE CONNECTED', innerScreenX + 40, innerScreenY + innerScreenH - 32);

  // Lock keyhole next to screen
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.arc(canvas.width - 100, 200, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(canvas.width - 103, 192, 6, 16);

  // 4. Center: Rainbow Gradient "Q" Logo + Cyan Waves
  const centerX = canvas.width / 2;
  const qY = 820;
  const qRadius = 140;

  // The Q Ring
  const qGrad = ctx.createLinearGradient(centerX - qRadius, qY - qRadius, centerX + qRadius, qY + qRadius);
  qGrad.addColorStop(0, '#FF8A00');
  qGrad.addColorStop(0.35, '#FF2E8A');
  qGrad.addColorStop(0.7, '#C026D3');
  qGrad.addColorStop(1, '#7C3AED');

  ctx.lineWidth = 42;
  ctx.strokeStyle = qGrad;
  ctx.beginPath();
  ctx.arc(centerX, qY, qRadius, 0, Math.PI * 2);
  ctx.stroke();

  // Cyan rippling waves beneath the Q
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#0EA5E9';
  ctx.beginPath();
  ctx.moveTo(centerX - 120, qY + 100);
  ctx.quadraticCurveTo(centerX - 40, qY + 60, centerX + 10, qY + 100);
  ctx.quadraticCurveTo(centerX + 60, qY + 140, centerX + 130, qY + 100);
  ctx.stroke();

  ctx.lineWidth = 20;
  ctx.strokeStyle = '#22C3EE';
  ctx.beginPath();
  ctx.moveTo(centerX - 100, qY + 145);
  ctx.quadraticCurveTo(centerX - 20, qY + 110, centerX + 30, qY + 145);
  ctx.quadraticCurveTo(centerX + 80, qY + 180, centerX + 140, qY + 145);
  ctx.stroke();

  // 5. Horizontal Paper Ejection Slot
  const slotX = 180;
  const slotY = 1180;
  const slotW = canvas.width - 360;
  const slotH = 50;

  // Slot outer shadow & beveled cutout
  ctx.fillStyle = '#050505';
  roundRect(ctx, slotX, slotY, slotW, slotH, 12, true, false);

  // Interior slot depth
  ctx.fillStyle = '#000000';
  ctx.fillRect(slotX + 10, slotY + 10, slotW - 20, slotH - 20);

  // Subtle LED guide strip inside slot
  ctx.fillStyle = '#22C3EE';
  ctx.shadowColor = '#22C3EE';
  ctx.shadowBlur = 10;
  ctx.fillRect(slotX + 30, slotY + slotH - 8, slotW - 60, 4);
  ctx.shadowBlur = 0; // reset

  // 6. Lower Branding: "Quantan Pro"
  const brandY = 1440;

  // Small Q logo mark
  const smallQGrad = ctx.createLinearGradient(centerX - 160, brandY - 40, centerX - 80, brandY + 40);
  smallQGrad.addColorStop(0, '#FF8A00');
  smallQGrad.addColorStop(0.5, '#FF2E8A');
  smallQGrad.addColorStop(1, '#7C3AED');
  ctx.lineWidth = 14;
  ctx.strokeStyle = smallQGrad;
  ctx.beginPath();
  ctx.arc(centerX - 130, brandY, 32, 0, Math.PI * 2);
  ctx.stroke();

  // Small wave
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#0EA5E9';
  ctx.beginPath();
  ctx.moveTo(centerX - 155, brandY + 24);
  ctx.quadraticCurveTo(centerX - 130, brandY + 12, centerX - 100, brandY + 24);
  ctx.stroke();

  // Text: "uantan"
  ctx.fillStyle = '#0B1B3A';
  ctx.font = 'bold 88px "Space Grotesk", sans-serif';
  ctx.fillText('uantan', centerX - 90, brandY + 26);

  // Pro badge
  ctx.fillStyle = '#0B1B3A';
  ctx.font = 'bold 30px "Space Grotesk", sans-serif';
  ctx.fillText('Pro', centerX + 185, brandY - 35);

  // Lower security lock keyhole
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.arc(canvas.width - 100, 1850, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(canvas.width - 103, 1842, 6, 16);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Side vents texture generator
export function createSideVentTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#FAFAFA';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Speaker/Ventilator grill holes near top
  ctx.fillStyle = '#262626';
  const startX = 140;
  const startY = 120;
  const spacing = 18;
  const rows = 12;
  const cols = 12;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.beginPath();
      ctx.arc(startX + c * spacing, startY + r * spacing, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Helper: Rounded Rectangle
function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

// Helper: Draw stylized QR Code pattern
function drawSimpleQR(ctx, x, y, size) {
  const cell = size / 7;
  // Corner squares
  drawQRFinder(ctx, x, y, cell * 2.2);
  drawQRFinder(ctx, x + size - cell * 2.2, y, cell * 2.2);
  drawQRFinder(ctx, x, y + size - cell * 2.2, cell * 2.2);

  // Inner random looking binary modules
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      if ((i + j) % 2 === 0 || (i * j) % 3 === 0) {
        ctx.fillRect(x + cell * 2.5 + i * (cell * 0.4), y + cell * 2.5 + j * (cell * 0.4), cell * 0.35, cell * 0.35);
      }
    }
  }
}

function drawQRFinder(ctx, x, y, size) {
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x + size * 0.2, y + size * 0.2, size * 0.6, size * 0.6);
  ctx.fillStyle = '#000000';
  ctx.fillRect(x + size * 0.35, y + size * 0.35, size * 0.3, size * 0.3);
}
