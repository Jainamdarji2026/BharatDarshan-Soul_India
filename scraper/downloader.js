const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

function downloadImage(url, destinationPath) {
  return new Promise((resolve) => {
    const client = url.startsWith('https') ? https : http;
    client.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        resolve(downloadImage(response.headers.location, destinationPath));
        return;
      }
      if (response.statusCode !== 200) {
        resolve(false);
        return;
      }
      const file = fs.createWriteStream(destinationPath);
      response.pipe(file);
      file.on('finish', () => file.close(() => resolve(true)));
      file.on('error', () => resolve(false));
    }).on('error', () => resolve(false));
  });
}

async function ensureLocalImage(item, imageDir) {
  const extension = path.extname(item.imageFilename || 'image.jpg') || '.jpg';
  const filename = `${item.id || 'destination'}${extension}`;
  const destinationPath = path.join(imageDir, filename);
  const downloaded = await downloadImage(item.imageUrl, destinationPath);
  if (downloaded) {
    item.imageFilename = filename;
    item.imageUrl = `/assets/images/${filename}`;
  }
  return item;
}

module.exports = { downloadImage, ensureLocalImage };
