# Atlas dark: draft palette

**Status: approved 2026-12-22, shipped in `tokens.css` as `atlas-dark`.** The Figma file ("Atlas Design System, Light v0.1") says dark mode is not started, so these are proposals, not design values. All but the four tinted fills reuse existing Atlas palette steps. Visual preview: `ATLAS_DARK_DRAFT.html`.

| Role | Atlas light | Proposed dark | Palette step |
|---|---|---|---|
| Page | `#FCFCFA` | `#100D0A` | Noir 100 |
| Card, modal, menu, sidebar | `#FCFCFA` / `#F6F6F4` | `#1C1714` | Noir 80 |
| Field, row hover | `#F6F6F4` / `#F0EFED` | `#2A2522` | Noir 60 |
| Pressed, selected, field hover, tooltip | `#E5E4E3` / `#F0EFED` / `#2A2522` | `#3C3733` | Noir 40 |
| Text primary | `#100D0A` | `#FCFCFA` | Mist 20 |
| Text secondary | `#656360` | `#A7A4A1` | Grey 40 |
| Text tertiary (not on selected rows) | `#7B756E` | `#8F8C88` | Grey 60 |
| Text disabled | `#8F8C88` | `#7B756E` | Grey 80 |
| Text brand, links | `#414CA5` | `#AFBAFF` | Brand 0 |
| Text danger / success / warning | step 800 | `#FC928A` / `#77CB84` / `#E1A948` | step 400 |
| Icon danger / success / warning | step 700 | `#EE716B` / `#4CB663` / `#CC900F` | step 500 |
| Border subtle / default / strong | `#E5E4E3` / `#D6D6D4` / `#C0BDBA` | `#3C3733` / `#504C49` / `#656360` | Noir 40 / Noir 20 / Grey 100 |
| Control outline, switch off | `#8F8C88` | `#8F8C88` | Grey 60 |
| Focus ring | `#414CA5` | `#919CF5` | Brand 10 |
| Primary fill / hover | `#414CA5` / `#2D3891` | `#5560B9` / `#414CA5` | Brand 60 / 80 |
| Primary border | `#7D88E1` | `#7D88E1` | Brand 20 |
| Danger fill / hover | `#91312F` / `#692422` | `#B9423F` / `#91312F` | Error 700 / 800 |
| Tinted fill danger / success / warning / brand | step 50 | `#3F1D1A` / `#132F18` / `#35260C` / `#24264C` | **new**: 45% of the darkest step over the card |

Shadows keep the Atlas geometry in black at 40 / 45 / 50 / 60%. Backdrop: black at 60%.

## Contrast (WCAG 2.2)

| Pair | Page | Card | Field / hover | Selected |
|---|---|---|---|---|
| Text primary | 18.86 | 17.30 | 14.75 | 11.44 |
| Text secondary | 7.81 | 7.16 | 6.11 | 4.74 |
| Text tertiary | 5.79 | 5.31 | 4.53 | 3.51 (do not use) |
| Text brand | 10.42 | 9.55 | 8.14 | 6.32 |
| Text danger | 8.87 | 8.14 | 6.94 | 5.38 |
| Text success | 9.83 | 9.02 | 7.69 | 5.97 |
| Text warning | 9.20 | 8.43 | 7.19 | 5.58 |
| Focus ring | 7.64 | 7.00 | 5.97 | 4.63 |

Button labels: 5.44 on primary (7.30 hover), 5.22 on danger (7.62 hover). Status text on its own tint: 6.86 or better.

## To decide

1. **Primary fill:** `#5560B9` is 3.18:1 against the card. Keeping the light theme's `#414CA5` drops to 2.37:1, so buttons recede.
2. **Page tone:** the warm near-black `#100D0A`, or start one step up at `#1C1714` for a softer look.
