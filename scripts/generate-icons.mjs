import sharp from "sharp";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, "..", "assets");

// dcalc icon: dark background, bold "d" in neon violet with glow
const iconSvg = (size) => `
<svg width="${size}" height="${size}" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background gradient -->
    <linearGradient id="bg" x1="0" y1="0" x2="0.5" y2="1">
      <stop offset="0%" stop-color="#0A0A18"/>
      <stop offset="50%" stop-color="#100D22"/>
      <stop offset="100%" stop-color="#08081A"/>
    </linearGradient>

    <!-- Neon glow filter -->
    <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur1"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur3"/>
      <feMerge>
        <feMergeNode in="blur1"/>
        <feMergeNode in="blur2"/>
        <feMergeNode in="blur3"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <!-- Subtle corner accent glow -->
    <radialGradient id="accentTL" cx="0.15" cy="0.15" r="0.5">
      <stop offset="0%" stop-color="#B388FF" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#B388FF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="accentBR" cx="0.85" cy="0.85" r="0.5">
      <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#00E5FF" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect width="1024" height="1024" rx="224" fill="url(#bg)"/>

  <!-- Ambient glow accents -->
  <rect width="1024" height="1024" rx="224" fill="url(#accentTL)"/>
  <rect width="1024" height="1024" rx="224" fill="url(#accentBR)"/>

  <!-- Subtle grid dots -->
  ${generateGridDots()}

  <!-- Inner border -->
  <rect x="4" y="4" width="1016" height="1016" rx="220"
        fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>

  <!-- "d" character with neon glow -->
  <text x="512" y="580" text-anchor="middle" dominant-baseline="central"
        font-family="monospace, 'Courier New'" font-weight="300" font-size="580"
        fill="#B388FF" filter="url(#neonGlow)" letter-spacing="-20">d</text>

  <!-- Bright core "d" on top -->
  <text x="512" y="580" text-anchor="middle" dominant-baseline="central"
        font-family="monospace, 'Courier New'" font-weight="300" font-size="580"
        fill="#D4BBFF" letter-spacing="-20">d</text>

  <!-- Small base indicators at bottom -->
  <text x="280" y="900" text-anchor="middle" font-family="monospace" font-size="56"
        fill="#00E5FF" opacity="0.4" font-weight="700">HEX</text>
  <text x="440" y="900" text-anchor="middle" font-family="monospace" font-size="56"
        fill="#B388FF" opacity="0.6" font-weight="700">DEC</text>
  <text x="594" y="900" text-anchor="middle" font-family="monospace" font-size="56"
        fill="#FFAB40" opacity="0.4" font-weight="700">OCT</text>
  <text x="744" y="900" text-anchor="middle" font-family="monospace" font-size="56"
        fill="#69F0AE" opacity="0.4" font-weight="700">BIN</text>
</svg>`;

function generateGridDots() {
  const dots = [];
  const spacing = 48;
  const startX = 80;
  const startY = 80;
  for (let y = startY; y < 944; y += spacing) {
    for (let x = startX; x < 944; x += spacing) {
      // Distance from center for fade
      const dx = (x - 512) / 512;
      const dy = (y - 512) / 512;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const opacity = Math.max(0, 0.06 - dist * 0.04);
      if (opacity > 0.005) {
        dots.push(
          `<circle cx="${x}" cy="${y}" r="1.5" fill="rgba(255,255,255,${opacity.toFixed(3)})"/>`
        );
      }
    }
  }
  return dots.join("\n  ");
}

// Adaptive icon foreground (no background, transparent)
const adaptiveSvg = `
<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur1"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur2"/>
      <feMerge>
        <feMergeNode in="blur1"/>
        <feMergeNode in="blur2"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <text x="512" y="540" text-anchor="middle" dominant-baseline="central"
        font-family="monospace, 'Courier New'" font-weight="300" font-size="520"
        fill="#B388FF" filter="url(#neonGlow)">d</text>
  <text x="512" y="540" text-anchor="middle" dominant-baseline="central"
        font-family="monospace, 'Courier New'" font-weight="300" font-size="520"
        fill="#D4BBFF">d</text>
</svg>`;

// Splash icon (simple centered "d" for splash screen)
const splashSvg = `
<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <text x="100" y="112" text-anchor="middle" dominant-baseline="central"
        font-family="monospace, 'Courier New'" font-weight="300" font-size="120"
        fill="#B388FF" filter="url(#glow)">d</text>
  <text x="100" y="112" text-anchor="middle" dominant-baseline="central"
        font-family="monospace, 'Courier New'" font-weight="300" font-size="120"
        fill="#D4BBFF">d</text>
</svg>`;

// Favicon
const faviconSvg = `
<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect width="48" height="48" rx="10" fill="#0A0A18"/>
  <text x="24" y="28" text-anchor="middle" dominant-baseline="central"
        font-family="monospace" font-weight="400" font-size="30"
        fill="#B388FF">d</text>
</svg>`;

async function generate() {
  console.log("Generating dcalc icons...");

  // Main icon (1024x1024)
  await sharp(Buffer.from(iconSvg(1024)))
    .resize(1024, 1024)
    .png()
    .toFile(join(assetsDir, "icon.png"));
  console.log("  ✓ icon.png (1024x1024)");

  // Adaptive icon foreground (1024x1024, transparent bg)
  await sharp(Buffer.from(adaptiveSvg))
    .resize(1024, 1024)
    .png()
    .toFile(join(assetsDir, "adaptive-icon.png"));
  console.log("  ✓ adaptive-icon.png (1024x1024)");

  // Splash icon (200x200)
  await sharp(Buffer.from(splashSvg))
    .resize(200, 200)
    .png()
    .toFile(join(assetsDir, "splash-icon.png"));
  console.log("  ✓ splash-icon.png (200x200)");

  // Favicon (48x48)
  await sharp(Buffer.from(faviconSvg))
    .resize(48, 48)
    .png()
    .toFile(join(assetsDir, "favicon.png"));
  console.log("  ✓ favicon.png (48x48)");

  console.log("Done!");
}

generate().catch(console.error);
