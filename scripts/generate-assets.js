const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

// 1. Generate Favicon SVG
const faviconSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' fill='none'>
  <rect width='64' height='64' rx='14' fill='#08080a'/>
  <path d='M18 48V16L34 38V16H46V48L30 26V48H18Z' fill='url(#metal)'/>
  <defs>
    <linearGradient id='metal' x1='18' y1='16' x2='46' y2='48' gradientUnits='userSpaceOnUse'>
      <stop stop-color='#FFFFFF'/>
      <stop offset='0.5' stop-color='#D1D5DB'/>
      <stop offset='1' stop-color='#6B7280'/>
    </linearGradient>
  </defs>
</svg>`;
fs.writeFileSync('public/favicon.svg', faviconSvg);
ensureDir('public/branding');
fs.writeFileSync('public/branding/favicon.svg', faviconSvg);

// Generate project placeholder images
const projects = [
  { slug: 'kinetic-frequency', cat: 'VIDEO', title: 'KINETIC FREQUENCY', accent: '#6366f1', text: '4K 120FPS • SOUND SYNC • CINE EDIT' },
  { slug: 'monolith-interactive', cat: 'WEB', title: 'MONOLITH INTERACTIVE', accent: '#38bdf8', text: 'NEXT.JS • TAILWIND • DARK UI • FLUID MOTION' },
  { slug: 'shadows-and-structure', cat: 'PHOTO', title: 'SHADOWS &amp; STRUCTURE', accent: '#a1a1aa', text: 'BRUTALIST ARCHITECTURE • MEDIUM FORMAT' },
  { slug: 'vortex-sound-festival', cat: 'EVENTS', title: 'VORTEX SOUND FESTIVAL', accent: '#f43f5e', text: '3,000+ ATTENDEES • MULTICAM • AFTERMOVIE' },
  { slug: 'aura-identity-lab', cat: 'BRANDING', title: 'AURA IDENTITY LAB', accent: '#e2e8f0', text: 'GEOMETRIC IDENTITY • SYSTEM SPEC' },
  { slug: 'horizon-brand-film', cat: 'VIDEO', title: 'HORIZON BRAND FILM', accent: '#818cf8', text: 'COMMERCIAL NARRATIVE • IN PRODUCTION' },
  { slug: 'pulse-activation-suite', cat: 'EVENTS', title: 'PULSE ACTIVATION SUITE', accent: '#ec4899', text: 'INTERACTIVE SENSORS • PROJECTION MAPPING' },
  { slug: 'lumen-ecommerce', cat: 'WEB', title: 'LUMEN E-COMMERCE', accent: '#34d399', text: 'HEADLESS COMMERCE • 3D PRODUCT VIEW' },
];

async function generateProjectAssets() {
  for (const p of projects) {
    const dir = path.join('public', 'projects', p.slug);
    ensureDir(dir);

    const svgThumb = `<svg width='800' height='600' xmlns='http://www.w3.org/2000/svg'>
      <defs>
        <linearGradient id='bg-${p.slug}' x1='0' y1='0' x2='800' y2='600' gradientUnits='userSpaceOnUse'>
          <stop stop-color='#0f0f14'/>
          <stop offset='1' stop-color='#060608'/>
        </linearGradient>
        <linearGradient id='glow-${p.slug}' x1='0' y1='0' x2='1' y2='1'>
          <stop stop-color='${p.accent}' stop-opacity='0.25'/>
          <stop offset='1' stop-color='#000000' stop-opacity='0'/>
        </linearGradient>
      </defs>
      <rect width='800' height='600' fill='url(#bg-${p.slug})'/>
      <circle cx='700' cy='100' r='300' fill='url(#glow-${p.slug})' filter='blur(60px)'/>
      
      <line x1='0' y1='100' x2='800' y2='100' stroke='#ffffff' stroke-opacity='0.04'/>
      <line x1='0' y1='300' x2='800' y2='300' stroke='#ffffff' stroke-opacity='0.04'/>
      <line x1='0' y1='500' x2='800' y2='500' stroke='#ffffff' stroke-opacity='0.04'/>
      <line x1='200' y1='0' x2='200' y2='600' stroke='#ffffff' stroke-opacity='0.04'/>
      <line x1='600' y1='0' x2='600' y2='600' stroke='#ffffff' stroke-opacity='0.04'/>

      <rect x='60' y='60' width='100' height='26' rx='4' fill='#ffffff' fill-opacity='0.06' stroke='#ffffff' stroke-opacity='0.12'/>
      <text x='110' y='77' font-family='sans-serif' font-size='11' font-weight='600' fill='${p.accent}' text-anchor='middle' letter-spacing='2'>${p.cat}</text>

      <circle cx='400' cy='300' r='140' fill='none' stroke='#ffffff' stroke-opacity='0.07' stroke-dasharray='4 8'/>
      <circle cx='400' cy='300' r='90' fill='none' stroke='${p.accent}' stroke-opacity='0.2' stroke-width='1.5'/>

      <text x='60' y='490' font-family='sans-serif' font-size='28' font-weight='800' fill='#ffffff' letter-spacing='1'>${p.title}</text>
      <text x='60' y='525' font-family='sans-serif' font-size='12' font-weight='500' fill='#9ca3af' letter-spacing='1.5'>${p.text}</text>
      <text x='740' y='525' font-family='sans-serif' font-size='12' font-weight='700' fill='#ffffff' fill-opacity='0.4' text-anchor='end'>NEXORA STUDIO</text>
    </svg>`;

    const svgHero = `<svg width='1600' height='900' xmlns='http://www.w3.org/2000/svg'>
      <defs>
        <linearGradient id='bg-h-${p.slug}' x1='0' y1='0' x2='1600' y2='900' gradientUnits='userSpaceOnUse'>
          <stop stop-color='#13131a'/>
          <stop offset='0.5' stop-color='#0a0a0d'/>
          <stop offset='1' stop-color='#050507'/>
        </linearGradient>
        <linearGradient id='glow-h-${p.slug}' x1='0' y1='0' x2='1' y2='1'>
          <stop stop-color='${p.accent}' stop-opacity='0.3'/>
          <stop offset='1' stop-color='#000000' stop-opacity='0'/>
        </linearGradient>
      </defs>
      <rect width='1600' height='900' fill='url(#bg-h-${p.slug})'/>
      <circle cx='1200' cy='300' r='500' fill='url(#glow-h-${p.slug})' filter='blur(90px)'/>
      
      <circle cx='800' cy='450' r='260' fill='none' stroke='#ffffff' stroke-opacity='0.05' stroke-dasharray='6 12'/>
      <circle cx='800' cy='450' r='180' fill='none' stroke='${p.accent}' stroke-opacity='0.25' stroke-width='2'/>

      <text x='120' y='140' font-family='sans-serif' font-size='14' font-weight='700' fill='${p.accent}' letter-spacing='4'>NEXORA STUDIO // ARCHIVE</text>
      <text x='120' y='760' font-family='sans-serif' font-size='56' font-weight='900' fill='#ffffff' letter-spacing='2'>${p.title}</text>
      <text x='120' y='810' font-family='sans-serif' font-size='18' font-weight='500' fill='#9ca3af' letter-spacing='2'>${p.text}</text>
    </svg>`;

    await sharp(Buffer.from(svgThumb)).webp({ quality: 90 }).toFile(path.join(dir, 'thumb.webp'));
    await sharp(Buffer.from(svgHero)).webp({ quality: 90 }).toFile(path.join(dir, 'hero.webp'));
  }
  console.log('Project placeholders generated.');
}

async function generateShowreelPoster() {
  const svg = `<svg width='1600' height='900' xmlns='http://www.w3.org/2000/svg'>
    <defs>
      <linearGradient id='sbg' x1='0' y1='0' x2='1600' y2='900' gradientUnits='userSpaceOnUse'>
        <stop stop-color='#101017'/>
        <stop offset='0.5' stop-color='#07070a'/>
        <stop offset='1' stop-color='#020204'/>
      </linearGradient>
    </defs>
    <rect width='1600' height='900' fill='url(#sbg)'/>
    <circle cx='800' cy='450' r='70' fill='#ffffff' fill-opacity='0.08' stroke='#ffffff' stroke-opacity='0.25'/>
    <polygon points='792,432 818,450 792,468' fill='#ffffff'/>
    <text x='800' y='570' font-family='sans-serif' font-size='22' font-weight='800' fill='#ffffff' text-anchor='middle' letter-spacing='6'>THE NEXORA SHOWREEL</text>
    <text x='800' y='605' font-family='sans-serif' font-size='13' font-weight='500' fill='#9ca3af' text-anchor='middle' letter-spacing='2'>2025 – 2026 PRODUCTION REEL</text>
  </svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile('public/images/showreel-poster.webp');
  console.log('Showreel poster generated.');
}

async function generateRawFinalAssets() {
  ensureDir('public/images/raw-final');

  const pairs = [
    {
      id: 'video',
      rawTitle: 'RAW LOG FOOTAGE',
      rawSub: 'FLAT DYNAMIC PROFILE (S-LOG3)',
      rawDesc: 'Uncorrected flat gamma curve, desaturated sensor capture, neutral contrast',
      finalTitle: 'MASTERED CINE EDIT',
      finalSub: '4K ACES COLOR GRADE + SOUND SYNC',
      finalDesc: 'Bespoke split-tone contrast, organic 35mm grain emulation, dynamic Foley sound design',
      rawColor: '#374151',
      finalColor: '#6366f1',
    },
    {
      id: 'photo',
      rawTitle: 'UNPROCESSED SENSOR RAW',
      rawSub: 'DIRECT CAMERA OUTPUT (.CR3)',
      rawDesc: 'Blown highlights, unshaped shadow values, raw optical chromatic aberrations',
      finalTitle: 'COMMERCIAL EDITORIAL',
      finalSub: 'HIGH-END DODGE &amp; BURN + COLOR MASTERY',
      finalDesc: 'Surgical micro-contrast, custom skin tones, and controlled studio lighting depth',
      rawColor: '#4b5563',
      finalColor: '#f59e0b',
    },
    {
      id: 'web',
      rawTitle: 'GENERIC CMS TEMPLATE',
      rawSub: 'STANDARD BLOATED THEME',
      rawDesc: 'Slow cold load speeds, generic layouts, cluttered typography, high bounce rates',
      finalTitle: 'NEXORA BESPOKE DIGITAL UI',
      finalSub: 'MODERN NEXT.JS ARCHITECTURE',
      finalDesc: 'Sub-second edge loading, custom tactile interactions, 95+ Core Web Vitals, dark minimalism',
      rawColor: '#334155',
      finalColor: '#38bdf8',
    },
    {
      id: 'event',
      rawTitle: 'RAW FIELD FOOTAGE',
      rawSub: 'UNCURATED MULTI-CAM DUMP',
      rawDesc: 'Disjointed handheld angles, uncalibrated audio clipping, raw crowd noise',
      finalTitle: 'THE AFTERMOVIE EXPERIENCE',
      finalSub: 'HIGH-OCTANE RECAP WITH BASS SYNC',
      finalDesc: 'Speed-ramped edits, crowd emotion highlights, soundboard audio sync, festival energy',
      rawColor: '#3f3f46',
      finalColor: '#f43f5e',
    },
  ];

  for (const pair of pairs) {
    const svgRaw = `<svg width='1200' height='700' xmlns='http://www.w3.org/2000/svg'>
      <rect width='1200' height='700' fill='#15151c'/>
      <rect x='30' y='30' width='1140' height='640' fill='none' stroke='#ffffff' stroke-opacity='0.08' stroke-dasharray='6 6'/>
      
      <rect x='60' y='60' width='120' height='28' rx='4' fill='#ef4444' fill-opacity='0.15' stroke='#ef4444' stroke-opacity='0.4'/>
      <text x='120' y='79' font-family='monospace' font-size='12' font-weight='700' fill='#f87171' text-anchor='middle' letter-spacing='2'>[RAW INPUT]</text>

      <text x='60' y='220' font-family='sans-serif' font-size='42' font-weight='900' fill='#cbd5e1' letter-spacing='2'>${pair.rawTitle}</text>
      <text x='60' y='260' font-family='sans-serif' font-size='16' font-weight='600' fill='#94a3b8' letter-spacing='3'>${pair.rawSub}</text>
      <text x='60' y='310' font-family='sans-serif' font-size='16' font-weight='400' fill='#64748b'>${pair.rawDesc}</text>
      
      <path d='M60 520 Q 300 480, 600 500 T 1140 460' fill='none' stroke='#475569' stroke-width='4'/>
      <circle cx='600' cy='500' r='8' fill='#475569'/>

      <text x='60' y='620' font-family='monospace' font-size='13' fill='#64748b' letter-spacing='2'>NEXORA STUDIO // PIPELINE INPUT</text>
    </svg>`;

    const svgFinal = `<svg width='1200' height='700' xmlns='http://www.w3.org/2000/svg'>
      <defs>
        <radialGradient id='fgl-${pair.id}' cx='60%' cy='40%' r='70%'>
          <stop stop-color='${pair.finalColor}' stop-opacity='0.25'/>
          <stop offset='100%' stop-color='#08080c' stop-opacity='0'/>
        </radialGradient>
      </defs>
      <rect width='1200' height='700' fill='#0a0a0e'/>
      <rect width='1200' height='700' fill='url(#fgl-${pair.id})'/>
      <rect x='30' y='30' width='1140' height='640' fill='none' stroke='${pair.finalColor}' stroke-opacity='0.3'/>

      <rect x='60' y='60' width='140' height='28' rx='4' fill='#10b981' fill-opacity='0.15' stroke='#10b981' stroke-opacity='0.4'/>
      <text x='130' y='79' font-family='monospace' font-size='12' font-weight='700' fill='#34d399' text-anchor='middle' letter-spacing='2'>[FINAL MASTER]</text>

      <text x='60' y='220' font-family='sans-serif' font-size='42' font-weight='900' fill='#ffffff' letter-spacing='2'>${pair.finalTitle}</text>
      <text x='60' y='260' font-family='sans-serif' font-size='16' font-weight='600' fill='${pair.finalColor}' letter-spacing='3'>${pair.finalSub}</text>
      <text x='60' y='310' font-family='sans-serif' font-size='16' font-weight='400' fill='#cbd5e1'>${pair.finalDesc}</text>

      <path d='M60 540 Q 300 360, 600 420 T 1140 320' fill='none' stroke='${pair.finalColor}' stroke-width='5'/>
      <circle cx='600' cy='420' r='10' fill='${pair.finalColor}'/>

      <text x='60' y='620' font-family='monospace' font-size='13' fill='${pair.finalColor}' letter-spacing='2'>NEXORA STUDIO // SIGNATURE STANDARD</text>
    </svg>`;

    await sharp(Buffer.from(svgRaw)).webp({ quality: 92 }).toFile(`public/images/raw-final/${pair.id}-raw.webp`);
    await sharp(Buffer.from(svgFinal)).webp({ quality: 92 }).toFile(`public/images/raw-final/${pair.id}-final.webp`);
  }
  console.log('Raw-final assets generated.');
}

async function generateTeamAvatars() {
  ensureDir('public/team');
  const team = [
    { 
      name: 'abhijeet', 
      title: 'ABHIJEET', 
      role: 'DIGITAL LEAD', 
      badge: 'CO-FOUNDER // NEXORA STUDIO',
      color: '#38bdf8',
      roleSize: 13,
      roleSpacing: 3,
      svgShape: `<rect x='150' y='140' width='100' height='70' rx='8' fill='none' stroke='#38bdf8' stroke-width='4'/>
                 <line x1='170' y1='230' x2='230' y2='230' stroke='#38bdf8' stroke-width='4'/>
                 <line x1='200' y1='210' x2='200' y2='230' stroke='#38bdf8' stroke-width='4'/>
                 <polyline points='175,170 190,175 175,180' fill='none' stroke='#38bdf8' stroke-width='3'/>`
    },
    { 
      name: 'aryan', 
      title: 'ARYAN', 
      role: 'CLIENT &amp; EVENTS LEAD', 
      badge: 'CO-FOUNDER // NEXORA STUDIO',
      color: '#f59e0b',
      roleSize: 13,
      roleSpacing: 3,
      svgShape: `<circle cx='200' cy='160' r='30' fill='none' stroke='#f59e0b' stroke-width='4'/>
                 <path d='M160 230 C 160 200, 240 200, 240 230' fill='none' stroke='#f59e0b' stroke-width='4'/>`
    },
    { 
      name: 'shrushti', 
      title: 'SHRUSHTI', 
      role: 'EVENT MANAGER &amp; CHOREOGRAPHER', 
      badge: 'TEAM MEMBER // NEXORA STUDIO',
      color: '#ea580c',
      roleSize: 10.5,
      roleSpacing: 1.8,
      svgShape: `<circle cx='200' cy='180' r='52' fill='none' stroke='#ea580c' stroke-width='1.5' stroke-dasharray='4 6'/>
                 <path d='M162 206 C 176 160, 224 160, 238 206' fill='none' stroke='#ea580c' stroke-width='4' stroke-linecap='round'/>
                 <path d='M174 156 C 190 186, 210 186, 226 156' fill='none' stroke='#ea580c' stroke-width='3.5' stroke-linecap='round'/>
                 <circle cx='200' cy='144' r='8' fill='#ea580c'/>`
    },
  ];

  for (const t of team) {
    const svg = `<svg width='400' height='500' xmlns='http://www.w3.org/2000/svg'>
      <defs>
        <linearGradient id='bg-${t.name}' x1='0' y1='0' x2='400' y2='500' gradientUnits='userSpaceOnUse'>
          <stop stop-color='#13131a'/>
          <stop offset='1' stop-color='#08080a'/>
        </linearGradient>
      </defs>
      <rect width='400' height='500' fill='url(#bg-${t.name})'/>
      <rect x='15' y='15' width='370' height='470' fill='none' stroke='#ffffff' stroke-opacity='0.08'/>
      
      ${t.svgShape}

      <text x='200' y='320' font-family='sans-serif' font-size='26' font-weight='900' fill='#ffffff' text-anchor='middle' letter-spacing='3'>${t.title}</text>
      <text x='200' y='352' font-family='sans-serif' font-size='${t.roleSize}' font-weight='700' fill='${t.color}' text-anchor='middle' letter-spacing='${t.roleSpacing}'>${t.role}</text>
      <text x='200' y='440' font-family='sans-serif' font-size='11' font-weight='600' fill='#71717a' text-anchor='middle' letter-spacing='2'>${t.badge}</text>
    </svg>`;

    await sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(`public/team/${t.name}.webp`);
  }
  console.log('Team avatars generated.');
}

async function run() {
  await generateProjectAssets();
  await generateShowreelPoster();
  await generateRawFinalAssets();
  await generateTeamAvatars();
  console.log('All media placeholder assets ready!');
}

run();
