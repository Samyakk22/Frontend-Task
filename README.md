# Osumare: Real Estate Digital Marketing Landing Page

A responsive landing page built from a Figma design for **Osumare**, a digital marketing agency. It was built with plain HTML, CSS and JavaScript (no frameworks or libraries), and focuses on matching the design closely, loading fast, and accessibility.


---

## Features

- **Hero** with a headline, call-to-action button and illustration
- **Service grid**: 8 cards in 4 columns on desktop, 2 on tablet and 1 on mobile
- **Insights section** with cards that overlap the illustration panel, as in the design
- **Two feature grids** with illustrated two-column layouts
- **Testimonial carousel** with accessible previous/next controls
- **FAQ accordion** that keeps one answer open at a time and works with the keyboard (Arrow keys, Home, End)
- **Contact form** that checks each field and announces errors and success to screen readers
- **Footer** with contact details, navigation and social links

---

## Tech stack

| Layer | Choice |
|---|---|
| Markup | HTML5 (semantic) |
| Styling | CSS3 with custom properties, Grid, Flexbox and `clamp()`. No preprocessor or CSS framework. |
| Behaviour | Vanilla JavaScript (ES5-compatible, no dependencies) |
| Fonts | Montserrat (headings), Open Sans (body), from Google Fonts |

---

## Project structure

```
├── index.html          # Page markup
├── css/
│   └── styles.css      # Design tokens → base → components → responsive rules
├── js/
│   └── main.js         # Accordion, carousel, form validation
├── assets/
│   └── img/            # Optimized WebP/PNG images
└── docs/
    └── preview-desktop.webp
```

---

## Getting started

No installation is needed. Clone the repository and start any static server:

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
python -m http.server 5500
```

Then open **http://localhost:5500**.

You can also open `index.html` directly in a browser, or use the VS Code **Live Server** extension.

---
