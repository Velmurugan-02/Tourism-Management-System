# 🇮🇳 Tourism Management System

A clean and simple **Tourism Package Management** web application built with **vanilla HTML, CSS, and JavaScript**. Users can browse Indian tour packages, view detailed information, book packages, and manage their bookings — all without any backend or framework.

## 🌐 Live Demo

[View on GitHub Pages](https://velmurugan-02.github.io/Tourism-Management-System/)

---

## ✨ Features

- **Browse Packages** — View 12 handpicked Indian tour destinations in a responsive card grid
- **Filter by Category** — Beach, Mountain, Adventure, Cultural, Nature
- **Search** — Find packages by name or destination
- **Sort** — By price (low/high), duration, or rating
- **Package Details** — Modal popup with full details, highlights, and inclusions
- **Book a Package** — Simple booking form with live price calculation and validation
- **My Bookings** — View all confirmed bookings persisted in `localStorage`
- **Cancel Booking** — Cancel any booking with a confirmation prompt
- **Fully Responsive** — Works on desktop, tablet, and mobile

---

## 📁 Project Structure

```
Tourism-Management-System/
│
├── index.html           → Home page (package listing)
├── booking.html         → Booking form page
├── my-bookings.html     → My bookings page
│
├── css/
│   ├── style.css        → Global styles & design tokens
│   ├── packages.css     → Package card & modal styles
│   └── booking.css      → Booking form & my-bookings styles
│
├── js/
│   ├── data/
│   │   └── packages.js  → Static Indian tour package data (12 destinations)
│   ├── app.js           → Package listing: render, filter, search, sort, modal
│   ├── booking.js       → Booking form logic & localStorage save
│   └── my-bookings.js   → Bookings display & cancel logic
│
└── README.md
```

---

## 🗺️ Tour Destinations Included

| # | Package Name | Category | Price |
|---|---|---|---|
| 1 | Goa Beach Paradise | Beach | ₹8,500 |
| 2 | Manali Snow Adventure | Adventure | ₹12,500 |
| 3 | Kerala Backwater Serenity | Nature | ₹11,000 |
| 4 | Rajasthan Royal Heritage | Cultural | ₹18,000 |
| 5 | Andaman Island Escape | Beach | ₹22,000 |
| 6 | Darjeeling Tea Trail | Mountain | ₹9,500 |
| 7 | Varanasi Spiritual Journey | Cultural | ₹6,500 |
| 8 | Coorg Coffee Retreat | Nature | ₹7,500 |
| 9 | Leh Ladakh Expedition | Adventure | ₹25,000 |
| 10 | Ooty Nilgiri Hills | Mountain | ₹6,000 |
| 11 | Munnar Green Paradise | Nature | ₹10,000 |
| 12 | Pondicherry French Quarter | Cultural | ₹7,000 |

---

## 🚀 Getting Started

No build step required. Just open `index.html` in your browser.

```bash
# Clone the repository
git clone https://github.com/Velmurugan-02/Tourism-Management-System.git

# Open in browser
cd Tourism-Management-System
# Double-click index.html  OR  use a live server extension in VS Code
```

### Running with VS Code Live Server

1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure & semantics |
| CSS3 | Styling, Grid, Flexbox, CSS Variables |
| Vanilla JavaScript (ES6+) | All interactivity and logic |
| localStorage | Booking persistence (no backend needed) |
| Google Fonts (Inter) | Typography |
| Unsplash | Destination images |

---

## 📦 Data Storage

All booking data is stored in the browser's `localStorage` under the key `tourIndia_bookings`. No server or database is required.

---

## 📸 Screenshots

> Home page with package grid, filters, and search

> Booking form with live price calculation

> My Bookings table with cancel option

---

## 👤 Author

**Velmurugan**  
GitHub: [@Velmurugan-02](https://github.com/Velmurugan-02)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
