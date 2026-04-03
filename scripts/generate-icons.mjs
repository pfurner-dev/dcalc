import sharp from "sharp";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, "..", "assets");

/**
 * dcalc icon — "Neon Terminal Calculator"
 *
 * A stylized calculator face: glass display at top showing "0xd" with
 * neon glow, and a 4×3 button grid below with operator symbols and
 * hex digits. Each base color represented in the button accents.
 */
function iconSvg(size) {
  const pad = 88;       // icon inner padding
  const dispH = 280;    // display height
  const gap = 20;       // gap between display and keypad
  const btnGap = 14;    // gap between buttons
  const cols = 4;
  const rows = 3;
  const kpTop = pad + dispH + gap;
  const kpH = 1024 - pad - kpTop;
  const kpW = 1024 - pad * 2;
  const btnW = (kpW - (cols - 1) * btnGap) / cols;
  const btnH = (kpH - (rows - 1) * btnGap) / rows;

  // Button labels: mix of hex digits, operators, and base hints
  const buttons = [
    { label: "A",  color: "#00E5FF", op: 0.55 },
    { label: "B",  color: "#00E5FF", op: 0.45 },
    { label: "C",  color: "#00E5FF", op: 0.35 },
    { label: "÷",  color: "#B388FF", op: 0.7 },
    { label: "7",  color: "#FFFFFF", op: 0.4 },
    { label: "8",  color: "#FFFFFF", op: 0.35 },
    { label: "9",  color: "#FFFFFF", op: 0.3 },
    { label: "×",  color: "#B388FF", op: 0.6 },
    { label: "&lt;&lt;", color: "#69F0AE", op: 0.4 },
    { label: "0",  color: "#FFFFFF", op: 0.3 },
    { label: "=",  color: "#B388FF", op: 0.8 },
    { label: "+",  color: "#FFAB40", op: 0.55 },
  ];

  let eqGlowSvg = "";
  const btnSvg = buttons.map((b, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = pad + col * (btnW + btnGap);
    const y = kpTop + row * (btnH + btnGap);
    const r = 18;
    const fontSize = b.label.length > 1 ? 48 : 56;
    // Build glow for "=" button
    if (b.label === "=") {
      eqGlowSvg = `<rect x="${x}" y="${y}" width="${btnW}" height="${btnH}" rx="${r}"
          fill="none" stroke="#B388FF" stroke-width="1.5" opacity="0.3"
          filter="url(#eqGlow)"/>`;
    }
    return `
    <rect x="${x}" y="${y}" width="${btnW}" height="${btnH}" rx="${r}"
          fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.07)" stroke-width="1.5"/>
    <text x="${x + btnW / 2}" y="${y + btnH / 2 + 2}" text-anchor="middle"
          dominant-baseline="central" font-family="'Courier New', monospace"
          font-weight="500" font-size="${fontSize}"
          fill="${b.color}" opacity="${b.op}">${b.label}</text>`;
  }).join("");

  return `
<svg width="${size}" height="${size}" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bgRadial" cx="0.5" cy="0.32" r="0.72">
      <stop offset="0%"   stop-color="#140F28"/>
      <stop offset="50%"  stop-color="#0C0A1A"/>
      <stop offset="100%" stop-color="#060610"/>
    </radialGradient>

    <!-- Display glass gradient -->
    <linearGradient id="displayBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="rgba(255,255,255,0.06)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.02)"/>
    </linearGradient>

    <!-- Neon glow layers -->
    <filter id="glowWide" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="28"/>
    </filter>
    <filter id="glowMed" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="12"/>
    </filter>
    <filter id="glowTight" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>

    <!-- Small glow for operator buttons -->
    <filter id="btnGlow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>

    <!-- Accent glow for = button -->
    <filter id="eqGlow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="10"/>
    </filter>

    <linearGradient id="textGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#DACCFF"/>
      <stop offset="45%"  stop-color="#F0E8FF"/>
      <stop offset="100%" stop-color="#C4AAFF"/>
    </linearGradient>

    <!-- Scan lines -->
    <pattern id="scanlines" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="2" fill="rgba(0,0,0,0.10)"/>
      <rect y="2" width="4" height="2" fill="transparent"/>
    </pattern>

    <clipPath id="roundClip">
      <rect width="1024" height="1024" rx="224"/>
    </clipPath>
  </defs>

  <g clip-path="url(#roundClip)">
    <!-- Background -->
    <rect width="1024" height="1024" fill="url(#bgRadial)"/>

    <!-- Violet ambient haze behind display -->
    <ellipse cx="512" cy="${pad + dispH / 2}" rx="360" ry="220"
             fill="#B388FF" opacity="0.07"/>

    <!-- CRT scan lines -->
    <rect width="1024" height="1024" fill="url(#scanlines)" opacity="0.3"/>

    <!-- ===== DISPLAY AREA ===== -->
    <rect x="${pad}" y="${pad}" width="${1024 - pad * 2}" height="${dispH}" rx="28"
          fill="url(#displayBg)" stroke="rgba(179,136,255,0.15)" stroke-width="1.5"/>

    <!-- "0x" prefix — dim -->
    <text x="${pad + 40}" y="${pad + dispH / 2 + 8}" text-anchor="start"
          dominant-baseline="central" font-family="'Courier New', monospace"
          font-weight="400" font-size="100"
          fill="#7C5CFC" opacity="0.35">0x</text>

    <!-- "d" value — neon glow layers -->
    <text x="${pad + 260}" y="${pad + dispH / 2 + 8}" text-anchor="start"
          dominant-baseline="central" font-family="'Courier New', monospace"
          font-weight="400" font-size="180"
          fill="#7C5CFC" opacity="0.4" filter="url(#glowWide)">d</text>
    <text x="${pad + 260}" y="${pad + dispH / 2 + 8}" text-anchor="start"
          dominant-baseline="central" font-family="'Courier New', monospace"
          font-weight="400" font-size="180"
          fill="#9B7AFF" opacity="0.7" filter="url(#glowMed)">d</text>
    <text x="${pad + 260}" y="${pad + dispH / 2 + 8}" text-anchor="start"
          dominant-baseline="central" font-family="'Courier New', monospace"
          font-weight="400" font-size="180"
          fill="#D4BBFF" filter="url(#glowTight)">d</text>
    <text x="${pad + 260}" y="${pad + dispH / 2 + 8}" text-anchor="start"
          dominant-baseline="central" font-family="'Courier New', monospace"
          font-weight="400" font-size="180"
          fill="url(#textGrad)">d</text>

    <!-- Cursor blink after "d" -->
    <rect x="${pad + 410}" y="${pad + dispH / 2 + 45}" width="80" height="6" rx="3"
          fill="#B388FF" opacity="0.3" filter="url(#btnGlow)"/>
    <rect x="${pad + 410}" y="${pad + dispH / 2 + 45}" width="80" height="6" rx="3"
          fill="#D4BBFF" opacity="0.7"/>

    <!-- Secondary base values (right-aligned, small) -->
    <text x="${1024 - pad - 30}" y="${pad + 60}" text-anchor="end"
          font-family="'Courier New', monospace" font-weight="400" font-size="44"
          fill="#00E5FF" opacity="0.3">HEX</text>
    <text x="${1024 - pad - 30}" y="${pad + 120}" text-anchor="end"
          font-family="'Courier New', monospace" font-weight="400" font-size="36"
          fill="#FFFFFF" opacity="0.15">DEC  13</text>
    <text x="${1024 - pad - 30}" y="${pad + 168}" text-anchor="end"
          font-family="'Courier New', monospace" font-weight="400" font-size="36"
          fill="#FFFFFF" opacity="0.12">BIN  1101</text>

    <!-- ===== BUTTON GRID ===== -->
    ${btnSvg}

    <!-- Glow accent on the "=" button -->
    ${eqGlowSvg}

    <!-- Outer edge vignette -->
    <rect width="1024" height="1024" rx="224" fill="none"
          stroke="rgba(0,0,0,0.35)" stroke-width="36"/>
  </g>
</svg>`;
}

// Adaptive icon — display + partial keypad, no background
const adaptiveSvg = `
<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="gW" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="24"/>
    </filter>
    <filter id="gM" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="10"/>
    </filter>
    <filter id="gT" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>
    <linearGradient id="tG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#DACCFF"/>
      <stop offset="45%"  stop-color="#F0E8FF"/>
      <stop offset="100%" stop-color="#C4AAFF"/>
    </linearGradient>
  </defs>

  <!-- Display frame -->
  <rect x="140" y="200" width="744" height="240" rx="24"
        fill="rgba(255,255,255,0.05)" stroke="rgba(179,136,255,0.2)" stroke-width="2"/>

  <!-- 0x prefix -->
  <text x="190" y="330" text-anchor="start" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="90"
        fill="#7C5CFC" opacity="0.35">0x</text>

  <!-- Glowing "d" -->
  <text x="380" y="330" text-anchor="start" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="160"
        fill="#7C5CFC" opacity="0.4" filter="url(#gW)">d</text>
  <text x="380" y="330" text-anchor="start" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="160"
        fill="#B388FF" opacity="0.7" filter="url(#gM)">d</text>
  <text x="380" y="330" text-anchor="start" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="160"
        fill="#D4BBFF" filter="url(#gT)">d</text>
  <text x="380" y="330" text-anchor="start" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="160"
        fill="url(#tG)">d</text>

  <!-- Button row hints -->
  <rect x="140" y="480" width="170" height="110" rx="16"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
  <text x="225" y="540" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-size="48"
        fill="#00E5FF" opacity="0.45">A</text>

  <rect x="330" y="480" width="170" height="110" rx="16"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
  <text x="415" y="540" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-size="48"
        fill="#FFFFFF" opacity="0.3">B</text>

  <rect x="520" y="480" width="170" height="110" rx="16"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="1.5"/>
  <text x="605" y="540" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-size="48"
        fill="#FFFFFF" opacity="0.25">C</text>

  <rect x="710" y="480" width="170" height="110" rx="16"
        fill="rgba(255,255,255,0.03)" stroke="rgba(179,136,255,0.15)" stroke-width="1.5"/>
  <text x="795" y="540" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-size="52"
        fill="#B388FF" opacity="0.6">÷</text>
</svg>`;

// Splash icon
const splashSvg = `
<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="sG" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
  </defs>
  <!-- Mini display -->
  <rect x="36" y="40" width="128" height="56" rx="8"
        fill="rgba(255,255,255,0.04)" stroke="rgba(179,136,255,0.2)" stroke-width="1"/>
  <text x="52" y="72" text-anchor="start" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="22"
        fill="#7C5CFC" opacity="0.4">0x</text>
  <text x="90" y="72" text-anchor="start" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="36"
        fill="#B388FF" opacity="0.5" filter="url(#sG)">d</text>
  <text x="90" y="72" text-anchor="start" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="36"
        fill="#E0D4FF">d</text>
  <!-- Button hints -->
  <rect x="36" y="106" width="27" height="22" rx="4"
        fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="0.8"/>
  <rect x="69" y="106" width="27" height="22" rx="4"
        fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="0.8"/>
  <rect x="102" y="106" width="27" height="22" rx="4"
        fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="0.8"/>
  <rect x="135" y="106" width="27" height="22" rx="4"
        fill="rgba(255,255,255,0.04)" stroke="rgba(179,136,255,0.15)" stroke-width="0.8"/>
  <rect x="36" y="134" width="27" height="22" rx="4"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="0.8"/>
  <rect x="69" y="134" width="27" height="22" rx="4"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="0.8"/>
  <rect x="102" y="134" width="27" height="22" rx="4"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="0.8"/>
  <rect x="135" y="134" width="27" height="22" rx="4"
        fill="rgba(255,255,255,0.03)" stroke="rgba(179,136,255,0.12)" stroke-width="0.8"/>
</svg>`;

// Favicon
const faviconSvg = `
<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="fbg" cx="0.5" cy="0.35" r="0.7">
      <stop offset="0%" stop-color="#140F28"/>
      <stop offset="100%" stop-color="#060610"/>
    </radialGradient>
    <filter id="fg" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="1.5"/>
    </filter>
  </defs>
  <rect width="48" height="48" rx="10" fill="url(#fbg)"/>
  <!-- Mini display -->
  <rect x="6" y="6" width="36" height="16" rx="3"
        fill="rgba(255,255,255,0.04)" stroke="rgba(179,136,255,0.2)" stroke-width="0.5"/>
  <text x="12" y="16" text-anchor="start" dominant-baseline="central"
        font-family="monospace" font-size="7" fill="#7C5CFC" opacity="0.4">0x</text>
  <text x="24" y="15" text-anchor="start" dominant-baseline="central"
        font-family="monospace" font-size="12"
        fill="#9B7AFF" filter="url(#fg)">d</text>
  <text x="24" y="15" text-anchor="start" dominant-baseline="central"
        font-family="monospace" font-size="12" fill="#E0D4FF">d</text>
  <!-- Tiny button grid (2×2 hint) -->
  <rect x="6" y="26" width="8" height="7" rx="1.5"
        fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="0.4"/>
  <rect x="16" y="26" width="8" height="7" rx="1.5"
        fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="0.4"/>
  <rect x="26" y="26" width="8" height="7" rx="1.5"
        fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="0.4"/>
  <rect x="36" y="26" width="6" height="7" rx="1.5"
        fill="rgba(255,255,255,0.03)" stroke="rgba(179,136,255,0.15)" stroke-width="0.4"/>
  <rect x="6" y="35" width="8" height="7" rx="1.5"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="0.4"/>
  <rect x="16" y="35" width="8" height="7" rx="1.5"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="0.4"/>
  <rect x="26" y="35" width="8" height="7" rx="1.5"
        fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="0.4"/>
  <rect x="36" y="35" width="6" height="7" rx="1.5"
        fill="rgba(255,255,255,0.03)" stroke="rgba(179,136,255,0.12)" stroke-width="0.4"/>
</svg>`;

async function generate() {
  console.log("Generating dcalc icons...");

  await sharp(Buffer.from(iconSvg(1024)))
    .resize(1024, 1024)
    .png()
    .toFile(join(assetsDir, "icon.png"));
  console.log("  ✓ icon.png (1024x1024)");

  await sharp(Buffer.from(adaptiveSvg))
    .resize(1024, 1024)
    .png()
    .toFile(join(assetsDir, "adaptive-icon.png"));
  console.log("  ✓ adaptive-icon.png (1024x1024)");

  await sharp(Buffer.from(splashSvg))
    .resize(200, 200)
    .png()
    .toFile(join(assetsDir, "splash-icon.png"));
  console.log("  ✓ splash-icon.png (200x200)");

  await sharp(Buffer.from(faviconSvg))
    .resize(48, 48)
    .png()
    .toFile(join(assetsDir, "favicon.png"));
  console.log("  ✓ favicon.png (48x48)");

  console.log("Done!");
}

generate().catch(console.error);
