# Dirt → Keys

**Learn to build a house from the ground up — and learn to rehab one, part by part.**

Dirt → Keys is an A–Z house-building and rehab school built around one goal: understand every phase well enough to do it yourself, or subcontract it knowingly. It pairs with a long-term path from BRRRR flipping to general contracting. A switcher at the top moves between the two tracks.

## Track 1 — New construction (12 phases, in true construction order)

1. Land & permits
2. Site work
3. Foundation
4. Framing
5. Roof & dry-in
6. Building envelope
7. Rough MEP (plumbing / electrical / HVAC)
8. Insulation
9. Drywall
10. Finishes
11. Punch list & certificate of occupancy
12. The GC business

Each phase has a step-by-step construction sequence, 3 lessons (36 total), inspection gates, classic mistakes, trade vocabulary, fieldwork, a scored quiz, field notes, and a DIY-vs-subcontract verdict you can override with your own call.

## Track 2 — Rehab (15 modules, 25 components)

A full A–Z rehab guide walking every part of a house — roof to termites — in the spirit of J Scott's *Estimating Rehab Costs*. Each module teaches both sides of the work: how to scope and price that part of the house with your own local numbers, and how to rehab it yourself or subcontract it knowingly. Lessons, quizzes, DIY-vs-sub verdicts, and fieldwork included, with progress saved separately from the new-build track.

It also includes a 25-component **Estimator** worksheet: leave / repair / replace verdicts, quantities, unit prices, contingency, and a maximum-allowable-offer deal check.

## My Path

The personal guide includes field checklists, a subcontractor roster, project records and links into both tracks and the estimator. Progress, notes and roster entries stay in this browser under the existing `dirt-to-keys:` storage prefix.

## Also included

- **GC Playbook** — budget worksheet driven by your numbers, estimating / sub-hiring / contracts / licensing checklists, and a DIY-vs-sub map
- **S-Tier Library** — verdicts on the books and courses actually worth it (Taunton / Fine Homebuilding canon, Lstiburek's climate Builder's Guides, owner-builder courses), including which high-ticket unaccredited academies to skip

## Status

In active development. Progress, scores, decisions, and notes save and resume where you left off.

## Build the Cloudflare Pages client

Use Node 24. In `client/`, run `npm ci`, `npm test`, then `npm run build`. Run `npm run dev` for local development. Publish only `client/dist/pages/` to the existing dirt-to-keys Pages project. Test the three tracks, lesson photos, local progress after reload and estimator entry before publishing.

The Pages client uses React, Vite and local browser storage. The curriculum is in `client/src/curriculum.ts` and `client/src/rehab.ts`. The My Path components in `client/src/MyPath.jsx` were recovered from the three-track Pages export. The original Muse Space SDK, server and Drizzle files at repository level are historical and are outside this browser build.
