import sharp from "sharp";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, "..", "assets");

/**
 * dcalc icon — "Neon Terminal"
 *
 * Deep dark background with radial violet haze, a bold monospace "d"
 * rendered with 5 layered glow passes for realistic neon tube effect,
 * a blinking-cursor underscore, faint scan lines for CRT texture,
 * and a thin geometric accent border with corner highlights.
 */
function iconSvg(size) {
  return `
<svg width="${size}" height="${size}" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Deep radial background -->
    <radialGradient id="bgRadial" cx="0.5" cy="0.45" r="0.7">
      <stop offset="0%"   stop-color="#140F28"/>
      <stop offset="45%"  stop-color="#0C0A1A"/>
      <stop offset="100%" stop-color="#060610"/>
    </radialGradient>

    <!-- Violet ambient haze behind the letter -->
    <radialGradient id="violetHaze" cx="0.5" cy="0.44" r="0.38">
      <stop offset="0%"   stop-color="#B388FF" stop-opacity="0.14"/>
      <stop offset="60%"  stop-color="#7C5CFC" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#7C5CFC" stop-opacity="0"/>
    </radialGradient>

    <!-- Cyan accent haze bottom-right -->
    <radialGradient id="cyanHaze" cx="0.78" cy="0.82" r="0.35">
      <stop offset="0%"   stop-color="#00E5FF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#00E5FF" stop-opacity="0"/>
    </radialGradient>

    <!-- Green accent haze bottom-left -->
    <radialGradient id="greenHaze" cx="0.22" cy="0.80" r="0.28">
      <stop offset="0%"   stop-color="#69F0AE" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#69F0AE" stop-opacity="0"/>
    </radialGradient>

    <!-- 5-layer neon glow for the "d" -->
    <filter id="glowWide" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="42"/>
    </filter>
    <filter id="glowMed" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="22"/>
    </filter>
    <filter id="glowTight" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="10"/>
    </filter>
    <filter id="glowCore" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>

    <!-- Cursor blink glow -->
    <filter id="cursorGlow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>

    <!-- Border corner glow -->
    <filter id="cornerGlow" x="-200%" y="-200%" width="500%" height="500%">
      <feGaussianBlur stdDeviation="12"/>
    </filter>

    <!-- Text gradient: lighter at center for depth -->
    <linearGradient id="textGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#DACCFF"/>
      <stop offset="45%"  stop-color="#F0E8FF"/>
      <stop offset="100%" stop-color="#C4AAFF"/>
    </linearGradient>

    <!-- Scan line pattern -->
    <pattern id="scanlines" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="2" fill="rgba(0,0,0,0.12)"/>
      <rect y="2" width="4" height="2" fill="transparent"/>
    </pattern>

    <!-- Clip for rounded square -->
    <clipPath id="roundClip">
      <rect width="1024" height="1024" rx="224"/>
    </clipPath>
  </defs>

  <g clip-path="url(#roundClip)">
    <!-- Base background -->
    <rect width="1024" height="1024" fill="url(#bgRadial)"/>

    <!-- Ambient haze layers -->
    <rect width="1024" height="1024" fill="url(#violetHaze)"/>
    <rect width="1024" height="1024" fill="url(#cyanHaze)"/>
    <rect width="1024" height="1024" fill="url(#greenHaze)"/>

    <!-- Dot grid — fades from center -->
    ${generateGridDots()}

    <!-- CRT scan lines -->
    <rect width="1024" height="1024" fill="url(#scanlines)" opacity="0.35"/>

    <!-- ===== NEON "d" — 5 glow layers + crisp top ===== -->

    <!-- Layer 1: wide ambient spill -->
    <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
          font-family="'Courier New', monospace" font-weight="400" font-size="560"
          fill="#7C5CFC" opacity="0.5" filter="url(#glowWide)">d</text>

    <!-- Layer 2: medium halo -->
    <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
          font-family="'Courier New', monospace" font-weight="400" font-size="560"
          fill="#9B7AFF" opacity="0.7" filter="url(#glowMed)">d</text>

    <!-- Layer 3: tight glow -->
    <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
          font-family="'Courier New', monospace" font-weight="400" font-size="560"
          fill="#B89EFF" opacity="0.85" filter="url(#glowTight)">d</text>

    <!-- Layer 4: bright inner core -->
    <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
          font-family="'Courier New', monospace" font-weight="400" font-size="560"
          fill="#D4BBFF" filter="url(#glowCore)">d</text>

    <!-- Layer 5: crisp letterform on top -->
    <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
          font-family="'Courier New', monospace" font-weight="400" font-size="560"
          fill="url(#textGrad)">d</text>

    <!-- ===== Blinking cursor underscore ===== -->
    <rect x="410" y="760" width="204" height="8" rx="4"
          fill="#B388FF" opacity="0.35" filter="url(#cursorGlow)"/>
    <rect x="410" y="760" width="204" height="8" rx="4"
          fill="#D4BBFF" opacity="0.8"/>

    <!-- ===== Geometric border frame ===== -->

    <!-- Main thin border -->
    <rect x="32" y="32" width="960" height="960" rx="196"
          fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>

    <!-- Corner accent marks (top-left) -->
    <line x1="80" y1="44" x2="180" y2="44" stroke="#B388FF" stroke-width="1.5"
          opacity="0.3" filter="url(#cornerGlow)"/>
    <line x1="80" y1="44" x2="180" y2="44" stroke="#D4BBFF" stroke-width="1" opacity="0.5"/>
    <line x1="44" y1="80" x2="44" y2="180" stroke="#B388FF" stroke-width="1.5"
          opacity="0.3" filter="url(#cornerGlow)"/>
    <line x1="44" y1="80" x2="44" y2="180" stroke="#D4BBFF" stroke-width="1" opacity="0.5"/>

    <!-- Corner accent marks (top-right) -->
    <line x1="844" y1="44" x2="944" y2="44" stroke="#00E5FF" stroke-width="1.5"
          opacity="0.2" filter="url(#cornerGlow)"/>
    <line x1="844" y1="44" x2="944" y2="44" stroke="#00E5FF" stroke-width="1" opacity="0.4"/>
    <line x1="980" y1="80" x2="980" y2="180" stroke="#00E5FF" stroke-width="1.5"
          opacity="0.2" filter="url(#cornerGlow)"/>
    <line x1="980" y1="80" x2="980" y2="180" stroke="#00E5FF" stroke-width="1" opacity="0.4"/>

    <!-- Corner accent marks (bottom-right) -->
    <line x1="844" y1="980" x2="944" y2="980" stroke="#FFAB40" stroke-width="1.5"
          opacity="0.15" filter="url(#cornerGlow)"/>
    <line x1="844" y1="980" x2="944" y2="980" stroke="#FFAB40" stroke-width="1" opacity="0.3"/>
    <line x1="980" y1="844" x2="980" y2="944" stroke="#FFAB40" stroke-width="1.5"
          opacity="0.15" filter="url(#cornerGlow)"/>
    <line x1="980" y1="844" x2="980" y2="944" stroke="#FFAB40" stroke-width="1" opacity="0.3"/>

    <!-- Corner accent marks (bottom-left) -->
    <line x1="80" y1="980" x2="180" y2="980" stroke="#69F0AE" stroke-width="1.5"
          opacity="0.15" filter="url(#cornerGlow)"/>
    <line x1="80" y1="980" x2="180" y2="980" stroke="#69F0AE" stroke-width="1" opacity="0.3"/>
    <line x1="44" y1="844" x2="44" y2="944" stroke="#69F0AE" stroke-width="1.5"
          opacity="0.15" filter="url(#cornerGlow)"/>
    <line x1="44" y1="844" x2="44" y2="944" stroke="#69F0AE" stroke-width="1" opacity="0.3"/>

    <!-- Outer edge vignette -->
    <rect width="1024" height="1024" rx="224" fill="none"
          stroke="rgba(0,0,0,0.4)" stroke-width="40"
          style="stroke-alignment: inside;"/>
  </g>
</svg>`;
}

function generateGridDots() {
  const dots = [];
  const spacing = 40;
  const cx = 512, cy = 460;
  for (let y = 60; y < 964; y += spacing) {
    for (let x = 60; x < 964; x += spacing) {
      const dx = (x - cx) / 500;
      const dy = (y - cy) / 500;
      const dist = Math.sqrt(dx * dx + dy * dy);
      // Stronger near center, fading out
      const opacity = Math.max(0, 0.07 - dist * 0.055);
      if (opacity > 0.004) {
        dots.push(
          `<circle cx="${x}" cy="${y}" r="1.2" fill="rgba(180,160,255,${opacity.toFixed(4)})"/>`
        );
      }
    }
  }
  return dots.join("\n    ");
}

// Adaptive icon (Android) — just the "d" glow, no background
const adaptiveSvg = `
<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="gW" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="36"/>
    </filter>
    <filter id="gM" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="16"/>
    </filter>
    <filter id="gT" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <linearGradient id="tG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#DACCFF"/>
      <stop offset="45%"  stop-color="#F0E8FF"/>
      <stop offset="100%" stop-color="#C4AAFF"/>
    </linearGradient>
  </defs>
  <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="520"
        fill="#7C5CFC" opacity="0.5" filter="url(#gW)">d</text>
  <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="520"
        fill="#B388FF" opacity="0.8" filter="url(#gM)">d</text>
  <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="520"
        fill="#D4BBFF" filter="url(#gT)">d</text>
  <text x="512" y="480" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="520"
        fill="url(#tG)">d</text>
  <rect x="395" y="740" width="234" height="8" rx="4" fill="#D4BBFF" opacity="0.7"/>
</svg>`;

// Splash icon
const splashSvg = `
<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="sGw" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>
    <filter id="sGt" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
  </defs>
  <text x="100" y="96" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="110"
        fill="#7C5CFC" opacity="0.5" filter="url(#sGw)">d</text>
  <text x="100" y="96" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="110"
        fill="#D4BBFF" filter="url(#sGt)">d</text>
  <text x="100" y="96" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="110"
        fill="#EDE4FF">d</text>
  <rect x="72" y="152" width="56" height="3" rx="1.5" fill="#D4BBFF" opacity="0.6"/>
</svg>`;

// Favicon
const faviconSvg = `
<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="fbg" cx="0.5" cy="0.45" r="0.7">
      <stop offset="0%" stop-color="#140F28"/>
      <stop offset="100%" stop-color="#060610"/>
    </radialGradient>
    <filter id="fg" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2"/>
    </filter>
  </defs>
  <rect width="48" height="48" rx="10" fill="url(#fbg)"/>
  <text x="24" y="23" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="28"
        fill="#9B7AFF" filter="url(#fg)">d</text>
  <text x="24" y="23" text-anchor="middle" dominant-baseline="central"
        font-family="'Courier New', monospace" font-weight="400" font-size="28"
        fill="#E0D4FF">d</text>
  <rect x="15" y="38" width="18" height="1.5" rx="0.75" fill="#D4BBFF" opacity="0.5"/>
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
