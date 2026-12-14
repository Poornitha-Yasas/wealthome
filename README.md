# Wealthome

A modern, interactive luxury real estate web application for discovering architectural residences, calculating estimated monthly mortgages, saving shortlisted homes, and scheduling private viewings.

## Features

- **Live Property Search & Filtering**: Filter residences in real time by intent (`All`, `Buy`, `Rent`, `Recently Sold`), property category (`House`, `Villa`, `Apartment`, `Townhome`, `Bungalow`, `Loft`), and location/keyword, with sorting by price or floor area.
- **Persistent Saved Shortlist**: Favorite any property with instant sync across cards and modals, persisted via `localStorage` and accessible from the slide-over **Saved Properties Drawer**.
- **Property Detail Modal & Mortgage Calculator**: Inspect full architectural specs, amenities, and an interactive monthly mortgage calculator (with down payment, interest rate, and loan term controls) alongside a private viewing scheduler.
- **Interactive Video Tour**: 4-chapter architectural showcase modal with play/pause controls and smooth chapter navigation.
- **Client Stories & Private Advisory**: Interactive homeowner testimonials and a tabbed **Get Started / Valuation** modal for buyers, renters, and sellers.
- **Responsive & Accessible**: Built with semantic HTML5, modern CSS Grid/Flexbox, crisp vector SVGs, keyboard (`Escape`) modal dismissal, and toast feedback across mobile, tablet, and desktop.

## Project Structure

```text
wealthome/
├── assets/
│   ├── css/
│   │   └── style.css        # Design tokens, responsive layout, modals & drawers
│   ├── images/
│   │   ├── logo.svg         # Crisp vector brand wordmark
│   │   ├── bg-pattern.svg   # Architectural hero grid pattern
│   │   ├── hero.png         # Hero architectural residence
│   │   ├── property-*.jpg   # Curated property listing photography
│   │   ├── feature-*.jpg    # Renovation & heritage showcase photography
│   │   ├── story-*.jpg      # Client story & avatar photography
│   │   ├── avatar-*.jpg     # Homeowner community avatars
│   │   ├── video-card.jpg   # Virtual walkthrough cover
│   │   └── *.svg            # Social icons
│   └── js/
│       └── script.js        # Filtering, favorites, mortgage calculator & modals
├── favicon.svg              # Branded SVG favicon
├── index.html               # Main application entry point
├── LICENSE                  # MIT License
└── README.md                # Project documentation
```

## Getting Started

Wealthome is a zero-dependency static web application. Clone the repository and open `index.html` directly in your browser, or serve it locally:

```bash
git clone https://github.com/Poornitha-Yasas/wealthome.git
cd wealthome
npx serve .
```

## Author

**Poornitha Yasas** — [GitHub](https://github.com/Poornitha-Yasas)

## License

This project is licensed under the [MIT License](./LICENSE).
