/* ============================================================
   app.js – Package Listing: render, filter, search, sort, modal
   ============================================================ */

(function () {
  'use strict';

  // ── State ──
  let currentCategory = 'All';
  let currentSort     = 'default';
  let searchQuery     = '';

  // ── DOM refs ──
  const grid          = document.getElementById('packages-grid');
  const countEl       = document.getElementById('package-count');
  const noResults     = document.getElementById('no-results');
  const tabs          = document.getElementById('category-tabs');
  const sortSelect    = document.getElementById('sort-select');
  const searchInput   = document.getElementById('search-input');
  const searchBtn     = document.getElementById('search-btn');

  // Modal refs
  const modalOverlay  = document.getElementById('modal-overlay');
  const modalClose    = document.getElementById('modal-close');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBookBtn  = document.getElementById('modal-book-btn');

  // ── Helpers ──
  function formatPrice(n) {
    return '₹' + n.toLocaleString('en-IN');
  }

  function categoryClass(cat) {
    return 'badge-' + cat.toLowerCase();
  }

  function starsHtml(rating) {
    const full  = Math.floor(rating);
    const half  = rating - full >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return (
      '★'.repeat(full) +
      (half ? '½' : '') +
      '☆'.repeat(empty)
    );
  }

  // ── Filter + Sort ──
  function getFilteredPackages() {
    let list = packages.slice();

    // Category
    if (currentCategory !== 'All') {
      list = list.filter(p => p.category === currentCategory);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.destination.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (currentSort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'duration-asc':
        list.sort((a, b) => a.durationDays - b.durationDays);
        break;
      case 'duration-desc':
        list.sort((a, b) => b.durationDays - a.durationDays);
        break;
      case 'rating-desc':
        list.sort((a, b) => b.rating - a.rating);
        break;
    }

    return list;
  }

  // ── Render Cards ──
  function renderCards() {
    const list = getFilteredPackages();

    if (list.length === 0) {
      grid.innerHTML = '';
      noResults.style.display = 'block';
      countEl.textContent = '0 packages found';
      return;
    }

    noResults.style.display = 'none';
    countEl.textContent = list.length + (list.length === 1 ? ' package' : ' packages') + ' found';

    grid.innerHTML = list.map(pkg => `
      <article class="package-card" id="card-${pkg.id}">
        <div class="card-img">
          <img src="${pkg.image}" alt="${pkg.name}" loading="lazy" />
          <span class="card-category badge ${categoryClass(pkg.category)}">${pkg.category}</span>
          <span class="card-slots">${pkg.availableSlots} slots left</span>
        </div>
        <div class="card-body">
          <h3 class="card-name">${pkg.name}</h3>
          <p class="card-destination">📍 ${pkg.destination}</p>
          <div class="card-meta">
            <span class="card-meta-item">🕐 ${pkg.duration}</span>
            <span class="card-meta-item rating">
              <span class="rating-star">${starsHtml(pkg.rating)}</span>
              ${pkg.rating}
            </span>
          </div>
          <div class="card-highlights">
            ${pkg.highlights.slice(0, 3).map(h => `<span class="highlight-tag">${h}</span>`).join('')}
          </div>
        </div>
        <div class="card-footer">
          <div class="card-price">
            <span class="price-amount">${formatPrice(pkg.price)}</span>
            <span class="price-label">per person</span>
          </div>
          <div style="display:flex; gap:8px;">
            <button
              class="btn btn-outline"
              onclick="openModal(${pkg.id})"
              id="details-btn-${pkg.id}"
              aria-label="View details for ${pkg.name}"
            >Details</button>
            <a
              href="booking.html?id=${pkg.id}"
              class="btn btn-primary"
              id="book-btn-${pkg.id}"
            >Book Now</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  // ── Modal ──
  window.openModal = function (id) {
    const pkg = packages.find(p => p.id === id);
    if (!pkg) return;

    document.getElementById('modal-img').src           = pkg.image;
    document.getElementById('modal-img').alt           = pkg.name;
    document.getElementById('modal-title-el').textContent = pkg.name;
    document.getElementById('modal-dest').textContent  = '📍 ' + pkg.destination;
    document.getElementById('modal-price').textContent = formatPrice(pkg.price) + '/person';
    document.getElementById('modal-desc').textContent  = pkg.description;
    document.getElementById('modal-duration').textContent = pkg.duration + ' | ';
    document.getElementById('modal-group').textContent = pkg.groupSize + ' | ';
    document.getElementById('modal-slots').textContent = pkg.availableSlots + ' slots | ';
    document.getElementById('modal-rating').textContent = pkg.rating + ' ★ | ';

    document.getElementById('modal-highlights').innerHTML =
      pkg.highlights.map(h => `<span class="modal-tag">${h}</span>`).join('');

    document.getElementById('modal-included').innerHTML =
      pkg.included.map(i => `<span class="modal-tag">✔ ${i}</span>`).join('');

    modalBookBtn.href = 'booking.html?id=' + pkg.id;

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  // ── Category Tabs ──
  tabs.addEventListener('click', function (e) {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    renderCards();
  });

  // ── Sort ──
  sortSelect.addEventListener('change', function () {
    currentSort = this.value;
    renderCards();
  });

  // ── Search ──
  function doSearch() {
    searchQuery = searchInput.value;
    renderCards();
  }
  searchBtn.addEventListener('click', doSearch);
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') doSearch();
  });
  searchInput.addEventListener('input', function () {
    // Live search: clear filter if input emptied
    if (this.value === '') {
      searchQuery = '';
      renderCards();
    }
  });

  // ── Init ──
  renderCards();
})();
