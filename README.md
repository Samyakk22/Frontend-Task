# Osumare landing page

Static, dependency-free build of the Osumare real-estate digital marketing landing page.

```
index.html          page markup
css/styles.css      all styles (design tokens at the top, responsive rules at the bottom)
js/main.js          FAQ accordion, testimonial carousel, contact form validation
assets/img/         optimized assets used by the page (WebP / PNG)
assets/raw/         original uploads, untouched
assets/ASSETS.md    upload → section mapping
design-ref/         design screenshots used as reference
```

## Run locally

Any static server works, for example:

```
python -m http.server 5500
```

then open http://localhost:5500.

## Notes

- Breakpoints: desktop ≥ 1101px (1440 design frame, 1280 content), tablet 641–1100px, mobile ≤ 640px.
- Fonts: Montserrat (headings) and Open Sans (body) from Google Fonts with `display=swap`.
- Performance: hero image preloaded with `fetchpriority="high"`; every other image uses `loading="lazy"`, `decoding="async"` and explicit dimensions (no layout shift); large illustrations ship in two `srcset` widths.
- Accessibility: skip link, landmarks, one `h1`, labelled form fields with inline errors, keyboard-operable accordion (Arrow keys / Home / End), visible focus rings, `prefers-reduced-motion` and forced-colors support.
- Asset processing: logo and two hero illustrations had their black backgrounds removed; the testimonial header, carousel arrows and social icons were cut out of the composite exports.

## Still to wire up

- Contact form has no backend endpoint yet (see `js/main.js`); it validates and shows a success message only.
- Testimonial video file/URL (the thumbnail is in place).
- Real URLs for social links and the About / Blog / Career menu items.
