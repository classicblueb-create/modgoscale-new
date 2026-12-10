# Free Resources cover style ("Catalogue plate")

Covers are 1200x630 SVG, text-free, one drawing per article.

- Ground: paper `#F9F8F4` with a faint dot grid and four corner registration ticks.
- Line: ink `#1A1A18`, 2.5px, round caps. Soft fill `#EFEDE6`, white `#fff` for raised shapes.
- Accent: one orange `#FF6A2A` element per cover, the thing the article is about.
- Dashed line = the "before", rough, or in-progress state. Solid line = the result.
- The drawing must be specific to the article (a hand skeleton for MediaPipe, a timeline for a video editor), never a generic blob or glow.
- No caption, no title inside the image. The card carries the words.

`docs/cover-generator.py` holds the 14 drawings as code. Run `python3 docs/cover-generator.py <outdir>`,
then copy the SVGs to `public/resources/` and add `coverImage: "/resources/<id>.svg"` to the entry.
Entries without a `coverImage` still render with a category icon tile.
