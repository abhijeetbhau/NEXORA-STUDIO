const fs = require('fs');
const path = require('path');

const preWedding = Array.from({ length: 27 }, (_, i) => 
  `/photography/pre-wedding/pre-wedding-${String(i + 1).padStart(2, '0')}.jpg`
);

const marbat = Array.from({ length: 19 }, (_, i) => 
  `/photography/random-clicks/marbat-festival-${String(i + 1).padStart(2, '0')}.jpg`
);

const ganesh = Array.from({ length: 11 }, (_, i) => 
  `/photography/random-clicks/ganesh-utsav-${String(i + 1).padStart(2, '0')}.jpg`
);

const shoots = Array.from({ length: 4 }, (_, i) => 
  `/shoots/production-shoot-${String(i + 1).padStart(2, '0')}.mp4`
);

const allMedia = [...preWedding, ...marbat, ...ganesh, ...shoots];
let missing = 0;
let totalBytes = 0;

console.log(`Checking ${allMedia.length} total media paths in public directory...`);

allMedia.forEach(rel => {
  const fullPath = path.join(process.cwd(), 'public', rel);
  if (!fs.existsSync(fullPath)) {
    console.error('MISSING FILE:', rel);
    missing++;
  } else {
    const size = fs.statSync(fullPath).size;
    if (size === 0) {
      console.error('ZERO BYTES:', rel);
      missing++;
    } else {
      totalBytes += size;
    }
  }
});

if (missing === 0) {
  console.log(`\nVERIFICATION PASSED: All ${allMedia.length} media paths exist with valid data.`);
  console.log(`Total Media Size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`- Pre-Wedding: ${preWedding.length} images`);
  console.log(`- Random Clicks (Marbat Festival): ${marbat.length} images`);
  console.log(`- Random Clicks (Ganesh Utsav): ${ganesh.length} images`);
  console.log(`- Production Shoots: ${shoots.length} videos\n`);
  process.exit(0);
} else {
  console.error(`\nVERIFICATION FAILED: ${missing} files missing or empty.`);
  process.exit(1);
}
