import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_PRODUCTS = path.join(ROOT, "public", "products");

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function wrapSvg({ width = 800, height = 600, bgStart = "#F7F8FA", bgEnd = "#ECEFF4", content }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="studioBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bgStart}"/>
      <stop offset="100%" stop-color="${bgEnd}"/>
    </linearGradient>
    <linearGradient id="aluDark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3A3F47"/>
      <stop offset="50%" stop-color="#22262C"/>
      <stop offset="100%" stop-color="#14171A"/>
    </linearGradient>
    <linearGradient id="aluSilver" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E5E9F0"/>
      <stop offset="50%" stop-color="#BCC4D0"/>
      <stop offset="100%" stop-color="#8B95A5"/>
    </linearGradient>
    <linearGradient id="aluBronze" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#8C735B"/>
      <stop offset="50%" stop-color="#5D4A38"/>
      <stop offset="100%" stop-color="#3B2E22"/>
    </linearGradient>
    <linearGradient id="aluNavy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4A5A7B"/>
      <stop offset="50%" stop-color="#33405C"/>
      <stop offset="100%" stop-color="#1F273B"/>
    </linearGradient>
    <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#DDF2F8" stop-opacity="0.72"/>
      <stop offset="45%" stop-color="#B8E0EC" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#90CBDD" stop-opacity="0.65"/>
    </linearGradient>
    <linearGradient id="frostedGlass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EBF2F7" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#D4E1EC" stop-opacity="0.88"/>
    </linearGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="125%" height="125%">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#0F172A" flood-opacity="0.16"/>
    </filter>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#studioBg)"/>
  ${content}
</svg>`;
}

function slidingProfileSvg(fillId, accent = "#E23744") {
  return wrapSvg({
    bgStart: "#FFFFFF",
    bgEnd: "#F3F5F8",
    content: `
      <ellipse cx="400" cy="495" rx="230" ry="26" fill="#0F172A" opacity="0.08"/>
      <g filter="url(#softShadow)">
        <!-- Bottom Track Base -->
        <polygon points="150,420 560,260 660,310 250,470" fill="url(#${fillId})"/>
        <polygon points="150,420 250,470 250,492 150,442" fill="#181C22"/>
        <polygon points="250,470 660,310 660,332 250,492" fill="#2A303B"/>
        <!-- SS Roller Rail -->
        <line x1="205" y1="432" x2="600" y2="278" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>
        <line x1="230" y1="445" x2="625" y2="291" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
        <!-- Back Sash Extrusion + Glass -->
        <polygon points="210,165 480,60 480,295 210,400" fill="url(#glassGrad)" stroke="#7DD3FC" stroke-width="2"/>
        <polygon points="335,116 368,103 368,338 335,351" fill="url(#${fillId})"/>
        <polygon points="368,103 386,112 386,347 368,338" fill="#141820"/>
        <!-- Front Interlock Extrusion + Glass -->
        <polygon points="285,205 605,80 605,315 285,440" fill="url(#glassGrad)" stroke="#7DD3FC" stroke-width="2"/>
        <polygon points="365,173 402,159 402,394 365,408" fill="url(#${fillId})"/>
        <polygon points="402,159 422,169 422,404 402,394" fill="#1E242E"/>
        <!-- Hollow Chamber Cutaway Top -->
        <polygon points="335,116 368,103 386,112 353,125" fill="#E2E8F0"/>
        <polygon points="344,116 365,108 375,113 354,121" fill="#1E293B"/>
        <polygon points="365,173 402,159 422,169 385,183" fill="#E2E8F0"/>
        <polygon points="374,173 398,164 410,170 386,179" fill="#1E293B"/>
      </g>
      <rect x="36" y="36" width="8" height="36" rx="4" fill="${accent}"/>
    `,
  });
}

function windowCardSvg(kind) {
  const frames = {
    sliding: `
      <g filter="url(#softShadow)">
        <rect x="130" y="90" width="540" height="400" rx="6" fill="url(#aluDark)"/>
        <rect x="150" y="110" width="245" height="360" fill="url(#glassGrad)" stroke="#475569" stroke-width="4"/>
        <rect x="395" y="110" width="255" height="360" fill="url(#glassGrad)" stroke="#334155" stroke-width="5"/>
        <rect x="388" y="106" width="16" height="368" fill="#1E293B"/>
        <line x1="175" y1="140" x2="250" y2="215" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="6" stroke-linecap="round"/>
        <line x1="425" y1="140" x2="510" y2="225" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="6" stroke-linecap="round"/>
        <rect x="368" y="275" width="8" height="44" rx="4" fill="#E23744"/>
      </g>`,
    corner: `
      <g filter="url(#softShadow)">
        <polygon points="150,120 400,80 400,450 150,490" fill="url(#aluDark)"/>
        <polygon points="400,80 650,120 650,490 400,450" fill="url(#aluDark)"/>
        <polygon points="168,136 392,100 392,432 168,468" fill="url(#glassGrad)" stroke="#64748B" stroke-width="3"/>
        <polygon points="408,100 632,136 632,468 408,432" fill="url(#glassGrad)" stroke="#64748B" stroke-width="3"/>
        <line x1="400" y1="96" x2="400" y2="438" stroke="#E23744" stroke-width="3" stroke-dasharray="6 6"/>
      </g>`,
    "tilt-and-turn": `
      <g filter="url(#softShadow)">
        <rect x="190" y="85" width="420" height="420" rx="6" fill="url(#aluDark)"/>
        <rect x="212" y="107" width="376" height="376" fill="#CBD5E1"/>
        <polygon points="212,483 226,125 574,125 588,483" fill="url(#glassGrad)" stroke="#334155" stroke-width="8"/>
        <path d="M 212 483 L 400 125 L 588 483" fill="none" stroke="#E23744" stroke-width="2.5" stroke-dasharray="8 6"/>
        <rect x="556" y="275" width="10" height="46" rx="4" fill="#E23744"/>
      </g>`,
    "vertical-slide": `
      <g filter="url(#softShadow)">
        <rect x="200" y="75" width="400" height="440" rx="6" fill="url(#aluDark)"/>
        <rect x="220" y="95" width="360" height="195" fill="url(#glassGrad)" stroke="#475569" stroke-width="6"/>
        <rect x="220" y="285" width="360" height="210" fill="url(#glassGrad)" stroke="#334155" stroke-width="6"/>
        <rect x="216" y="280" width="368" height="14" fill="#1E293B"/>
        <rect x="378" y="283" width="44" height="8" rx="4" fill="#E23744"/>
      </g>`,
    casement: `
      <g filter="url(#softShadow)">
        <rect x="170" y="90" width="460" height="410" rx="6" fill="url(#aluDark)"/>
        <rect x="190" y="110" width="205" height="370" fill="url(#glassGrad)" stroke="#334155" stroke-width="5"/>
        <polygon points="405,110 580,145 580,445 405,480" fill="url(#glassGrad)" stroke="#1E293B" stroke-width="7"/>
        <path d="M 405 110 L 580 295 L 405 480" fill="none" stroke="#E23744" stroke-width="2.5" stroke-dasharray="7 6"/>
      </g>`,
    "top-hung": `
      <g filter="url(#softShadow)">
        <rect x="190" y="95" width="420" height="390" rx="6" fill="url(#aluDark)"/>
        <rect x="212" y="117" width="376" height="346" fill="#CBD5E1"/>
        <polygon points="212,117 588,117 612,435 188,435" fill="url(#glassGrad)" stroke="#1E293B" stroke-width="8"/>
        <path d="M 212 117 L 400 435 L 588 117" fill="none" stroke="#E23744" stroke-width="2.5" stroke-dasharray="7 6"/>
      </g>`,
    fixed: `
      <g filter="url(#softShadow)">
        <rect x="140" y="85" width="520" height="410" rx="6" fill="url(#aluDark)"/>
        <rect x="164" y="109" width="472" height="362" fill="url(#glassGrad)" stroke="#475569" stroke-width="4"/>
        <line x1="205" y1="145" x2="335" y2="275" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="8" stroke-linecap="round"/>
        <line x1="205" y1="195" x2="285" y2="275" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="5" stroke-linecap="round"/>
      </g>`,
    "sliding-and-folding": `
      <g filter="url(#softShadow)">
        <rect x="120" y="95" width="560" height="390" rx="6" fill="url(#aluDark)"/>
        <polygon points="140,115 240,145 240,435 140,465" fill="url(#glassGrad)" stroke="#334155" stroke-width="6"/>
        <polygon points="240,145 340,115 340,465 240,435" fill="url(#glassGrad)" stroke="#334155" stroke-width="6"/>
        <polygon points="340,115 440,145 440,435 340,465" fill="url(#glassGrad)" stroke="#334155" stroke-width="6"/>
        <rect x="445" y="115" width="215" height="350" fill="#E2E8F0" fill-opacity="0.35" stroke="#94A3B8" stroke-dasharray="6 6" stroke-width="2"/>
      </g>`,
  };
  return wrapSvg({ content: frames[kind] || frames.sliding });
}

function ventilatorSvg(hasSash) {
  return wrapSvg({
    bgStart: "#FFFFFF",
    bgEnd: "#F1F5F9",
    content: `
      <g filter="url(#softShadow)">
        <rect x="260" y="55" width="280" height="490" rx="4" fill="url(#aluSilver)" stroke="#64748B" stroke-width="2"/>
        <!-- Upper Fan Box -->
        <rect x="278" y="73" width="244" height="195" fill="url(#frostedGlass)" stroke="#94A3B8" stroke-width="2"/>
        <rect x="335" y="105" width="130" height="130" rx="6" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
        <circle cx="400" cy="170" r="52" fill="#1E293B"/>
        <circle cx="400" cy="170" r="14" fill="#94A3B8"/>
        <path d="M400 170 L365 135 Q388 122 400 156 Z" fill="#475569"/>
        <path d="M400 170 L435 135 Q448 158 414 170 Z" fill="#475569"/>
        <path d="M400 170 L435 205 Q412 218 400 184 Z" fill="#475569"/>
        <path d="M400 170 L365 205 Q352 182 386 170 Z" fill="#475569"/>
        <!-- Transom -->
        <rect x="270" y="272" width="260" height="16" fill="url(#aluSilver)"/>
        ${
          hasSash
            ? `<!-- Openable Frosted Sash -->
               <polygon points="278,296 522,296 544,515 256,515" fill="url(#frostedGlass)" stroke="#64748B" stroke-width="10"/>
               <rect x="382" y="503" width="36" height="8" rx="4" fill="#E23744"/>`
            : `<!-- Glass Louvers -->
               <rect x="278" y="296" width="244" height="230" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
               ${[315, 345, 375, 405, 435, 465, 495]
                 .map((y) => `<rect x="284" y="${y}" width="232" height="14" fill="url(#frostedGlass)" stroke="#94A3B8" stroke-width="1.5"/>`)
                 .join("")}`
        }
      </g>
    `,
  });
}

function doorSvg() {
  return wrapSvg({
    bgStart: "#FFFFFF",
    bgEnd: "#F3F4F6",
    content: `
      <g filter="url(#softShadow)">
        <!-- Outer Door Frame -->
        <path d="M250,60 L550,60 L550,540 L526,540 L526,84 L274,84 L274,540 L250,540 Z" fill="url(#aluBronze)"/>
        <!-- Slightly Open Hinged Door Leaf -->
        <polygon points="274,84 495,112 495,512 274,540" fill="url(#aluBronze)"/>
        <polygon points="296,108 475,130 475,492 296,514" fill="url(#glassGrad)" stroke="#CBD5E1" stroke-width="2"/>
        <!-- Lever Handle -->
        <rect x="442" y="302" width="26" height="8" rx="4" fill="#111827"/>
        <circle cx="464" cy="306" r="6" fill="#E23744"/>
      </g>
    `,
  });
}

function featureSvg(kind) {
  const visuals = {
    "georgian-bars": `
      <g filter="url(#softShadow)">
        <rect x="170" y="90" width="460" height="410" rx="6" fill="url(#aluDark)"/>
        <rect x="190" y="110" width="420" height="370" fill="url(#glassGrad)"/>
        <line x1="330" y1="110" x2="330" y2="480" stroke="#F8FAFC" stroke-width="8"/>
        <line x1="470" y1="110" x2="470" y2="480" stroke="#F8FAFC" stroke-width="8"/>
        <line x1="190" y1="230" x2="610" y2="230" stroke="#F8FAFC" stroke-width="8"/>
        <line x1="190" y1="360" x2="610" y2="360" stroke="#F8FAFC" stroke-width="8"/>
      </g>`,
    "invisible-grills": `
      <g filter="url(#softShadow)">
        <rect x="140" y="90" width="520" height="410" rx="6" fill="url(#aluDark)"/>
        <rect x="160" y="110" width="480" height="370" fill="url(#glassGrad)"/>
        ${Array.from({ length: 13 }, (_, i) => 192 + i * 35)
          .map((x) => `<line x1="${x}" y1="110" x2="${x}" y2="480" stroke="#E2E8F0" stroke-width="2"/>`)
          .join("")}
      </g>`,
    "movable-louvers": `
      <g filter="url(#softShadow)">
        <rect x="160" y="90" width="480" height="410" rx="6" fill="url(#aluDark)"/>
        ${Array.from({ length: 10 }, (_, i) => 115 + i * 36)
          .map((y) => `<rect x="180" y="${y}" width="440" height="20" rx="3" fill="url(#aluNavy)" stroke="#64748B" stroke-width="1"/>`)
          .join("")}
      </g>`,
    railings: `
      <g filter="url(#softShadow)">
        <rect x="120" y="160" width="560" height="24" rx="4" fill="url(#aluSilver)"/>
        <rect x="135" y="184" width="530" height="240" fill="url(#glassGrad)" stroke="#94A3B8" stroke-width="3"/>
        <rect x="120" y="424" width="560" height="40" rx="4" fill="url(#aluDark)"/>
      </g>`,
    "zip-screen": `
      <g filter="url(#softShadow)">
        <rect x="150" y="80" width="500" height="430" rx="6" fill="url(#aluDark)"/>
        <rect x="172" y="102" width="456" height="245" fill="#475569" fill-opacity="0.72"/>
        <rect x="172" y="347" width="456" height="140" fill="url(#glassGrad)"/>
        <rect x="172" y="340" width="456" height="10" fill="#E23744"/>
      </g>`,
    "pleated-mesh": `
      <g filter="url(#softShadow)">
        <rect x="140" y="90" width="520" height="410" rx="6" fill="url(#aluDark)"/>
        <rect x="160" y="110" width="240" height="370" fill="url(#glassGrad)"/>
        <rect x="400" y="110" width="240" height="370" fill="#1E293B" fill-opacity="0.55"/>
        ${Array.from({ length: 12 }, (_, i) => 415 + i * 18)
          .map((x) => `<line x1="${x}" y1="110" x2="${x}" y2="480" stroke="#94A3B8" stroke-width="1.5"/>`)
          .join("")}
      </g>`,
    "motorized-blinds": `
      <g filter="url(#softShadow)">
        <rect x="160" y="85" width="480" height="415" rx="6" fill="url(#aluDark)"/>
        <rect x="180" y="105" width="440" height="270" fill="#F8FAFC"/>
        ${Array.from({ length: 11 }, (_, i) => 122 + i * 24)
          .map((y) => `<line x1="185" y1="${y}" x2="615" y2="${y}" stroke="#CBD5E1" stroke-width="6"/>`)
          .join("")}
        <rect x="180" y="375" width="440" height="105" fill="url(#glassGrad)"/>
        <circle cx="600" cy="125" r="8" fill="#E23744"/>
      </g>`,
    skylights: `
      <g filter="url(#softShadow)">
        <polygon points="120,230 400,110 680,230 680,440 120,440" fill="url(#aluDark)"/>
        <polygon points="155,235 400,132 645,235 645,410 155,410" fill="url(#glassGrad)"/>
        <line x1="400" y1="132" x2="400" y2="410" stroke="#1E293B" stroke-width="10"/>
        <line x1="275" y1="185" x2="275" y2="410" stroke="#1E293B" stroke-width="6"/>
        <line x1="525" y1="185" x2="525" y2="410" stroke="#1E293B" stroke-width="6"/>
      </g>`,
    "manual-blinds": `
      <g filter="url(#softShadow)">
        <rect x="160" y="85" width="480" height="415" rx="6" fill="url(#aluDark)"/>
        <rect x="180" y="105" width="440" height="220" fill="#F1F5F9"/>
        ${Array.from({ length: 9 }, (_, i) => 120 + i * 23)
          .map((y) => `<line x1="185" y1="${y}" x2="615" y2="${y}" stroke="#94A3B8" stroke-width="5"/>`)
          .join("")}
        <rect x="180" y="325" width="440" height="155" fill="url(#glassGrad)"/>
        <line x1="598" y1="115" x2="598" y2="395" stroke="#475569" stroke-width="3"/>
      </g>`,
  };
  return wrapSvg({ content: visuals[kind] });
}

const ASSETS = [
  { rel: "categories/windows-card.svg", svg: windowCardSvg("sliding"), desc: "Windows main category visual" },
  { rel: "categories/windows-banner.svg", svg: windowCardSvg("corner"), desc: "Windows category banner" },
  { rel: "categories/ventilators-card.svg", svg: ventilatorSvg(false), desc: "Ventilators main category visual" },
  { rel: "categories/ventilators-banner.svg", svg: ventilatorSvg(true), desc: "Ventilators category banner" },
  { rel: "categories/doors-card.svg", svg: doorSvg(), desc: "Doors main category visual" },
  { rel: "categories/doors-banner.svg", svg: doorSvg(), desc: "Doors category banner" },
  { rel: "categories/features-card.svg", svg: featureSvg("movable-louvers"), desc: "Features main category visual" },
  { rel: "categories/features-banner.svg", svg: featureSvg("skylights"), desc: "Features category banner" },

  { rel: "windows/sliding/banner.svg", svg: windowCardSvg("sliding"), desc: "Sliding windows banner" },
  { rel: "windows/sliding/card.svg", svg: windowCardSvg("sliding"), desc: "Sliding windows card" },
  { rel: "windows/sliding/d-series/d-series-profile.svg", svg: slidingProfileSvg("aluNavy"), desc: "D Series 3D profile render" },
  { rel: "windows/sliding/slim-series/slim-series-profile.svg", svg: slidingProfileSvg("aluDark"), desc: "Slim Series 3D profile render" },
  { rel: "windows/sliding/elegance-series/elegance-series-profile.svg", svg: slidingProfileSvg("aluBronze"), desc: "Elegance Series 3D profile render" },
  { rel: "windows/sliding/luxury-series/luxury-series-profile.svg", svg: slidingProfileSvg("aluDark"), desc: "Luxury Series 3D profile render" },

  { rel: "windows/corner/banner.svg", svg: windowCardSvg("corner"), desc: "Corner windows banner" },
  { rel: "windows/corner/card.svg", svg: windowCardSvg("corner"), desc: "Corner windows card" },
  { rel: "windows/tilt-and-turn/banner.svg", svg: windowCardSvg("tilt-and-turn"), desc: "Tilt & Turn banner" },
  { rel: "windows/tilt-and-turn/card.svg", svg: windowCardSvg("tilt-and-turn"), desc: "Tilt & Turn card" },
  { rel: "windows/vertical-slide/banner.svg", svg: windowCardSvg("vertical-slide"), desc: "Vertical Slide banner" },
  { rel: "windows/vertical-slide/card.svg", svg: windowCardSvg("vertical-slide"), desc: "Vertical Slide card" },
  { rel: "windows/casement/banner.svg", svg: windowCardSvg("casement"), desc: "Casement banner" },
  { rel: "windows/casement/card.svg", svg: windowCardSvg("casement"), desc: "Casement card" },
  { rel: "windows/top-hung/banner.svg", svg: windowCardSvg("top-hung"), desc: "Top Hung banner" },
  { rel: "windows/top-hung/card.svg", svg: windowCardSvg("top-hung"), desc: "Top Hung card" },
  { rel: "windows/fixed/banner.svg", svg: windowCardSvg("fixed"), desc: "Fixed windows banner" },
  { rel: "windows/fixed/card.svg", svg: windowCardSvg("fixed"), desc: "Fixed windows card" },
  { rel: "windows/sliding-and-folding/banner.svg", svg: windowCardSvg("sliding-and-folding"), desc: "Sliding & Folding banner" },
  { rel: "windows/sliding-and-folding/card.svg", svg: windowCardSvg("sliding-and-folding"), desc: "Sliding & Folding card" },

  { rel: "ventilators/oxygen-series/ventilator-louver.svg", svg: ventilatorSvg(false), desc: "Oxygen Series louver ventilator render" },
  { rel: "ventilators/oxygen-series/ventilator-sash.svg", svg: ventilatorSvg(true), desc: "Oxygen Series sash ventilator render" },

  { rel: "doors/door-profile.svg", svg: doorSvg(), desc: "Architectural aluminium door render" },

  { rel: "features/georgian-bars.svg", svg: featureSvg("georgian-bars"), desc: "Georgian Bars visual" },
  { rel: "features/invisible-grills.svg", svg: featureSvg("invisible-grills"), desc: "Invisible Grills visual" },
  { rel: "features/movable-louvers.svg", svg: featureSvg("movable-louvers"), desc: "Movable Louvers visual" },
  { rel: "features/railings.svg", svg: featureSvg("railings"), desc: "Railings visual" },
  { rel: "features/zip-screen.svg", svg: featureSvg("zip-screen"), desc: "ZIP Screen visual" },
  { rel: "features/pleated-mesh.svg", svg: featureSvg("pleated-mesh"), desc: "Retractable Pleated Mesh visual" },
  { rel: "features/motorized-blinds.svg", svg: featureSvg("motorized-blinds"), desc: "Motorized Blinds visual" },
  { rel: "features/skylights.svg", svg: featureSvg("skylights"), desc: "Skylights visual" },
  { rel: "features/manual-blinds.svg", svg: featureSvg("manual-blinds"), desc: "Manual Blinds visual" },
];

const manifest = [];
for (const asset of ASSETS) {
  const outPath = path.join(PUBLIC_PRODUCTS, asset.rel);
  ensureDir(outPath);
  fs.writeFileSync(outPath, asset.svg, "utf8");
  manifest.push({
    path: `/products/${asset.rel}`,
    description: asset.desc,
    origin: "Original SkyTech Aluminium Illustrative Vector Render",
    reusePermission: "Original project asset",
    verificationStatus: "illustrative-awaiting-studio-photography",
  });
}

fs.writeFileSync(
  path.join(PUBLIC_PRODUCTS, "asset-manifest.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), count: manifest.length, assets: manifest }, null, 2),
  "utf8"
);

console.log(`Generated ${manifest.length} product SVG assets and asset-manifest.json.`);
