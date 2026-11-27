# The Hair Patch Studio · Byline (React + Vite)

The Hair Patch Studio's website, built in React + Vite on the layout, typography and motion of the
Byline template.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

## Structure

- `src/pages/<Page>/` – one component per page section. `JournalItem` and `ServicesItem` are the
  templates for `/journal/:slug` and `/services/:slug`.
- `src/data/journal.js`, `src/data/services.js` – the guides and services (rich text bodies included).
  Add an entry and its page, cards and lists update automatically.
- `src/components/` – layout (`Page`, `SiteNav`, `SiteFooter`), `RichText`, `FLink` and interactive pieces.
- `src/lib/motion.js` – shared animation presets (Motion for React).
- `src/styles/framer.css` – the template's design tokens, type presets and breakpoint layouts.
- `public/img/` – imagery. The Journal illustrations were supplied by the studio; the service covers
  are licensed stock photos; client photos and service photos are The Hair Patch Studio's own.

## Build tools

`build-tools/` holds the one-off scripts that converted the template's markup into these components
(`p4_gen.py`), wrote the studio's copy into it (`p4_content.py`) and produced the images
(`p4_images.py`, `p4_assets.py`). The source in `src/` is now edited directly.
