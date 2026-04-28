/* ============================================================
   booking.js – Booking form logic
   ============================================================ */

(function () {
  'use strict';

  // ── Get package ID from URL ──
  const params    = new URLSearchParams(window.location.search);
  const pkgId     = parseInt(params.get('id'), 10);
  const pkg       = packages.find(p => p.id === pkgId);

  // Redirect if invalid ID
  if (!pkg) {
    window.location.href = 'index.html';
    return;
  }

  // ── Helpers ──
  function formatPrice(n) {
    return '₹' + n.toLocaleString('en-IN');
  }

  function generateBookingId() {
    const now  = new Date();
    const date = now.toISOString().slice(0, 10).replace(/-/g, '');
    const rand = Math.floor(1000 + Math.random() * 9000);
    return 'BK-' + date + '-' + rand;
  }

  // ── Populate package summary ──
  document.getElementById('summary-img').src          = pkg.image;
  document.getElementById('summary-img').alt          = pkg.name;
  document.getElementById('summary-name').textContent = pkg.name;
  document.getElementById('summary-dest').textContent = '📍 ' + pkg.destination;
  document.getElementById('summary-duration').textContent = pkg.duration;
  document.getElementById('summary-group').textContent    = pkg.groupSize;
  document.getElementById('summary-price-pp').textContent = formatPrice(pkg.price);
  document.getElementById('summary-total').textContent    = formatPrice(pkg.price);
  document.getElementById('calc-pp').textContent          = formatPrice(pkg.price);
  document.getElementById('calc-guests').textContent      = '0';
  document.getElementById('calc-total').textContent       = formatPrice(pkg.price);

  // Update page title
  document.title = 'Book ' + pkg.name + ' – TourIndia';

  // ── Set min travel date to today ──
  const today   = new Date();
  const minDate = today.toISOString().split('T')[0];
  document.getElementById('f-date').min = minDate;

  // ── Live price calculation ──
  function updatePrice() {
    const guests   = parseInt(document.getElementById('f-guests').value, 10) || 0;
    const total    = pkg.price * (guests || 1);
    const display  = guests > 0 ? pkg.price * guests : pkg.price;

    document.getElementById('calc-guests').textContent       = guests || '—';
    document.getElementById('calc-total').textContent        = formatPrice(display);
    document.getElementById('summary-total').textContent     = formatPrice(display);
  }
  document.getElementById('f-guests').addEventListener('change', updatePrice);

  // ── Validation ──
  function showError(fieldId, msgId, show) {
    const field = document.getElementById(fieldId);
    const msg   = document.getElementById(msgId);
    if (show) {
      field.classList.add('error');
      msg.classList.add('show');
    } else {
      field.classList.remove('error');
      msg.classList.remove('show');
    }
    return !show;
  }

  function validateForm() {
    let valid = true;

    // Name
    const name = document.getElementById('f-name').value.trim();
    valid = showError('f-name', 'err-name', name.length < 2) && valid;

    // Email
    const email = document.getElementById('f-email').value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    valid = showError('f-email', 'err-email', !emailOk) && valid;

    // Phone
    const phone = document.getElementById('f-phone').value.trim();
    const phoneOk = /^[6-9]\d{9}$/.test(phone);
    valid = showError('f-phone', 'err-phone', !phoneOk) && valid;

    // Guests
    const guests = document.getElementById('f-guests').value;
    valid = showError('f-guests', 'err-guests', !guests) && valid;

    // Travel date
    const date     = document.getElementById('f-date').value;
    const dateOk   = date && new Date(date) >= today;
    valid = showError('f-date', 'err-date', !dateOk) && valid;

    // City
    const city = document.getElementById('f-city').value.trim();
    valid = showError('f-city', 'err-city', city.length < 2) && valid;

    return valid;
  }

  // Clear errors on input
  ['f-name','f-email','f-phone','f-guests','f-date','f-city'].forEach(function(id) {
    const el = document.getElementById(id);
    el.addEventListener('input',  function () { el.classList.remove('error'); });
    el.addEventListener('change', function () { el.classList.remove('error'); });
  });

  // ── Form Submit ──
  document.getElementById('booking-form').addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateForm()) return;

    const guests = parseInt(document.getElementById('f-guests').value, 10);
    const booking = {
      bookingId:   generateBookingId(),
      packageId:   pkg.id,
      packageName: pkg.name,
      destination: pkg.destination,
      image:       pkg.image,
      name:        document.getElementById('f-name').value.trim(),
      email:       document.getElementById('f-email').value.trim(),
      phone:       document.getElementById('f-phone').value.trim(),
      travelDate:  document.getElementById('f-date').value,
      departureCity: document.getElementById('f-city').value.trim(),
      guests:      guests,
      requests:    document.getElementById('f-requests').value.trim(),
      pricePerPerson: pkg.price,
      totalPrice:  pkg.price * guests,
      status:      'Confirmed',
      bookedOn:    new Date().toISOString()
    };

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('tourIndia_bookings') || '[]');
    existing.push(booking);
    localStorage.setItem('tourIndia_bookings', JSON.stringify(existing));

    // Show success overlay
    document.getElementById('success-booking-id').textContent = booking.bookingId;
    document.getElementById('success-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
})();
