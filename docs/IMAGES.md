# Image Bank Reference

All images live in `public/images/` and are referenced in presets as `/images/...`

Never use Unsplash or external image URLs. Always use this bank.

---

## Trade Image Map

### Plumbing / Gas

| Use | Path |
|-----|------|
| Hero | `/images/plumbing/hero.jpg` |
| Gallery | `/images/plumbing/bathroom-plumbing.jpg` |
| Gallery | `/images/plumbing/boiler-install.jpg` |
| Gallery | `/images/plumbing/boiler-system.jpg` |
| Gallery | `/images/plumbing/radiator.jpg` |
| Gallery | `/images/plumbing/plumber-working.jpg` |
| Gallery | `/images/plumbing/power-flush.jpg` |
| Gallery | `/images/plumbing/smart-thermostat.jpg` |
| Gallery | `/images/plumbing/system-boiler.jpg` |

---

### Builders / Construction

| Use | Path |
|-----|------|
| Hero | `/images/builders/site-hero.jpg` |
| Hero (alt) | `/images/builders/hero.png` |
| Gallery | `/images/builders/extension.jpg` |
| Gallery | `/images/builders/loft-conversion.jpg` |
| Gallery | `/images/builders/renovation.jpg` |
| Gallery | `/images/builders/bathroom.jpg` |
| Gallery | `/images/builders/kitchen.jpg` |
| Gallery | `/images/builders/newbuild.jpg` |
| Gallery | `/images/builders/decorating.jpg` |
| Gallery | `/images/builders/plastering.jpg` |
| Gallery | `/images/builders/tiling.jpg` |
| Gallery | `/images/builders/joinery-detail.jpg` |

---

### Electrical

| Use | Path |
|-----|------|
| Hero | `/images/electrical/hero.jpg` |
| Gallery | `/images/electrical/electrician.jpg` |

---

### Roofing

| Use | Path |
|-----|------|
| Hero | `/images/roofing/hero.jpg` |
| Gallery | `/images/roofing/roofing-work.jpg` |

---

### Landscaping / Gardening

| Use | Path |
|-----|------|
| Hero | `/images/landscaping/hero.jpg` |
| Gallery | `/images/landscaping/garden.jpg` |

---

### Joinery / Carpentry

No dedicated folder yet. Use builders fallback:

| Use | Path |
|-----|------|
| Hero | `/images/builders/site-hero.jpg` |
| Gallery | `/images/builders/joinery-detail.jpg` |
| Gallery | `/images/builders/kitchen.jpg` |

---

### Plastering / Decorating

No dedicated folder yet. Use builders fallback:

| Use | Path |
|-----|------|
| Hero | `/images/builders/site-hero.jpg` |
| Gallery | `/images/builders/plastering.jpg` |
| Gallery | `/images/builders/decorating.jpg` |

---

### Generic / Unknown Trade

| Use | Path |
|-----|------|
| Hero | `/images/generic/tradesperson.jpg` |

---

## Adding New Images

1. Add files to the correct trade folder under `public/images/<trade>/`
2. **Compress before committing** — see Image Optimisation below
3. Update the table above with the new path
4. Preferred format: JPG or WebP
5. Recommended sizes after compression: Hero 1920px wide · Gallery 1200px wide

## Image Optimisation

Stock images from Freepik (and most other sources) are 4–15MB each. **Always compress before use.**

Use `sips` — it's built into macOS, no extra tools needed.

### Hero images (1920px wide, 75% quality)
```bash
sips -Z 1920 -s format jpeg -s formatOptions 75 /path/to/image.jpg
```

### Service / gallery / portfolio images (1200px wide, 75% quality)
```bash
sips -Z 1200 -s format jpeg -s formatOptions 75 /path/to/image.jpg
```

### Compress a whole client folder in one go
```bash
# Hero first
sips -Z 1920 -s format jpeg -s formatOptions 75 /path/to/hero.jpg

# Everything else
for f in /path/to/folder/*.jpg; do
  sips -Z 1200 -s format jpeg -s formatOptions 75 "$f"
done
```

Typical result: 8MB → 250KB per image (97% reduction). Total folder goes from ~90MB to ~3MB.

> **Rule:** If a client drops images into the folder and they are over 500KB each, compress them before wiring up the preset.

## Logo Files

Client logos go in their trade folder or a new `public/images/<clientid>/` folder.
Reference as: `/images/<clientid>/logo.png`
