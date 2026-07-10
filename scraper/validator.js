const fs = require('fs');
const path = require('path');

const CATEGORY_MAP = {
  fort: 'Fort',
  forts: 'Fort',
  temple: 'Temple',
  temples: 'Temple',
  beach: 'Beach',
  beaches: 'Beach',
  waterfall: 'Waterfall',
  waterfalls: 'Waterfall',
  'hill station': 'Hill Station',
  'hill stations': 'Hill Station',
  wildlife: 'Wildlife',
  heritage: 'Heritage',
  adventure: 'Adventure',
  food: 'Food',
  festival: 'Festival',
  festivals: 'Festival'
};

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function normalizeDistrict(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeCategory(value) {
  const normalized = String(value || '').trim().toLowerCase();
  return CATEGORY_MAP[normalized] || value;
}

function validateData(items) {
  const seen = new Set();
  const uniqueItems = [];

  for (const item of items || []) {
    const name = String(item.name || '').trim();
    if (!name || seen.has(name)) continue;
    seen.add(name);

    const normalizedItem = {
      ...item,
      id: item.id || slugify(name),
      name,
      category: normalizeCategory(item.category),
      district: normalizeDistrict(item.district),
      imageFilename: item.imageFilename || `${slugify(name)}.jpg`,
      GoogleMapsLink: item.googleMapsLink || item.GoogleMapsLink || ''
    };

    if (!normalizedItem.imageUrl) {
      normalizedItem.imageUrl = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80';
    }

    normalizedItem.famousFood = Array.isArray(normalizedItem.famousFood) ? normalizedItem.famousFood : [normalizedItem.famousFood || 'Local cuisine'];
    normalizedItem.activities = Array.isArray(normalizedItem.activities) ? normalizedItem.activities : [normalizedItem.activities || 'Explore'];
    normalizedItem.nearbyAttractions = Array.isArray(normalizedItem.nearbyAttractions) ? normalizedItem.nearbyAttractions : [normalizedItem.nearbyAttractions || 'Nearby landmark'];
    normalizedItem.description = normalizedItem.description || 'A remarkable destination in Maharashtra.';
    normalizedItem.history = normalizedItem.history || 'A place of historical and cultural importance.';
    normalizedItem.timings = normalizedItem.timings || 'Open throughout the day';
    normalizedItem.entryFee = normalizedItem.entryFee || 'Varies';
    normalizedItem.famousFor = normalizedItem.famousFor || 'Scenic beauty and cultural value';
    normalizedItem.festival = normalizedItem.festival || 'Local celebration';
    normalizedItem.bestTime = normalizedItem.bestTime || 'Year-round';
    normalizedItem.googleMapsLink = normalizedItem.googleMapsLink || normalizedItem.GoogleMapsLink || 'https://maps.google.com';
    normalizedItem.imageFilename = normalizedItem.imageFilename.replace(/\s+/g, '_');

    uniqueItems.push(normalizedItem);
  }

  return uniqueItems;
}

function readDataFile(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeDataFile(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = { validateData, readDataFile, writeDataFile, slugify };
