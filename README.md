# Osumare: Real Estate Digital Marketing Landing Page

A responsive landing page built from a Figma design for **Osumare**, a digital marketing agency. It was built with plain HTML, CSS and JavaScript (no frameworks or libraries), and focuses on matching the design closely, loading fast, and accessibility.

![Desktop preview of the landing page](docs/preview-desktop.webp)

> **Live demo:** _add your GitHub Pages link here_ (see [Deployment](#deployment))

---

## Assignment requirements

| Requirement | How it is met |
|---|---|
| **Responsive design** | Mobile-first layouts built with CSS Grid and Flexbox. Breakpoints at 1100px, 900px and 640px. Font sizes and spacing scale smoothly with `clamp()`. No horizontal scrolling down to a 375px width. |
| **Pixel-perfect implementation** | The spacing, sizes, colours, shadows and corner radii come from the Figma specification and are stored once as CSS custom properties (design tokens). Content width is 1280px inside a 1440px frame, as in the design. |
| **Optimized images and assets** | All images were converted to WebP. Large illustrations come in two sizes through `srcset`/`sizes`. Every image sets `width`/`height` so the layout doesn't jump while loading. The decorative glows were cut down from about 2000px to 600px tall. |
| **Cross-browser compatibility** | Uses only standard, widely supported CSS and JavaScript (no vendor-specific APIs). Tested in Chromium-based browsers (Chrome and Edge). |
| **Valid HTML and CSS** | Checked with [html-validate](https://html-validate.org/), and every reported issue was fixed. Uses semantic elements (`header`, `main`, `section`, `nav`, `footer`, `address`, `blockquote`). |
| **Performance and lazy loading** | The hero image is preloaded with `fetchpriority="high"`. All images below it use `loading="lazy"` and `decoding="async"`. Fonts load with `display=swap`. The JavaScript is under 4 KB and loads with `defer`. No frameworks are shipped. |
| **Accessibility (WCAG)** | Skip link, landmark regions, a logical heading order, alt text (decorative images use an empty `alt=""`), labelled form fields with inline error messages, a keyboard-operable FAQ accordion, visible focus rings, and body text contrast of 6:1 or higher. Respects the `prefers-reduced-motion` and `forced-colors` settings. |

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
| Asset pipeline | Python with Pillow, used once to optimize and convert the source images (not needed at runtime) |

**Why no framework?** The assignment prioritises valid markup, speed and accessibility. A static page meets all three without a build step, and it can be hosted on any static host.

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

## Deployment

The site is fully static, so GitHub Pages works without any configuration:

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. The site will be published at `https://<your-username>.github.io/<repo-name>/`.

It can also be deployed to Netlify or Vercel by dragging and dropping the folder.

---

## Implementation highlights

**Recovering the design assets.** Several exported images (the logo and two illustrations) had a solid black background instead of transparency. A small Pillow script removed the black, softening the edges so they don't get dark outlines. Other exports combined several elements in one image (the testimonial header, the carousel arrows and the social icons), so the script detected each element's boundaries and cropped it into its own file. Text from those images is rendered as real HTML text so it stays sharp and accessible.

**Design tokens.** Colours, fonts, corner radii and shadows from the Figma spec are defined once in `:root` and reused everywhere, so changing the theme means editing one place.

**Overlapping layout.** In the "Digital Landscape" section, the cards overlap the illustration panel, as in the design. On desktop the panel is absolutely positioned, and on smaller screens it becomes a normal stacked block.

**Accessible components without libraries.** The accordion uses `aria-expanded`, `aria-controls` and the `hidden` attribute. The carousel uses `aria-roledescription` and announces slide changes politely. Form errors are linked to their fields with `aria-describedby`, and the first invalid field receives focus when the form is submitted.

---

## Responsive breakpoints

| Range | Layout |
|---|---|
| ≥ 1101px | Desktop: 4-column services and two-column sections |
| 901–1100px | Small desktop / tablet landscape: 2-column services |
| 641–900px | Tablet: sections stack, footer uses 2 columns |
| ≤ 640px | Mobile: single column throughout |

---

## Possible improvements

- Connect the contact form to a backend or form service (for example Formspree or a serverless function).
- Play the testimonial video in an accessible modal once a video source is available.
- Add automated Lighthouse and axe accessibility checks in CI with GitHub Actions.
- Self-host the fonts to remove the third-party request.
- White text on the brand blue (`#0078FF`) has a contrast ratio of 4.1:1, which meets WCAG AA for large text but falls just short of the 4.5:1 required for normal-size text. A slightly darker blue such as `#006FEB` would pass, but it would need sign-off because it changes the brand colour.

---

## Credits

- Design: Osumare (Figma design file supplied with the assignment)
- Illustrations and icons: supplied with the design
- Developed by **[Your Name]**: [LinkedIn](#) · [Portfolio](#)
