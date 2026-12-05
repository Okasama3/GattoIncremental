# GI-UX-005 — Toy upgrades and persistent props v0.1
Approved by Product Owner: 2026-12-05. "Approved GI-UX-005 v0.1. Publish all 24 toy assets and prepare the Master DEV handover."

24 native SVGs, 12 icons (32×32 transparent canvas) and 12 gameplay props (native sizes below). No raster dependencies. Pixel geometry, crispEdges, transparent canvas. Icons are standalone; props use cat logical pixel scale (64×48 reference). Scale uniformly, preferably integers. Props are separate from cats, not baked into character art.

| Toy | Prop grid | Suggested placement |
|---|---|---|
| yarn-ball | 18×17 | Ground near cat |
| feather-wand | 30×20 | Side foreground |
| catnip-mouse | 23×15 | Ground near cat |
| laser-pointer | 25×10 | Side foreground |
| jingle-ball | 15×15 | Ground near cat |
| stuffed-fish | 25×15 | Ground near cat |
| crinkle-ball | 17×16 | Ground near cat |
| toy-butterfly | 24×18 | Side foreground |
| cardboard-roll | 23×15 | Ground near cat |
| fluffy-pom-pom | 17×17 | Ground near cat |
| wind-up-mouse | 25×19 | Ground near cat |
| cat-tunnel | 40×25 | Behind cat, offset to side |

Developer proposal: show purchased toys around active cat, one visual prop per unlocked toy type (not per upgrade level); use fixed floor anchors, avoid cat hit target and overlap, responsive overflow handling (secondary props may be shown in a separate toy strip if necessary). No animation, upgrade costs, rarity, purchase rules, or gameplay changes included. Laser pointer is a physical device only; laser dot effect is not included. Butterfly is a toy, not a live animal. Tunnel behind cat. Accessible icon labels via DOM. Preview scene is illustrative, not final positioning.

Assets: public/assets/toys/icons/ and public/assets/toys/props/. All 24 Git blob hashes match original approved ZIP. Separate technical implementation proposal and PO approval required. Simulation and manual visual checks; no Playwright. No game code modified by designer.
