const state = {
  destinations: [],
  favorites: JSON.parse(localStorage.getItem('favorites') || '[]')
};

const formatEntryFee = (entryFee) => entryFee || 'Varies';

async function loadData() {
  const response = await fetch('/data/maharashtra-tourism.json');
  const data = await response.json();
  state.destinations = data;
  renderHome();
  renderDestinations();
  renderCategories();
  renderDistricts();
  renderFavorites();
  renderDetail();
}

function getCategoryCount() {
  return new Set(state.destinations.map(d => d.category)).size;
}

function getDistrictCount() {
  return new Set(state.destinations.map(d => d.district)).size;
}

function renderHome() {
  const featured = document.getElementById('featuredPlaces');
  if (!featured) return;
  featured.innerHTML = state.destinations.slice(0, 8).map(cardTemplate).join('');
  const destCount = document.getElementById('destinationsCount');
  if (destCount) destCount.textContent = state.destinations.length;
  const distCount = document.getElementById('districtsCount');
  if (distCount) distCount.textContent = getDistrictCount();
  const catCount = document.getElementById('categoriesCount');
  if (catCount) catCount.textContent = getCategoryCount();
  const foodCount = document.getElementById('foodCount');
  if (foodCount) foodCount.textContent = state.destinations.filter(d => d.category === 'Food').length;
  setupSearch();
  setupTheme();
  setupMap();
}

function renderDestinations() {
  const grid = document.getElementById('destinationsGrid');
  const searchInput = document.getElementById('destinationSearch');
  const categoryFilter = document.getElementById('categoryFilter');
  const districtFilter = document.getElementById('districtFilter');
  if (!grid) return;

  const categories = [...new Set(state.destinations.map(d => d.category))].sort();
  categoryFilter.innerHTML = '<option value="">All Categories</option>' + categories.map(c => `<option value="${c}">${c}</option>`).join('');
  const districts = [...new Set(state.destinations.map(d => d.district))].sort();
  districtFilter.innerHTML = '<option value="">All Districts</option>' + districts.map(d => `<option value="${d}">${d}</option>`).join('');

  const filterAndRender = () => {
    const query = searchInput.value.toLowerCase();
    const filtered = state.destinations.filter(destination => {
      const matchesQuery = [destination.name, destination.district, destination.category, destination.festival, destination.famousFood.join(' '), destination.activities.join(' ')].join(' ').toLowerCase().includes(query);
      const matchesCategory = !categoryFilter.value || destination.category === categoryFilter.value;
      const matchesDistrict = !districtFilter.value || destination.district === districtFilter.value;
      return matchesQuery && matchesCategory && matchesDistrict;
    });
    grid.innerHTML = filtered.map(cardTemplate).join('');
  };

  searchInput.addEventListener('input', filterAndRender);
  categoryFilter.addEventListener('change', filterAndRender);
  districtFilter.addEventListener('change', filterAndRender);
  filterAndRender();
}

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  const categories = [...new Set(state.destinations.map(d => d.category))].sort();
  grid.innerHTML = categories.map(category => `<article class="card"><h3>${category}</h3><p>${state.destinations.filter(d => d.category === category).length} destinations</p><a class="btn btn-primary" href="/destinations.html">View ${category}</a></article>`).join('');
}

function renderDistricts() {
  const grid = document.getElementById('districtsGrid');
  if (!grid) return;
  const districts = [...new Set(state.destinations.map(d => d.district))].sort();
  grid.innerHTML = districts.map(district => `<article class="card"><h3>${district}</h3><p>${state.destinations.filter(d => d.district === district).length} attractions</p><a class="btn btn-primary" href="/destinations.html">Explore</a></article>`).join('');
}

function renderFavorites() {
  const list = document.getElementById('favoritesList');
  if (!list) return;
  if (!state.favorites.length) {
    list.innerHTML = '<p>No favorites yet. Save a destination to see it here.</p>';
    return;
  }
  const favorites = state.destinations.filter(d => state.favorites.includes(d.id));
  list.innerHTML = favorites.map(cardTemplate).join('');
}

function renderDetail() {
  const detail = document.getElementById('destinationDetail');
  if (!detail) return;
  const params = new URLSearchParams(window.location.search);
  const pathSlug = window.location.pathname.split('/').filter(Boolean).pop();
  const slug = params.get('slug') || pathSlug || '';
  const destination = state.destinations.find(d => d.id === slug);
  if (!destination) {
    detail.innerHTML = '<p>Destination not found.</p>';
    return;
  }
  detail.innerHTML = `
    <article class="detail-card">
      <img src="${getImageSrc(destination)}" alt="${destination.name}" />
      <h2>${destination.name}</h2>
      <p class="meta">${destination.category} • ${destination.district}</p>
      <p>${destination.description}</p>
      <div class="badges">${destination.activities.map(a => `<span class="badge">${a}</span>`).join('')}</div>
      <p><strong>History:</strong> ${destination.history}</p>
      <p><strong>Timings:</strong> ${destination.timings}</p>
      <p><strong>Entry Fee:</strong> ${formatEntryFee(destination.entryFee)}</p>
      <p><strong>Famous For:</strong> ${destination.famousFor}</p>
      <p><strong>Nearby Attractions:</strong> ${destination.nearbyAttractions.join(', ')}</p>
      <p><strong>Best Time:</strong> ${destination.bestTime}</p>
      <p><strong>Festival:</strong> ${destination.festival}</p>
      <a class="btn btn-primary" href="${destination.googleMapsLink}" target="_blank">Open in Google Maps</a>
      <button class="btn btn-secondary" onclick="toggleFavorite('${destination.id}')">${state.favorites.includes(destination.id) ? 'Remove Favorite' : 'Save Favorite'}</button>
    </article>
  `;
}

function getImageSrc(destination) {
  if (!destination) return '';
  if (destination.imageFilename) {
    const p = `/assets/images/${destination.imageFilename}`;
    return encodeURI(p);
  }
  return destination.imageUrl || '';
}

function setupSearch() {
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  if (!input || !results) return;
  input.addEventListener('input', () => {
    const query = input.value.toLowerCase();
    if (!query) { results.innerHTML = ''; return; }
    const filtered = state.destinations.filter(destination => [destination.name, destination.district, destination.category, destination.festival, destination.famousFood.join(' '), destination.activities.join(' ')].join(' ').toLowerCase().includes(query)).slice(0, 6);
    results.innerHTML = filtered.map(item => `<a class="search-result" href="/destination/${item.id}">${item.name} • ${item.district}</a>`).join('');
  });
}

function setupTheme() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-theme', savedTheme);
  toggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    toggle.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

function setupMap() {
  const mapView = document.getElementById('mapView');
  if (!mapView || typeof L === 'undefined') return;
  mapView.innerHTML = '';
  const map = L.map(mapView).setView([19.7515, 75.7139], 6);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  state.destinations.forEach(destination => {
    const marker = L.marker([destination.latitude, destination.longitude]).addTo(map);
    marker.bindPopup(`<strong>${destination.name}</strong><br>${destination.category}<br><a href="/destination/${destination.id}">View details</a>`);
  });
}

function cardTemplate(destination) {
  return `
    <article class="card">
      <img src="${getImageSrc(destination)}" alt="${destination.name}" />
      <h3>${destination.name}</h3>
      <p class="meta">${destination.category} • ${destination.district}</p>
      <p>${destination.description.slice(0, 110)}...</p>
      <div class="badges">
        <span class="badge">${destination.festival}</span>
        <span class="badge">${destination.bestTime}</span>
      </div>
      <div class="hero-actions" style="margin-top: 0.8rem;">
        <a class="btn btn-primary" href="/destination/${destination.id}">View Details</a>
        <button class="btn btn-secondary" onclick="toggleFavorite('${destination.id}')">★</button>
      </div>
    </article>
  `;
}

function toggleFavorite(id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(item => item !== id);
  } else {
    state.favorites.push(id);
  }
  localStorage.setItem('favorites', JSON.stringify(state.favorites));
  renderFavorites();
  renderDetail();
}

window.addEventListener('DOMContentLoaded', loadData);
