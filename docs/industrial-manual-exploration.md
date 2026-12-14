# Industrial Manual / Black Press — homepage exploration

This is a design-only draft, independent of the Engineer's Outpost PR #606. Do not merge it as a production redesign before choosing a direction.

## Review locally

Use the repository's supported Node and pnpm versions.

```sh
git fetch origin feat/black-manual-design-exploration
git switch --track origin/feat/black-manual-design-exploration
pnpm install --frozen-lockfile
pnpm exec astro dev
```

Open http://localhost:4321/prototypes/industrial-manual/ (or the port Astro reports).

The isolated route is marked noindex; it is not linked from the live homepage. It imports the existing site fonts and tokens. The picker is review chrome only. Click a variant, use 1–3, or use the left/right arrow keys. The selected variant persists in the URL (?v=1, 2, or 3).

## Directions

| Variant | Axis | Tradeoff |
| --- | --- | --- |
| Black Manual (default) | Heavy condensed heading, sparse three-by-two index, small speaker/coil relief | Most expressive while retaining a practical homepage; the relief is a provisional design mark |
| Iron Press | Pixel display typography, split-page technical index, small mechanical schematic | Closest to the current site's retro identity; quieter visual impact |
| Brutal Signal | Oversized headline, horizontal index, abstract automap linework | Most graphic, least descriptive navigation |

## Agreed creative constraints

- Preserve the short introduction verbatim: "I build data infrastructure, tools for engineers, and systems."
- Preserve the six current navigation destinations and independent personal-site character.
- Industrial manual supplies structure; dark brutalism supplies composition; underground doom metal supplies art direction.
- Original, restrained black-press motifs and classic DOOM/Quake references. No full-page art, cinematic corridors, eclipses, monoliths, hazard stripes, crosses, religious symbols, fake HUDs, or distress effects on body text.
- The current decorative SVGs are small composition studies, not finished woodcut or raster illustrations. Develop original artwork only after selecting a layout. No licensed game or record-cover assets.
- Retain charcoal, bone, ember, existing self-hosted fonts, square geometry, high contrast, and generous negative space.

## Design-engineering approach

Adapt [Emil's prototype skill](https://github.com/emilkowalski/skills/tree/main/skills/prototype) and [design engineering skill](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng): isolated review surface, divergent layout axes, instant switching, real destinations, no entrance animation, stationary link targets, short explicit transitions, fine-pointer-only hover feedback, keyboard focus and reduced motion. The picker uses the published appearance, positioned at top to avoid obscuring the footer. The static layouts switch via data attributes instead of remounting.

## Verification before promotion

- [ ] Run the project's production build, tests and Astro check.
- [ ] Compare at 320, 390, 768, 1024 and 1440px using the actual fonts.
- [ ] Test all six navigation destinations, keyboard focus, skip link, picker, URL persistence, reduced motion and touch behavior.
- [ ] Confirm no horizontal overflow or layout shifts; inspect contrast and the artwork at all sizes.
- [ ] Choose one design, refine original artwork, promote only that design into HomePage.astro and the production styles; update DESIGN.md to match.
- [ ] Remove the prototype route, its CSS and this temporary review harness before merging the selected production implementation. No changes to existing PR #606 are required.

The draft is source-level exploration; browser execution and build/test validation are not yet performed.
