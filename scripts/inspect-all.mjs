import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function inspectFolder(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (entry.isFile()) {
      const fullPath = path.join(dir, entry.name);
      const stat = fs.statSync(fullPath);
      let meta = null;
      if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) {
        try {
          const img = sharp(fullPath);
          const m = await img.metadata();
          meta = { width: m.width, height: m.height, format: m.format };
        } catch (e) {
          meta = { error: e.message };
        }
      }
      results.push({ name: entry.name, size: stat.size, meta });
    }
  }
  return results;
}

async function main() {
  console.log('=== INSPECTION REPORT ===');
  
  const preWedding = await inspectFolder('PRE WEDDING SHOOTS');
  console.log(`PRE WEDDING SHOOTS: ${preWedding.length} files`);
  
  const randomClicks = await inspectFolder('RANDOM CLICKS');
  console.log(`RANDOM CLICKS: ${randomClicks.length} files`);
  
  const shoots = await inspectFolder('SHOOTS');
  console.log(`SHOOTS: ${shoots.length} files`);
  
  const videoProjects = await inspectFolder('VIDEO PROJECTS');
  console.log(`VIDEO PROJECTS: ${videoProjects.length} files`);
  
  // Website projects
  const webDir = 'WEBSITE PROJECTS';
  const webProjects = [];
  if (fs.existsSync(webDir)) {
    const subs = fs.readdirSync(webDir, { withFileTypes: true }).filter(e => e.isDirectory());
    for (const sub of subs) {
      const subPath = path.join(webDir, sub.name);
      const pkgPath = fs.existsSync(path.join(subPath, 'package.json')) 
        ? path.join(subPath, 'package.json')
        : fs.existsSync(path.join(subPath, 'frontend', 'package.json'))
        ? path.join(subPath, 'frontend', 'package.json')
        : null;
      let pkgInfo = null;
      if (pkgPath) {
        try {
          const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
          pkgInfo = { name: pkg.name, dependencies: Object.keys(pkg.dependencies || {}) };
        } catch (e) {}
      }
      
      // Look for screenshots/images
      function findImages(d, maxDepth = 3, depth = 0) {
        if (depth > maxDepth || !fs.existsSync(d)) return [];
        let imgs = [];
        for (const item of fs.readdirSync(d, { withFileTypes: true })) {
          if (item.name === 'node_modules' || item.name === '.git' || item.name === '.next') continue;
          const full = path.join(d, item.name);
          if (item.isDirectory()) {
            imgs = imgs.concat(findImages(full, maxDepth, depth + 1));
          } else if (/\.(jpe?g|png|webp|svg|mp4)$/i.test(item.name)) {
            imgs.push(path.relative(subPath, full));
          }
        }
        return imgs;
      }

      webProjects.push({
        folder: sub.name,
        pkgInfo,
        mediaFiles: findImages(subPath)
      });
    }
  }

  const report = {
    preWedding: { count: preWedding.length, files: preWedding },
    randomClicks: { count: randomClicks.length, files: randomClicks },
    shoots: { count: shoots.length, files: shoots },
    videoProjects: { count: videoProjects.length, files: videoProjects },
    webProjects
  };

  fs.writeFileSync('scripts/inspection-results.json', JSON.stringify(report, null, 2));
  console.log('Saved inspection results to scripts/inspection-results.json');
}

main().catch(console.error);
