# Wedigiting: design system

Direction dealt by tasteskill: **Colour chapters** (seed 1918519207), palette kept from the brand.

## Concept card
- **Idea:** every idea dips into Wedigiting's orange and comes out as growth. The site is a run of
  flat colour chapters (paper, ember, charcoal), and things rise from a waterline.
- **Idea sentence:** on this page, Wedigiting's own promise ("we turn digital ideas into business
  growth") becomes a headline cut by a waterline: above it the idea, below it the orange.
- **Signature:** the hero headline rises line by line from behind its baseline; the seam between the
  paper and ember fields cuts through the second line and bobs very slowly at rest.
- **Live thing:** the eleven services sit in a deck; every card has "Add to my brief". The page counts
  the picks and writes the WhatsApp message or email for the visitor (real content, works by thumb,
  falls back to the contact page without script).
- **Emotion:** confident, warm, direct. A team that does the work.
- **Motion verb:** rise from the waterline. Fills rise from the bottom of buttons, words rise from
  their baselines, sections rise into place.
- **Screenshot:** the first screen: two lines of type split by the paper/orange seam.

## Palette (roles)
| Role | Hex | Use |
| --- | --- | --- |
| char | #0e0d0c | dark chapters, ink on paper and ember |
| char-2 / char-3 | #1c1a18 / #2a2724 | tone steps inside dark chapters |
| paper | #efeeea | light chapters, ink on charcoal |
| paper-2 | #e2e0da | tone step inside light chapters |
| ember | #ff5a1f | the brand field and the primary action |
| ember-2 / ember-3 | #ff7a45 / #e8480f | tone steps of the ember field |
| ember-ink | #c2380a | orange text on paper (large sizes only) |
| stone | #a7a198 | secondary notes on charcoal only |

Text on ember is always char. Running text is always the full ink of its field.

## Type
One family: **Bricolage Grotesque** (variable: wght, wdth, opsz). Display 600, tracking -0.04em,
leading 0.92, sentence case. Text 400, emphasis 500, leading 1.5.
Five steps: small 13-14px, body 17-19px, lead 20-26px, head 32-64px, display clamp(2.2rem, 9vw, 8.5rem).

## Grid and rhythm
12 columns, margins 20px / 40px / 56px, max width 88rem. Chapters are full-bleed fields butted
together with no divider; inside them 112-200px of padding. Headings share one left edge.

## Shape
Square corners on buttons, pictures and fields. The brand mark keeps its rounded square.

## Motion
One ease: cubic-bezier(0.16, 1, 0.3, 1). Entrances: heading, text, picture, 70ms apart, rising 24px.
Buttons: a contrasting fill rises from the bottom edge on hover. Reduced motion: no travel, no pin,
no idle bob, everything visible.

## Decisions
- The hero keeps the brief's full sentence, set in two lines on every width.
- Studio concepts are labelled as concepts; no clients, numbers or quotes are invented.
