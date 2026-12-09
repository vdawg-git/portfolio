# Ember CRT grid — visual design spec

**Status:** Design target; not an implementation plan.  
**Reference:** [zed.dev](https://zed.dev/) as viewed during this discussion. Borrow its *page-wide grid grammar*, not its paper aesthetic, content, or branding. If the reference site changes, the description below is the source of truth.

## Goal

Give this portfolio a single, coherent frame that feels like an old-school CRT ember display. Sections should sit within a continuous grid, rather than read as isolated floating cards. The frame should be more pronounced and more retro than Zed's fine, pale rules, yet leave the work and text easy to read.

The core translation is **Zed's structural grid → dark screen, warm ember rules, plain glowing diamond intersections**. Major section boundaries use **bold double rules**; the ruler-like edge markings in the reference are **not** part of this design.

## Visual grammar

1. **One continuous page frame.** Establish aligned left and right rails around the content. Carry those axes through the header, hero, project area, and footer where the layout allows. Horizontal rules mark section boundaries and meet the rails; adjacent sections share a rule instead of each drawing a doubled edge. Interior columns and card divisions align with this same geometry. The eye should be able to trace the grid down the page.
2. **Retro borders with a hierarchy.** Make the outer frame and major section breaks conspicuous; keep inner cell dividers quieter. Use crisp, bold double rules for major section breaks and the outer frame; use quieter single dividers for interior cells. Do not give every tile a heavy box: a field of independent thick rectangles would lose the shared-grid effect.
3. **Ember diamonds.** Place small, simple lozenges at selected rail/rule intersections and major section corners. They should read as warm glowing embers: a single diamond shape with a restrained halo, **no inner marks, nested diamonds, rivets, labels, or extra ornament**. Use them as punctuation, not at every cell intersection. They are decorative, not controls.
4. **CRT surface, not paper.** Keep the near-black screen and warm orange/amber/ochre palette already present in the site. Replace Zed's drafting-paper feel with very subtle CRT cues: existing scanlines, grain, dim phosphor bloom, and dark recesses. Any grid visible in empty space should feel like a faint display trace, not graph paper, notebook rulings, beige texture, or ruler/tick-mark decoration along the edges. Avoid a loud all-over mesh.
5. **Depth without blur.** The rules should remain sharp at their center; a soft, low-opacity glow can surround active or major lines and diamonds. Keep static framing stable—no constant flicker required. Content, links, focus indicators, and images must stay clearer than the decoration.
6. **Content sits within the grid.** Give headings, descriptions, project cards, and calls to action comfortable insets from the rules. Where the project list divides into cells, use shared dividers and aligned edges rather than unrelated card borders and gaps. Let the grid and pixel headlines carry the terminal character; do not make all body copy monospace or every surface equally bright.
7. **Readable type hierarchy.** Replace the site's pixel/monospace body font with a normal, legible sans-serif stack (prefer system fonts over a new external font dependency). Keep the existing pixel-style `DepartureMono` for headings and prominent display headlines. Body paragraphs, project summaries, navigation labels, controls, and long-form prose should use the readable body face; reserve monospace for code and deliberate small technical accents.

## Where it applies

- **Shared shell:** navigation/header, main content frame, section transitions, footer.
- **Home (`/`):** hero-to-intro-to-project transitions and the project grid.
- **Projects (`/projects`):** heading and the same project grid treatment.
- **Project details (`/projects/[slug]`):** carry the framing language into article/media sections without forcing prose into tiny cells.

The existing dark palette, `DepartureMono` headline font, scanlines, grain, warm text glow, and project-card border experiments are starting material, **not** a finished realization of this spec. Consolidate them into one border system when implementation is requested; avoid stacking new effects atop old ones until contrast and density are checked.

## Responsive and accessibility constraints

- On narrow screens, keep a legible two-rail frame and section dividers, but reduce or drop interior columns where needed. Diamonds must not clip, overlap text, or cause horizontal scrolling.
- Decoration must not change reading order or intercept pointer/keyboard input; mark purely decorative DOM elements as hidden from assistive technology.
- Keep text and interactive states legible against the dark screen. Glow and scanlines must not wash out copy, code samples, or focus outlines.
- Honor reduced-motion preferences if any motion is introduced. The intended effect must still work with motion disabled.
- Prefer a small shared set of spacing, line, and color tokens so the grid aligns across routes; resist one-off border values per component.

## Acceptance checks

- At desktop width, the same vertical axes and horizontal section boundaries are visible from the top of the page through the footer; the grid feels continuous rather than like separate cards.
- Major borders are bold double rules, more substantial and retro than the Zed reference, while inner divisions remain subordinate.
- Intersections use only simple ember diamonds and a restrained glow; there are no drafted corner marks, ruler ticks, or ornate crosshairs.
- The surface reads as an old CRT with warm phosphor light, **not** cream paper or a bright graph-paper grid.
- Home, projects listing, and project details share the visual grammar; the site still reads cleanly at mobile width and under reduced motion.
- Body copy uses a conventional legible sans-serif; headings retain the pixel font. Code remains monospace.
- Existing content, navigation, project links, and focus states remain usable.

## Open decisions before implementation

- Should diamonds mark every *major* section break or only the most important ones? Start sparse and add only if the page needs rhythm.
- How far should the framed grid extend on long project-detail pages: around the whole article, or primarily at section boundaries? Preserve reading comfort over symmetry.
