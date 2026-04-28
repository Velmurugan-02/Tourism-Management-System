/* ============================================================
   my-bookings.js – Display and cancel bookings from localStorage
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY    = 'tourIndia_bookings';
  const tbody          = document.getElementById('bookings-body');
  const emptyState     = document.getElementById('empty-state');
  const tableWrap      = document.getElementById('table-wrap');
  const subtitleEl     = document.getElementById('booking-subtitle');
  const confirmOverlay = document.getElementById('confirm-overlay');
  const cancelIdDisplay = document.getElementById('cancel-booking-id-display');
  const confirmCancelBtn = document.getElementById('confirm-cancel-btn');
  const confirmKeepBtn   = document.getElementById('confirm-keep-btn');

  let pendingCancelId = null;

  // ── Helpers ──
  function getBookings() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function formatPrice(n) {
    return '₹' + n.toLocaleString('en-IN');
  }

  function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  // ── Render ──
  function renderBookings() {
    const bookings = getBookings();

    if (bookings.length === 0) {
      tableWrap.style.display = 'none';
      emptyState.style.display = 'block';
      subtitleEl.textContent = 'You have no bookings yet.';
      return;
    }

    tableWrap.style.display = 'block';
    emptyState.style.display = 'none';
    subtitleEl.textContent =
      bookings.length + (bookings.length === 1 ? ' booking' : ' bookings') + ' found';

    // Newest first
    const sorted = bookings.slice().reverse();

    tbody.innerHTML = sorted.map(function (b) {
      return `
        <tr>
          <td class="booking-id-cell" data-label="Booking ID">${b.bookingId}</td>
          <td data-label="Package">
            <span class="booking-pkg-name">${b.packageName}</span><br/>
            <span class="booking-pkg-dest">📍 ${b.destination}</span>
          </td>
          <td data-label="Travel Date">${formatDate(b.travelDate)}</td>
          <td data-label="Guests">${b.guests}</td>
          <td data-label="Total">${formatPrice(b.totalPrice)}</td>
          <td data-label="Status"><span class="status-badge">${b.status}</span></td>
          <td data-label="Action">
            <button
              class="btn btn-danger"
              id="cancel-btn-${b.bookingId}"
              onclick="requestCancel('${b.bookingId}')"
            >Cancel</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // ── Cancel Flow ──
  window.requestCancel = function (bookingId) {
    pendingCancelId = bookingId;
    cancelIdDisplay.textContent = bookingId;
    confirmOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function closeConfirm() {
    pendingCancelId = null;
    confirmOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  confirmCancelBtn.addEventListener('click', function () {
    if (!pendingCancelId) return;
    const bookings = getBookings().filter(b => b.bookingId !== pendingCancelId);
    saveBookings(bookings);
    closeConfirm();
    renderBookings();
  });

  confirmKeepBtn.addEventListener('click', closeConfirm);

  confirmOverlay.addEventListener('click', function (e) {
    if (e.target === confirmOverlay) closeConfirm();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeConfirm();
  });

  // ── Init ──
  renderBookings();
})();
