# GI-UX-002-B.1 — Expanded cat collection and animations v0.1
Status: approved for asset publication and handover, 2026-12-05.
PO decision: "Approved GI-UX-002-B.1. Publish all six modular cats and their animations, and prepare the Master DEV handover."
Original black-cat GI-UX-002-A art standard retained, unchanged. GI-UX-004 higher-detail alternative withdrawn. Six new cats:
| ID | Coat | Personality | Idle cycle (s) | Purr |
|---|---|---|---:|---|
| marmalade | Orange tabby | Affectionate | 2.8 | Hearts |
| pumpkin | Orange tabby | Sleepy | 5.0 | Vibration |
| cheddar | Orange tabby | Snarky, mischievous | 1.8 | Hearts and tail flick |
| winston | Blue British Shorthair | Distinguished | 4.0 | Vibration |
| mochi | Lilac British Shorthair | Relaxed | 5.5 | Rhythmic breathing |
| biscuit | Cream British Shorthair | Curious | 2.2 | Hearts |
## Asset contract
108 SVGs, 18 per cat, in public/assets/cats/<id>/. All six directories verified byte-for-byte against the approved archive by Git tree hash. Native transparent SVG pixel geometry; shared viewBox 0 0 64 48; preserve aspect ratio and use integer scale when possible. Original draft reconstructed the six rendered concepts into modular artwork; the approved reconstruction is authoritative.
12 components: body, head-ears, eyes-idle, eyes-blink, eyes-petted, muzzle, muzzle-happy, collar, tail-idle, tail-raised, tail-lowered, purr-effect (Mochi effect intentionally empty).
3 static references: idle-preview, petted-preview, purring-preview. 3 SMIL animation references: idle-animated, petted-animated, purring-animated. All files .svg. Layer order: tail, body, head-ears, eyes, muzzle, collar, purr effect. All six idle animation files include all three tail poses; blink and breathing included. 12 discrete frames per reference cycle. Petting reference 0.8 s, purring reference 1.6 s; reference animations loop for inspection.
## Developer acceptance criteria
Use independent layers with runtime timing and interchangeable accessories; use animated references as visual guides rather than mandatory runtime implementation. Idle tail movement for every cat, including original cats when separately scoped/approved. Blink and breathe subtly; Cheddar retains snarky tongue expression and frequent tail flicks. Petting triggered by pointer/touch, one-shot or extended by repeated interaction; purring interruptible, then return to idle. Reduced motion uses static states without movement. Verify desktop and mobile, no stretching or horizontal overflow. Preserve original black cats, audio settings, save data and economy; no new rarity assignments, unlock conditions or balancing implied. Simulation tests for state transitions plus manual visual/playback testing; no Playwright. Separate PO implementation approval required.
## Integrity
Approved ZIP SHA-256: 8491bcd81af7107a80c6d1b4e832477c0e0baf16f3336c3205dc6b7ae7b456dd
Git directory tree hashes:
- biscuit: f060224cc9e5c646afbba6b97aaa3f1b70bdf480
- cheddar: 7a33269cc879d017983fe22bda2fa181fc95c399
- marmalade: 166d8451f62fa8579aa6ae98f1174dd1b8b71719
- mochi: 408330a1b6c982b042c4d18fdfea030bbedd8d88
- pumpkin: 13153a52dc43c230ff937f4c3324ad6a4b4fa7af
- winston: 9451e7a268305b12e4e6032c1de950a2bdb5606f
Only SVGs and governance docs published; original HTML preview and PNGs remain in approved draft archive. No game code changed.
