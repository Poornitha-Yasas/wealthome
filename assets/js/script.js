'use strict';

/**
 * Wealthome — Interactive Luxury Real Estate Web App
 * Author: Poornitha Yasas
 */

const STORAGE_KEY = 'wealthome_saved_properties_v1';

const PROPERTIES = [
  {
    id: 1,
    title: 'COVA Coastal Residence',
    price: 1285000,
    intent: 'buy',
    category: 'villa',
    badge: 'New',
    badgeClass: 'badge-new',
    address: '1901 Thornridge Cir, Kailua, Hawaii 96734',
    beds: 4,
    baths: 3,
    sqft: 2840,
    garage: 2,
    yearBuilt: 2023,
    image: './assets/images/property-1.jpg',
    description:
      'Sun-drenched contemporary villa featuring floor-to-ceiling pocket glass doors, white oak millwork, and a heated saltwater plunge pool framed by tropical palms.',
    amenities: ['Saltwater Pool', 'Chef Kitchen', 'Smart Climate', 'Solar Roof', 'Ocean Breeze Terrace'],
  },
  {
    id: 2,
    title: 'Westheimer Modern Estate',
    price: 1640000,
    intent: 'buy',
    category: 'house',
    badge: 'Featured',
    badgeClass: '',
    address: '2972 Westheimer Rd, Hinsdale, Illinois 60521',
    beds: 5,
    baths: 4,
    sqft: 3620,
    garage: 3,
    yearBuilt: 2022,
    image: './assets/images/property-2.jpg',
    description:
      'Architectural stone-and-cedar family estate set on a quiet tree-lined lot with a double-height great room, private study, and landscaped courtyard.',
    amenities: ['Home Office', 'Wine Cellar', 'Radiant Floors', '3-Car Garage', 'Outdoor Kitchen'],
  },
  {
    id: 3,
    title: 'Thornridge Park Townhome',
    price: 4650,
    intent: 'rent',
    category: 'townhome',
    badge: 'For Rent',
    badgeClass: 'badge-rent',
    address: '2118 Thornridge Cir, Westport, Connecticut 06880',
    beds: 3,
    baths: 3,
    sqft: 2180,
    garage: 2,
    yearBuilt: 2021,
    image: './assets/images/property-3.jpg',
    description:
      'Refined three-story townhome offering private elevator access, herringbone hardwood floors, and a rooftop lounge overlooking the neighborhood green.',
    amenities: ['Private Elevator', 'Rooftop Deck', 'EV Charger', 'Concierge Package Room', 'Pet Friendly'],
  },
  {
    id: 4,
    title: 'Parker Ridge Pavilion',
    price: 975000,
    intent: 'buy',
    category: 'bungalow',
    badge: 'New',
    badgeClass: 'badge-new',
    address: '4140 Parker Rd, Santa Fe, New Mexico 87501',
    beds: 4,
    baths: 3,
    sqft: 2490,
    garage: 2,
    yearBuilt: 2024,
    image: './assets/images/property-4.jpg',
    description:
      'Warm desert-modern bungalow crafted with hand-troweled plaster, exposed Douglas fir beams, and panoramic sunset views over the Sangre de Cristo foothills.',
    amenities: ['Mountain Views', 'Courtyard Firepit', 'Guest Casita', 'Custom Millwork', 'Zero-Scaped Garden'],
  },
  {
    id: 5,
    title: 'Ash Drive Grand Villa',
    price: 2350000,
    intent: 'sell',
    category: 'villa',
    badge: 'Sold',
    badgeClass: 'badge-sold',
    address: '2715 Ash Dr, Carmel-by-the-Sea, California 93921',
    beds: 6,
    baths: 5,
    sqft: 4480,
    garage: 3,
    yearBuilt: 2020,
    image: './assets/images/property-5.jpg',
    description:
      'Sold 8% above asking in 11 days. A bespoke coastal compound with museum-grade lighting, private wellness spa, and seamless indoor-outdoor entertaining.',
    amenities: ['Private Spa & Sauna', 'Cinema Room', 'Infinity Edge Pool', 'Gated Entry', 'Guest Wing'],
  },
  {
    id: 6,
    title: 'Gray Street Sky Loft',
    price: 3850,
    intent: 'rent',
    category: 'loft',
    badge: 'For Rent',
    badgeClass: 'badge-rent',
    address: '3517 W. Gray St, Philadelphia, Pennsylvania 19103',
    beds: 2,
    baths: 2,
    sqft: 1680,
    garage: 1,
    yearBuilt: 2019,
    image: './assets/images/property-6.jpg',
    description:
      'Industrial-luxury corner loft with 14-foot timber ceilings, arched steel windows, and a bespoke marble waterfall island in the heart of Center City.',
    amenities: ['14ft Ceilings', '24/7 Doorman', 'Fitness Studio', 'Private Balcony', 'Fiber Ready'],
  },
  {
    id: 7,
    title: 'Preston Harbor Residence',
    price: 1120000,
    intent: 'buy',
    category: 'house',
    badge: 'Featured',
    badgeClass: '',
    address: '8502 Preston Rd, Camden, Maine 04843',
    beds: 4,
    baths: 3,
    sqft: 2760,
    garage: 2,
    yearBuilt: 2021,
    image: './assets/images/property-7.jpg',
    description:
      'Shingled coastal classic reimagined for contemporary living with a wrap-around cedar porch, sunlit conservatory, and private walking path to the harbor.',
    amenities: ['Harbor Access', 'Sunroom Conservatory', 'Wood-Burning Hearth', 'Cedar Deck', 'Mudroom'],
  },
  {
    id: 8,
    title: 'Washington Ave Penthouse',
    price: 890000,
    intent: 'sell',
    category: 'apartment',
    badge: 'Sold',
    badgeClass: 'badge-sold',
    address: '4517 Washington Ave, Lexington, Kentucky 40507',
    beds: 3,
    baths: 2,
    sqft: 1920,
    garage: 2,
    yearBuilt: 2022,
    image: './assets/images/property-8.jpg',
    description:
      'Sold in 9 days through Wealthome Private Advisory. Full-floor luxury residence featuring acoustic glazing, custom Italian cabinetry, and wrap-around skyline terrace.',
    amenities: ['Skyline Terrace', 'Private Lift Lobby', 'Italian Cabinetry', 'Valet Parking', 'Smart Lighting'],
  },
];

const STORIES = {
  1: {
    name: 'Chris Traeger',
    location: 'Purchased in Kailua, HI',
    image: './assets/images/story-1.jpg',
    avatar: './assets/images/story-avatar-1.jpg',
    quote:
      '“Wealthome turned what is usually a stressful search into an effortless experience. Their advisor knew the exact architectural details we wanted before we even articulated them.”',
  },
  2: {
    name: 'Duke Silver',
    location: 'Purchased in Hinsdale, IL',
    image: './assets/images/story-2.jpg',
    avatar: './assets/images/story-avatar-2.jpg',
    quote:
      '“From private twilight viewings to negotiating structural credits and connecting us with their renovation studio, every step felt transparent and calm.”',
  },
  3: {
    name: 'Tsukasa Aoi',
    location: 'Leased in Westport, CT',
    image: './assets/images/story-3.jpg',
    avatar: './assets/images/story-avatar-3.jpg',
    quote:
      '“Relocating across the country was daunting, but the live architectural walkthroughs and neighborhood briefs helped us sign with complete confidence.”',
  },
  4: {
    name: 'Freida Varnes',
    location: 'Sold & Upgraded in Santa Fe, NM',
    image: './assets/images/story-4.jpg',
    avatar: './assets/images/story-avatar-4.jpg',
    quote:
      '“Wealthome staged and photographed our home with editorial precision. We received three strong offers in the first weekend and closed ahead of schedule.”',
  },
  5: {
    name: 'Carl Lorthner',
    location: 'Restored Historic Home in Camden, ME',
    image: './assets/images/story-5.jpg',
    avatar: './assets/images/story-avatar-5.jpg',
    quote:
      '“Their heritage restoration team preserved every inch of our 1920s millwork while seamlessly hiding modern geothermal climate control behind the walls.”',
  },
  6: {
    name: 'Marci Senter',
    location: 'Purchased in Lexington, KY',
    image: './assets/images/story-6.jpg',
    avatar: './assets/images/story-avatar-6.jpg',
    quote:
      '“The interactive mortgage estimates and clear inspection reports made comparing shortlisted homes simple. We found our forever residence in three weeks.”',
  },
};

const TOUR_CHAPTERS = [
  {
    title: 'Grand Arrival & Courtyard',
    subtitle: '0:00 — Exterior & Entry',
    description:
      'Double-height cedar soffits, limestone walkways, and seamless indoor-outdoor glass walls welcoming natural morning light.',
    image: './assets/images/video-card.jpg',
  },
  {
    title: 'Contemporary Renovation Studio',
    subtitle: '0:45 — Living & Smart Systems',
    description:
      'Integrated lighting scenes, acoustic oak paneling, and curated landscape sightlines engineered for effortless everyday living.',
    image: './assets/images/feature-banner-1.jpg',
  },
  {
    title: 'Historic Millwork & Craft',
    subtitle: '1:30 — Heritage Preservation',
    description:
      'Period-authentic stonework and bespoke joinery paired with discreet modern climate systems for timeless comfort.',
    image: './assets/images/feature-banner-2.jpg',
  },
  {
    title: 'Waterfront Sunset Terrace',
    subtitle: '2:15 — Outdoor Living',
    description:
      'Heated saltwater pool deck, sunken fire lounge, and unobstructed horizon views designed for year-round entertaining.',
    image: './assets/images/property-5.jpg',
  },
];

/*-----------------------------------*\
  #STATE
\*-----------------------------------*/

const state = {
  intent: 'all',
  category: 'any',
  location: '',
  sort: 'featured',
  favorites: loadFavorites(),
  activePropertyId: null,
  tourIndex: 0,
  tourPlaying: true,
  tourTimer: null,
};

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'number') : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.favorites));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

/*-----------------------------------*\
  #UTILITIES
\*-----------------------------------*/

function formatPrice(property) {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price);
  return property.intent === 'rent' ? `${formatted}/mo` : formatted;
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="material-symbols-rounded" aria-hidden="true">check_circle</span>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  window.setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 200ms ease, transform 200ms ease';
    window.setTimeout(() => toast.remove(), 220);
  }, 3000);
}

/*-----------------------------------*\
  #HEADER & NAVIGATION
\*-----------------------------------*/

const header = document.querySelector('[data-header]');
const navbar = document.querySelector('[data-navbar]');
const navToggler = document.querySelector('[data-nav-toggler]');

function updateHeaderScroll() {
  if (!header) return;
  header.classList.toggle('active', window.scrollY > 40);
}

window.addEventListener('scroll', updateHeaderScroll, { passive: true });
updateHeaderScroll();

if (navToggler && navbar) {
  navToggler.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('active');
    navToggler.classList.toggle('active', isOpen);
    navToggler.setAttribute('aria-expanded', String(isOpen));
  });
}

function closeMobileNav() {
  if (!navbar || !navToggler) return;
  navbar.classList.remove('active');
  navToggler.classList.remove('active');
  navToggler.setAttribute('aria-expanded', 'false');
}

document.querySelectorAll('[data-nav-link]').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('[data-nav-link]').forEach((el) => el.classList.remove('active'));
    link.classList.add('active');
    closeMobileNav();
  });
});

document.querySelectorAll('[data-nav-intent]').forEach((link) => {
  link.addEventListener('click', () => {
    const intent = link.getAttribute('data-nav-intent') || 'all';
    setIntentFilter(intent);
    closeMobileNav();
  });
});

/*-----------------------------------*\
  #FILTERING & RENDERING PROPERTIES
\*-----------------------------------*/

const searchForm = document.getElementById('hero-search-form');
const searchIntentSelect = document.getElementById('search-intent');
const searchCategorySelect = document.getElementById('search-category');
const searchLocationInput = document.getElementById('search-location');
const propertyListEl = document.getElementById('property-list');
const emptyStateEl = document.getElementById('property-empty-state');
const resultsCountEl = document.getElementById('results-count');
const sortSelect = document.getElementById('property-sort');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const emptyResetBtn = document.getElementById('empty-reset-btn');
const intentTabs = document.querySelectorAll('[data-intent-tab]');

function setIntentFilter(intent) {
  state.intent = intent;
  if (searchIntentSelect) searchIntentSelect.value = intent;
  intentTabs.forEach((tab) => {
    const active = tab.getAttribute('data-intent-tab') === intent;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  renderProperties();
}

function resetAllFilters() {
  state.intent = 'all';
  state.category = 'any';
  state.location = '';
  state.sort = 'featured';

  if (searchIntentSelect) searchIntentSelect.value = 'all';
  if (searchCategorySelect) searchCategorySelect.value = 'any';
  if (searchLocationInput) searchLocationInput.value = '';
  if (sortSelect) sortSelect.value = 'featured';

  intentTabs.forEach((tab) => {
    const active = tab.getAttribute('data-intent-tab') === 'all';
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  renderProperties();
}

function getFilteredProperties() {
  const query = state.location.trim().toLowerCase();

  let filtered = PROPERTIES.filter((item) => {
    if (state.intent !== 'all' && item.intent !== state.intent) return false;
    if (state.category !== 'any' && item.category !== state.category) return false;
    if (query) {
      const haystack = `${item.title} ${item.address} ${item.category} ${item.description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (state.sort === 'sqft-desc') {
    filtered = [...filtered].sort((a, b) => b.sqft - a.sqft);
  }

  return filtered;
}

function renderProperties() {
  if (!propertyListEl) return;
  const items = getFilteredProperties();
  const hasActiveFilters =
    state.intent !== 'all' || state.category !== 'any' || state.location.trim() !== '' || state.sort !== 'featured';

  if (resetFiltersBtn) resetFiltersBtn.hidden = !hasActiveFilters;
  if (resultsCountEl) {
    resultsCountEl.textContent = `Showing ${items.length} ${items.length === 1 ? 'property' : 'properties'}`;
  }

  if (items.length === 0) {
    propertyListEl.innerHTML = '';
    if (emptyStateEl) emptyStateEl.hidden = false;
    return;
  }

  if (emptyStateEl) emptyStateEl.hidden = true;

  propertyListEl.innerHTML = items
    .map((property) => {
      const isFav = state.favorites.includes(property.id);
      return `
        <article class="card" data-property-id="${property.id}">
          <div class="card-banner" data-open-detail="${property.id}">
            <figure class="img-holder" style="--width: 585; --height: 390;">
              <img src="${property.image}" width="585" height="390" loading="lazy" alt="${property.title}" class="img-cover">
            </figure>

            ${property.badge ? `<span class="badge ${property.badgeClass} label-medium">${property.badge}</span>` : ''}

            <button
              type="button"
              class="icon-btn fav-btn ${isFav ? 'active' : ''}"
              aria-label="${isFav ? 'Remove from saved properties' : 'Save property'}"
              aria-pressed="${isFav}"
              data-fav-toggle="${property.id}"
            >
              <span class="material-symbols-rounded" aria-hidden="true">favorite</span>
            </button>
          </div>

          <div class="card-content">
            <div class="card-price-row">
              <span class="title-large card-price">${formatPrice(property)}</span>
              <span class="card-category">${property.category}</span>
            </div>

            <h3>
              <button type="button" class="title-small card-title-btn" data-open-detail="${property.id}">
                ${property.title}
              </button>
            </h3>

            <address class="body-medium card-text">${property.address}</address>

            <div class="card-meta-list">
              <div class="meta-item">
                <span class="material-symbols-rounded meta-icon" aria-hidden="true">bed</span>
                <span class="meta-text label-medium">${property.beds} Bed</span>
              </div>
              <div class="meta-item">
                <span class="material-symbols-rounded meta-icon" aria-hidden="true">bathtub</span>
                <span class="meta-text label-medium">${property.baths} Bath</span>
              </div>
              <div class="meta-item">
                <span class="material-symbols-rounded meta-icon" aria-hidden="true">straighten</span>
                <span class="meta-text label-medium">${property.sqft.toLocaleString()} sqft</span>
              </div>
            </div>

            <button type="button" class="card-footer-btn label-medium" data-open-detail="${property.id}">
              <span>View Residence</span>
              <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

if (searchForm) {
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    state.intent = searchIntentSelect ? searchIntentSelect.value : 'all';
    state.category = searchCategorySelect ? searchCategorySelect.value : 'any';
    state.location = searchLocationInput ? searchLocationInput.value : '';
    setIntentFilter(state.intent);

    const section = document.getElementById('properties');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

if (searchIntentSelect) {
  searchIntentSelect.addEventListener('change', () => setIntentFilter(searchIntentSelect.value));
}

if (searchCategorySelect) {
  searchCategorySelect.addEventListener('change', () => {
    state.category = searchCategorySelect.value;
    renderProperties();
  });
}

if (searchLocationInput) {
  searchLocationInput.addEventListener('input', () => {
    state.location = searchLocationInput.value;
    renderProperties();
  });
}

intentTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setIntentFilter(tab.getAttribute('data-intent-tab') || 'all');
  });
});

if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderProperties();
  });
}

if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAllFilters);
if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

/*-----------------------------------*\
  #FAVORITES & SAVED DRAWER
\*-----------------------------------*/

const savedCountEls = document.querySelectorAll('[data-saved-count], [data-saved-count-mobile]');
const savedDrawerBackdrop = document.getElementById('saved-drawer-backdrop');
const savedDrawerList = document.getElementById('saved-drawer-list');
const savedDrawerSubtitle = document.getElementById('saved-drawer-subtitle');
const clearSavedBtn = document.getElementById('clear-saved-btn');

function updateSavedCounts() {
  const count = state.favorites.length;
  savedCountEls.forEach((el) => {
    el.textContent = String(count);
  });
  if (savedDrawerSubtitle) {
    savedDrawerSubtitle.textContent = `${count} ${count === 1 ? 'home' : 'homes'} saved to your shortlist`;
  }
  if (clearSavedBtn) clearSavedBtn.hidden = count === 0;
}

function toggleFavorite(propertyId) {
  const index = state.favorites.indexOf(propertyId);
  const property = PROPERTIES.find((p) => p.id === propertyId);
  if (index === -1) {
    state.favorites.push(propertyId);
    if (property) showToast(`Saved "${property.title}" to your shortlist`);
  } else {
    state.favorites.splice(index, 1);
    if (property) showToast(`Removed "${property.title}" from shortlist`);
  }

  saveFavorites();
  updateSavedCounts();
  renderProperties();
  renderSavedDrawer();
  syncDetailFavoriteButton();
}

function renderSavedDrawer() {
  if (!savedDrawerList) return;

  if (state.favorites.length === 0) {
    savedDrawerList.innerHTML = `
      <div class="drawer-empty">
        <span class="material-symbols-rounded" style="font-size: 4rem; color: var(--neutral-60);" aria-hidden="true">favorite_border</span>
        <h3 class="title-small">Your shortlist is empty</h3>
        <p class="body-small">Tap the heart icon on any residence to save and compare homes here.</p>
      </div>
    `;
    return;
  }

  const savedItems = state.favorites
    .map((id) => PROPERTIES.find((p) => p.id === id))
    .filter(Boolean);

  savedDrawerList.innerHTML = savedItems
    .map(
      (item) => `
      <div class="saved-item">
        <img src="${item.image}" alt="${item.title}" class="saved-item-img">
        <div class="saved-item-info">
          <strong class="title-small">${formatPrice(item)}</strong>
          <span class="label-medium saved-item-title">${item.title}</span>
          <span class="body-small" style="color: var(--neutral-50);">${item.beds} Bed • ${item.baths} Bath • ${item.sqft.toLocaleString()} sqft</span>
          <div class="saved-item-actions">
            <button type="button" class="saved-action-link" data-open-detail="${item.id}">View Details</button>
            <button type="button" class="saved-action-remove" data-fav-toggle="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

if (clearSavedBtn) {
  clearSavedBtn.addEventListener('click', () => {
    state.favorites = [];
    saveFavorites();
    updateSavedCounts();
    renderProperties();
    renderSavedDrawer();
    syncDetailFavoriteButton();
    showToast('Cleared all saved properties');
  });
}

/*-----------------------------------*\
  #MODAL MANAGER
\*-----------------------------------*/

const allBackdrops = [
  document.getElementById('saved-drawer-backdrop'),
  document.getElementById('property-modal-backdrop'),
  document.getElementById('video-modal-backdrop'),
  document.getElementById('story-modal-backdrop'),
  document.getElementById('contact-modal-backdrop'),
].filter(Boolean);

function closeAllModals() {
  allBackdrops.forEach((backdrop) => {
    backdrop.hidden = true;
  });
  document.body.classList.remove('modal-open');
  stopTourTimer();
}

function openBackdrop(backdrop) {
  closeAllModals();
  closeMobileNav();
  if (!backdrop) return;
  backdrop.hidden = false;
  document.body.classList.add('modal-open');
}

allBackdrops.forEach((backdrop) => {
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closeAllModals();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeAllModals();
});

document.addEventListener('click', (event) => {
  const closeBtn = event.target.closest('[data-close-modal]');
  if (closeBtn) {
    closeAllModals();
    return;
  }

  const favBtn = event.target.closest('[data-fav-toggle]');
  if (favBtn) {
    event.stopPropagation();
    const id = Number(favBtn.getAttribute('data-fav-toggle'));
    if (id) toggleFavorite(id);
    return;
  }

  const detailTrigger = event.target.closest('[data-open-detail]');
  if (detailTrigger) {
    const id = Number(detailTrigger.getAttribute('data-open-detail'));
    if (id) openPropertyDetail(id);
    return;
  }

  const savedTrigger = event.target.closest('[data-open-saved]');
  if (savedTrigger) {
    renderSavedDrawer();
    openBackdrop(savedDrawerBackdrop);
    return;
  }

  const contactTrigger = event.target.closest('[data-open-contact]');
  if (contactTrigger) {
    const tab = contactTrigger.getAttribute('data-open-contact') || 'buy';
    openContactModal(tab);
    return;
  }

  const videoTrigger = event.target.closest('[data-open-video]');
  if (videoTrigger) {
    openVideoModal();
    return;
  }

  const storyCard = event.target.closest('[data-story-id]');
  if (storyCard) {
    const storyId = Number(storyCard.getAttribute('data-story-id'));
    if (storyId) openStoryModal(storyId);
  }
});

/*-----------------------------------*\
  #PROPERTY DETAIL & MORTGAGE CALC
\*-----------------------------------*/

const propertyModalBackdrop = document.getElementById('property-modal-backdrop');
const detailImage = document.getElementById('detail-image');
const detailBadge = document.getElementById('detail-badge');
const detailFavBtn = document.getElementById('detail-fav-btn');
const detailPrice = document.getElementById('detail-price');
const detailTitle = document.getElementById('detail-title');
const detailAddress = document.getElementById('detail-address');
const detailSpecs = document.getElementById('detail-specs');
const detailDescription = document.getElementById('detail-description');
const detailAmenities = document.getElementById('detail-amenities');

const calculatorHeading = document.getElementById('calculator-heading');
const mortgageMonthlyEl = document.getElementById('mortgage-monthly');
const mortgageControls = document.getElementById('mortgage-controls');
const mortgageNote = document.getElementById('mortgage-note');
const downPaymentSlider = document.getElementById('calc-down-payment');
const downPaymentVal = document.getElementById('down-payment-val');
const interestRateSlider = document.getElementById('calc-interest-rate');
const interestRateVal = document.getElementById('interest-rate-val');
const termSelect = document.getElementById('calc-term');
const viewingForm = document.getElementById('schedule-viewing-form');
const viewingDateInput = document.getElementById('viewing-date');

if (viewingDateInput) {
  viewingDateInput.min = new Date().toISOString().split('T')[0];
}

function syncDetailFavoriteButton() {
  if (!detailFavBtn || !state.activePropertyId) return;
  const isFav = state.favorites.includes(state.activePropertyId);
  detailFavBtn.classList.toggle('active', isFav);
  detailFavBtn.setAttribute('aria-pressed', String(isFav));
  detailFavBtn.setAttribute('data-fav-toggle', String(state.activePropertyId));
}

function updateMortgageCalculator() {
  const property = PROPERTIES.find((p) => p.id === state.activePropertyId);
  if (!property || !mortgageMonthlyEl) return;

  if (property.intent === 'rent') {
    if (calculatorHeading) calculatorHeading.textContent = 'Estimated Monthly Lease';
    if (mortgageControls) mortgageControls.hidden = true;
    const deposit = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(property.price * 2);
    mortgageMonthlyEl.textContent = formatPrice(property);
    if (mortgageNote) {
      mortgageNote.textContent = `12-month minimum lease. Security deposit estimated at ${deposit} (2 months).`;
    }
    return;
  }

  if (calculatorHeading) calculatorHeading.textContent = 'Estimated Monthly Mortgage';
  if (mortgageControls) mortgageControls.hidden = false;

  const downPct = Number(downPaymentSlider ? downPaymentSlider.value : 20);
  const annualRate = Number(interestRateSlider ? interestRateSlider.value : 6.25);
  const years = Number(termSelect ? termSelect.value : 30);

  if (downPaymentVal) downPaymentVal.textContent = `${downPct}%`;
  if (interestRateVal) interestRateVal.textContent = `${annualRate.toFixed(2)}%`;

  const principal = property.price * (1 - downPct / 100);
  const monthlyRate = annualRate / 100 / 12;
  const payments = years * 12;

  const monthly =
    monthlyRate === 0
      ? principal / payments
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, payments))) /
        (Math.pow(1 + monthlyRate, payments) - 1);

  const formattedMonthly = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(monthly);

  const formattedDown = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price * (downPct / 100));

  mortgageMonthlyEl.textContent = `${formattedMonthly}/mo`;
  if (mortgageNote) {
    mortgageNote.textContent = `Based on ${formattedDown} down (${downPct}%) at ${annualRate.toFixed(2)}% APR over ${years} years.`;
  }
}

function openPropertyDetail(propertyId) {
  const property = PROPERTIES.find((p) => p.id === propertyId);
  if (!property) return;

  state.activePropertyId = property.id;

  if (detailImage) {
    detailImage.src = property.image;
    detailImage.alt = property.title;
  }
  if (detailBadge) {
    detailBadge.textContent = property.badge || 'Featured';
    detailBadge.className = `badge ${property.badgeClass} label-medium`;
  }
  if (detailPrice) detailPrice.textContent = formatPrice(property);
  if (detailTitle) detailTitle.textContent = property.title;
  if (detailAddress) detailAddress.textContent = property.address;
  if (detailDescription) detailDescription.textContent = property.description;

  if (detailSpecs) {
    detailSpecs.innerHTML = `
      <div class="spec-pill"><span class="material-symbols-rounded" aria-hidden="true">bed</span>${property.beds} Beds</div>
      <div class="spec-pill"><span class="material-symbols-rounded" aria-hidden="true">bathtub</span>${property.baths} Baths</div>
      <div class="spec-pill"><span class="material-symbols-rounded" aria-hidden="true">straighten</span>${property.sqft.toLocaleString()} sqft</div>
      <div class="spec-pill"><span class="material-symbols-rounded" aria-hidden="true">garage_home</span>${property.garage} Garage</div>
      <div class="spec-pill"><span class="material-symbols-rounded" aria-hidden="true">calendar_today</span>Built ${property.yearBuilt}</div>
    `;
  }

  if (detailAmenities) {
    detailAmenities.innerHTML = property.amenities
      .map((tag) => `<span class="amenity-tag">${tag}</span>`)
      .join('');
  }

  syncDetailFavoriteButton();
  updateMortgageCalculator();
  openBackdrop(propertyModalBackdrop);
}

[downPaymentSlider, interestRateSlider, termSelect].forEach((control) => {
  if (control) control.addEventListener('input', updateMortgageCalculator);
});

if (viewingForm) {
  viewingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const property = PROPERTIES.find((p) => p.id === state.activePropertyId);
    const data = new FormData(viewingForm);
    const date = data.get('date');
    viewingForm.reset();
    closeAllModals();
    showToast(`Private viewing requested for ${property ? property.title : 'residence'} on ${date}.`);
  });
}

/*-----------------------------------*\
  #VIDEO TOUR MODAL
\*-----------------------------------*/

const videoModalBackdrop = document.getElementById('video-modal-backdrop');
const videoStage = document.querySelector('.video-stage');
const tourStageImage = document.getElementById('tour-stage-image');
const tourChapterTag = document.getElementById('tour-chapter-tag');
const tourChapterTitle = document.getElementById('tour-chapter-title');
const tourChapterDesc = document.getElementById('tour-chapter-desc');
const tourProgressFill = document.getElementById('tour-progress-fill');
const tourPlayToggle = document.getElementById('tour-play-toggle');
const tourChaptersEl = document.getElementById('tour-chapters');
const videoCardTrigger = document.querySelector('.video-card[data-open-video]');

if (videoCardTrigger) {
  videoCardTrigger.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openVideoModal();
    }
  });
}

function renderTourChapters() {
  if (!tourChaptersEl) return;
  tourChaptersEl.innerHTML = TOUR_CHAPTERS.map(
    (ch, idx) => `
    <button
      type="button"
      class="tour-chapter-btn ${idx === state.tourIndex ? 'active' : ''}"
      role="tab"
      aria-selected="${idx === state.tourIndex}"
      data-tour-chapter="${idx}"
    >
      <strong>${ch.title}</strong>
      <span>${ch.subtitle}</span>
    </button>
  `
  ).join('');
}

function showTourChapter(index) {
  state.tourIndex = (index + TOUR_CHAPTERS.length) % TOUR_CHAPTERS.length;
  const chapter = TOUR_CHAPTERS[state.tourIndex];

  if (tourStageImage) {
    tourStageImage.src = chapter.image;
    tourStageImage.alt = chapter.title;
  }
  if (tourChapterTag) tourChapterTag.textContent = `Chapter ${state.tourIndex + 1} of ${TOUR_CHAPTERS.length}`;
  if (tourChapterTitle) tourChapterTitle.textContent = chapter.title;
  if (tourChapterDesc) tourChapterDesc.textContent = chapter.description;
  if (tourProgressFill) {
    tourProgressFill.style.width = `${((state.tourIndex + 1) / TOUR_CHAPTERS.length) * 100}%`;
  }
  renderTourChapters();
}

function startTourTimer() {
  stopTourTimer();
  state.tourPlaying = true;
  if (videoStage) videoStage.classList.remove('paused');
  if (tourPlayToggle) {
    tourPlayToggle.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">pause</span>';
    tourPlayToggle.setAttribute('aria-label', 'Pause tour slideshow');
  }
  state.tourTimer = window.setInterval(() => {
    showTourChapter(state.tourIndex + 1);
  }, 5000);
}

function stopTourTimer() {
  if (state.tourTimer) {
    window.clearInterval(state.tourTimer);
    state.tourTimer = null;
  }
  state.tourPlaying = false;
  if (videoStage) videoStage.classList.add('paused');
  if (tourPlayToggle) {
    tourPlayToggle.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">play_arrow</span>';
    tourPlayToggle.setAttribute('aria-label', 'Play tour slideshow');
  }
}

function openVideoModal() {
  openBackdrop(videoModalBackdrop);
  showTourChapter(0);
  startTourTimer();
}

if (tourPlayToggle) {
  tourPlayToggle.addEventListener('click', () => {
    if (state.tourPlaying) {
      stopTourTimer();
    } else {
      startTourTimer();
    }
  });
}

if (tourChaptersEl) {
  tourChaptersEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-tour-chapter]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-tour-chapter'));
    showTourChapter(idx);
    if (state.tourPlaying) startTourTimer();
  });
}

/*-----------------------------------*\
  #STORY DETAIL MODAL
\*-----------------------------------*/

const storyModalBackdrop = document.getElementById('story-modal-backdrop');
const storyModalImage = document.getElementById('story-modal-image');
const storyModalAvatar = document.getElementById('story-modal-avatar');
const storyModalName = document.getElementById('story-modal-name');
const storyModalLocation = document.getElementById('story-modal-location');
const storyModalQuote = document.getElementById('story-modal-quote');

function openStoryModal(storyId) {
  const story = STORIES[storyId];
  if (!story) return;

  if (storyModalImage) {
    storyModalImage.src = story.image;
    storyModalImage.alt = `${story.name}'s residence`;
  }
  if (storyModalAvatar) {
    storyModalAvatar.src = story.avatar;
    storyModalAvatar.alt = story.name;
  }
  if (storyModalName) storyModalName.textContent = story.name;
  if (storyModalLocation) storyModalLocation.textContent = story.location;
  if (storyModalQuote) storyModalQuote.textContent = story.quote;

  openBackdrop(storyModalBackdrop);
}

/*-----------------------------------*\
  #CONTACT / GET STARTED MODAL
\*-----------------------------------*/

const contactModalBackdrop = document.getElementById('contact-modal-backdrop');
const contactTabs = document.querySelectorAll('[data-contact-tab]');
const contactInquiryInput = document.getElementById('contact-inquiry-type');
const contactDetailLabel = document.getElementById('contact-detail-label');
const contactDetailInput = document.getElementById('contact-detail-input');
const contactForm = document.getElementById('contact-form');

function setContactTab(tabType) {
  const normalized = tabType === 'sell' ? 'sell' : 'buy';
  if (contactInquiryInput) contactInquiryInput.value = normalized;

  contactTabs.forEach((tab) => {
    const active = tab.getAttribute('data-contact-tab') === normalized;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (contactDetailLabel && contactDetailInput) {
    if (normalized === 'sell') {
      contactDetailLabel.textContent = 'Property Address & Approximate Area';
      contactDetailInput.placeholder = 'e.g., 1420 Ocean Blvd, 3,200 sqft';
    } else {
      contactDetailLabel.textContent = 'Preferred Neighborhood & Budget';
      contactDetailInput.placeholder = 'e.g., Coastal Villa, $1.2M - $1.8M';
    }
  }
}

function openContactModal(tabType) {
  setContactTab(tabType);
  openBackdrop(contactModalBackdrop);
}

contactTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setContactTab(tab.getAttribute('data-contact-tab') || 'buy');
  });
});

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const inquiry = contactInquiryInput ? contactInquiryInput.value : 'buy';
    contactForm.reset();
    closeAllModals();
    showToast(
      inquiry === 'sell'
        ? 'Valuation request received! An advisor will reach out within 24 hours.'
        : 'Inquiry submitted! Your Wealthome advisor will contact you shortly.'
    );
  });
}

/*-----------------------------------*\
  #INITIALIZE
\*-----------------------------------*/

updateSavedCounts();
renderProperties();
renderSavedDrawer();
