# ZOCA website — GitHub Pages starter

Responsive multi-page static website built with plain HTML, CSS and JavaScript.

## Pages
- `index.html` — homepage, three-stage Attention / Desire / Action section, services teaser, portfolio links, trusted-by placeholders, showreel placeholder and FAQ.
- `about.html` — Lucas & Zoé introduction, client logo placeholders and testimonials.
- `services.html` — service overview, four service cards and scroll-progress process timeline.
- `portfolio.html` — portfolio landing page with four category links.
- `hospitality.html`, `destinations.html`, `brands.html`, `business.html` — individual image galleries.
- `get-a-quote.html` — name, phone, company, email and project details form plus FAQ.

## Publish
1. Create a new GitHub repository (for example `zoca-website`).
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Before launch
- Images are remote Unsplash placeholders. Replace them with your own licensed assets.
- Replace client logo and testimonial placeholders with approved material.
- Replace the showreel placeholder with your real video.
- In `script.js`, replace `Zocabusiness@gmail.com` with the correct enquiry email. The current form opens the visitor's email application; it does not store submissions. For a server-side form, connect Formspree, Basin or another form endpoint.
- Add social links and any required legal/privacy pages.

The palette uses warm cream, olive and clay tones. The layout is responsive. The AIDA section presents three stacked horizontal stages, and the services process includes a scroll-driven progress line on desktop.


## Portfolio and partner-page layout update
- Portfolio carousel thumbnails use square `object-fit: cover` image frames.
- Partner detail pages share an editorial template: centered title and introduction, horizontal hero image, project-scope labels, sticky text beside three vertical images, and a five-image square mosaic.
- Mosaic images open in a black fullscreen viewer with previous/next controls, Escape to close, and arrow-key navigation.
- Replace the placeholder partner copy and project-scope labels individually as project information is finalized.
