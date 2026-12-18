import fs from 'fs';
import path from 'path';

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

// 1. Sync PRE WEDDING SHOOTS
const preWeddingSrc = 'PRE WEDDING SHOOTS';
const preWeddingDest = 'public/photography/pre-wedding';
ensureDir(preWeddingDest);

const preWeddingFiles = fs.readdirSync(preWeddingSrc).filter(f => f.toLowerCase().endsWith('.jpeg') || f.toLowerCase().endsWith('.jpg')).sort();
const preWeddingList = [];

preWeddingFiles.forEach((f, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  const targetName = `pre-wedding-${num}.jpg`;
  const srcPath = path.join(preWeddingSrc, f);
  const destPath = path.join(preWeddingDest, targetName);
  fs.copyFileSync(srcPath, destPath);
  preWeddingList.push({
    original: f,
    fileName: targetName,
    publicUrl: `/photography/pre-wedding/${targetName}`
  });
});
console.log(`Copied ${preWeddingList.length} pre-wedding photos to ${preWeddingDest}`);

// 2. Sync RANDOM CLICKS
const randomClicksSrc = 'RANDOM CLICKS';
const randomClicksDest = 'public/photography/random-clicks';
ensureDir(randomClicksDest);

const randomClicksFiles = fs.readdirSync(randomClicksSrc).filter(f => f.toLowerCase().endsWith('.jpeg') || f.toLowerCase().endsWith('.jpg')).sort();
const randomClicksList = [];

randomClicksFiles.forEach((f, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  // First 11 are Ganesh Utsav (11.44.52 PM to 11.45.50 PM)
  // Remaining 19 are Marbat Festival (11.45.52 PM to 11.46.15 PM)
  const isGanesh = idx < 11;
  const subCategory = isGanesh ? 'ganesh-utsav' : 'marbat-festival';
  const subNum = isGanesh ? String(idx + 1).padStart(2, '0') : String(idx - 10).padStart(2, '0');
  const targetName = `${subCategory}-${subNum}.jpg`;
  
  const srcPath = path.join(randomClicksSrc, f);
  const destPath = path.join(randomClicksDest, targetName);
  fs.copyFileSync(srcPath, destPath);
  randomClicksList.push({
    original: f,
    fileName: targetName,
    subCategory,
    publicUrl: `/photography/random-clicks/${targetName}`
  });
});
console.log(`Copied ${randomClicksList.length} random-clicks photos to ${randomClicksDest}`);

// 3. Sync SHOOTS videos
const shootsSrc = 'SHOOTS';
const shootsDest = 'public/shoots';
ensureDir(shootsDest);

const shootsFiles = fs.readdirSync(shootsSrc).filter(f => f.toLowerCase().endsWith('.mp4')).sort();
const shootsList = [];

shootsFiles.forEach((f, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  const targetName = `production-shoot-${num}.mp4`;
  const srcPath = path.join(shootsSrc, f);
  const destPath = path.join(shootsDest, targetName);
  fs.copyFileSync(srcPath, destPath);
  shootsList.push({
    original: f,
    fileName: targetName,
    publicUrl: `/shoots/${targetName}`
  });
});
console.log(`Copied ${shootsList.length} shoots videos to ${shootsDest}`);

// 4. Save media inventory
const inventory = {
  preWedding: preWeddingList,
  randomClicks: randomClicksList,
  shoots: shootsList
};
fs.writeFileSync('scripts/media-inventory.json', JSON.stringify(inventory, null, 2));
console.log('Media inventory saved to scripts/media-inventory.json');
