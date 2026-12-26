# Mahadev DJ Sound — Shadi, Baraat, Bhajan Sandhya & Satsang Sound

**Live Site:** [https://rakeshkumar132457.github.io/dj-sound/](https://rakeshkumar132457.github.io/dj-sound/)

A fast, bilingual (**English + हिन्दी**), editorial Next.js website built for **Mahadev DJ Sound** serving **Bhadrajun, Jasol, Balotra, Pachpadra, Siwana, Samdari, Kalyanpur, and Jodhpur (Rajasthan)**.

## Highlights

- **Warm Ivory Split Hero & 4-Occasion Stage Switcher**: Instant photo & real gear switcher covering *Shadi & Sangeet*, *Baraat Pickup*, *Bhajan & Jagran*, and *Satsang & Katha*, paired with an inline Hindi toggle and direct WhatsApp & Call CTAs.
- **Single-Row Accessible Occasion Tabs**: Non-wrapping horizontal `role="tablist"` with edge-fade scroll hints, keyboard navigation, horizontal package ledger rows under *All Programs*, in-place vehicle-checklist blueprints per occasion, and a native `<dialog>` gear modal.
- **Honest Vehicle Packing List & Budget Estimator**: Zero gimmicky equalizer charts — families pick their occasion, choose a plain-language venue size tier (or fine-tune with `−`/`+` guest buttons), and tap lighting, mic, and silent generator extras to see the exact equipment packing slip and approximate INR budget range.
- **Shadi vs. Devotional Sound Craft & Event-Day Timeline**: Side-by-side explanation of wedding dance sound vs. zero-whistle Bhajan Sandhya / Katha audio, plus a 4-step event-day commitment timeline.
- **5-Photo Bento Showcase & Native Lightbox**: Responsive asymmetric mosaic opening a keyboard-navigable native `<dialog>` lightbox.
- **Dual-Path Booking Hub (`EN | हिन्दी`)**: Zero-typing Tap-to-Call + 3 ready WhatsApp message presets for less tech-savvy families above an accessible bilingual form with post-interaction validation (`:user-invalid` + ARIA live-region sync).

## Update Business Contact Details

Edit `DJ_CONFIG` once in [`src/data/mahadev.ts`](src/data/mahadev.ts) (`whatsappNumber`, `phoneDisplay`, `address`, `serviceAreas`) to update every button, call link, and footer reference site-wide.

## Local Development & Scripts

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # Strict TypeScript check
npm run lint         # ESLint check
npm test             # Unit tests (rig estimator, packing list, bilingual WhatsApp & asset path)
npm run build        # Production Next.js build
npm run build:pages  # Static export for GitHub Pages (./out)
```
