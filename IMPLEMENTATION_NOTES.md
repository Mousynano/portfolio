# Implementation notes

The delivered website remains a dependency-free static Node.js build. Shared facts live in JSON, with bilingual Markdown case studies and native HTML links for locale navigation.

The EN/ID control uses one accessible switch with English as the unchecked state and Indonesian as the checked state. Its destination always points at the equivalent route. Click handling only remembers the preference; it does not intercept native navigation. Storage exceptions are caught. Space activation is supported alongside Enter.

Interest filters hide/show existing static cards and update their visible count and pressed states. With scripting disabled, every project is still readable.

Decorative visuals are separate from real product screenshots. Concept covers use no baked-in text, so surrounding alt text and captions can be localized. Illustration strokes, composition, palette, and motifs vary by project.

Web fonts are served locally with `font-display: swap`. See each OFL license in `public/fonts`.
