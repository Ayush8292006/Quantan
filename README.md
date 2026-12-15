# Quantan — Premium Website (static, no build step)

Open `index.html` in a browser. Koi npm install / build ki zaroorat nahi.
Hosting: poora folder kisi bhi hosting (Netlify, Vercel, cPanel, GitHub Pages) par upload kar do.

## Folder structure

```
quantan-premium/
├── index.html          Home (hero scroll animation, horizontal scroll, ROI, FAQ ...)
├── partner.html        Partner programme + earnings calculator
├── store.html          Spark / Pro / Ultra + spec comparison table
├── contact.html        Contact form + details
└── assets/
    ├── css/
    │   └── premium.css     Poora design system (colours :root me, type, sections, responsive)
    ├── js/
    │   ├── scroll.js       Smooth scroll engine (pinned scenes, left/right slides, horizontal scroll, drift rows)
    │   ├── ui.js           Intro curtain, header, menu, FAQ, counters
    │   ├── data.js         Products, kiosk locations  ← content yahin se edit karo
    │   ├── models.js       Spark/Pro/Ultra tabs
    │   ├── roi.js          Earnings calculator
    │   ├── locations.js    City filter + kiosk list
    │   └── contact.js      Form validation
    └── images/
        └── kiosk-pro.png / .webp
```

## Palette (premium.css → :root)
Night `#0D1207` · Forest `#151D0C` · Olive `#59602F` · Lime `#C6D378` · Ivory `#F6F2E6` · Paper `#ECE5D1`
Fonts: Bricolage Grotesque (headlines) + Manrope (body) — Google Fonts

## Client ko replace karna hai
- Stats (120+ kiosks, 18+ cities, 850K+ pages) — original project me placeholders the. `index.html` (Numbers section).
- Testimonials: sirf Prashant Wankhede wala real tha; baaki 2 placeholders.
- Kiosk photos: abhi teeno models ke liye same image hai. Spark / Ultra ki alag photo daalo.
- Contact form abhi sirf front-end hai — email / backend se jodna hoga (`contact.js`).
