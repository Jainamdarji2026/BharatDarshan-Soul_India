const path = require('path');
const fs = require('fs');
const { validateData, writeDataFile } = require('./validator');
const { ensureLocalImage } = require('./downloader');
const { generateDataset } = require('./generateData');

async function main() {
  const dataPath = path.join(__dirname, '..', 'data', 'maharashtra-tourism.json');
  const imageDir = path.join(__dirname, '..', 'assets', 'images');
  fs.mkdirSync(imageDir, { recursive: true });

  const rawData = generateDataset();
  const normalizedData = validateData(rawData);

  for (const item of normalizedData) {
    try {
      await ensureLocalImage(item, imageDir);
    } catch (error) {
      console.warn(`Unable to download image for ${item.name}: ${error.message}`);
    }
  }

  writeDataFile(dataPath, normalizedData);
  console.log(`Validated and prepared ${normalizedData.length} Maharashtra destinations.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
