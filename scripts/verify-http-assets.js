const http = require('http');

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

const allUrls = [...preWedding, ...marbat, ...ganesh, ...shoots];

async function checkUrl(url) {
  return new Promise((resolve) => {
    const req = http.request(
      {
        hostname: 'localhost',
        port: 3000,
        path: url,
        method: 'HEAD',
      },
      (res) => {
        resolve({ url, status: res.statusCode });
      }
    );
    req.on('error', (err) => {
      resolve({ url, status: 'ERROR', error: err.message });
    });
    req.end();
  });
}

async function run() {
  console.log(`Pinging HTTP HEAD for ${allUrls.length} assets on http://localhost:3000...`);
  const results = await Promise.all(allUrls.map(checkUrl));
  const failed = results.filter((r) => r.status !== 200);

  if (failed.length === 0) {
    console.log(`ALL 61 ASSETS RETURNED HTTP 200 OK! Perfect delivery.`);
  } else {
    console.error(`FAILED: ${failed.length} assets did not return HTTP 200 OK:`, failed);
    process.exit(1);
  }
}

run();
