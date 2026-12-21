# Al Yaqoot Fashion — Angular website

Boutique At Home: ladies ethnic wear with free home-visit booking.
Built with Angular 18 (standalone components). Every component has its own `.html`, `.css` and `.ts` file.

## Run it

Owner WhatsApp number and phone are set in `src/app/shared/data.ts`.

Requires Node.js 18.19+ (or 20+).

```bash
npm install
npm start
```

The site opens at http://localhost:4200

## Open in VS Code

```bash
code .
```

## Project layout

```
src/
  index.html, main.ts, styles.css        global page, bootstrap, shared styles
  app/
    app.component.*                      page shell (sections in order)
    header/        announcement bar + sticky header
    hero/          hero section
    how-it-works/  3 steps
    collection/    filters, search, sort, product grid, quick view
    why-us/        4 benefits
    reviews/       3 customer reviews
    booking/       home-visit form, LocalStorage, WhatsApp
    visit-bag/     floating bag button, modal, toast
    footer/
    shared/
      models.ts        types
      data.ts          products, reviews, steps (edit here)
      visit.service.ts shared Visit Bag state
      stars.pipe.ts    rating to stars
```

Bookings are saved in the browser's LocalStorage under the key `yaqoot_bookings`.

## Homepage design notes

- Fonts: Cormorant Garamond (headings, nav, buttons) + Jost (body), loaded from Google Fonts in `src/index.html`. Tokens `--font-head` / `--font-body` are in `src/styles.css`.
- Images: `src/assets/images/hero-model.jpg` (hero photo) and `al-yaqoot-logo.jpg` (logo).
- Homepage statistics, Customer Love photos/highlights: edit `SITE_STATS`, `HOME_VISIT_PHOTOS`, `HOME_VISIT_HIGHLIGHTS`, `REVIEWS` in `src/app/shared/data.ts`.
- Reusable popup: `src/app/shared/modal/`; the four feature popups live in `src/app/features/`.
