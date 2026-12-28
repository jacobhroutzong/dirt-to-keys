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

## GC Copilot

Every construction phase and rehab module has a local briefing. Open a phase, optionally describe the work, and tap **What am I about to miss?** A link expands the source lesson. Inspection checkboxes are personal reminders, never inspection approval. Individual quiz misses are available after the next submission. Existing best scores remain intact.

- `client/src/copilotContext.ts` builds an allowlisted context and computes flags. It uses the current track only, plus My Path state and counts. No field notes, names or contact details are included. The briefing ranks verbatim takeaways by overlap with the description, inspection gates, mistakes and quiz gaps. These are curriculum priorities, not measured failure frequencies. Completed lessons are excluded until the phase is fully read, when the panel switches to field review. Questions point to related reading without claiming to answer beyond the material.
- The budget split is illustrative. Rehab has no published local price ranges. Positive price and quantity checks work now. A component may supply a curriculum-backed `range` in its worksheet units for outlier checks. The estimator defaults to leave, so an untouched verdict is reported as unconfirmed.
- `client/src/Copilot.tsx` owns the panel and an in-memory cache of 32 successful rankings keyed by SHA-256 of the context and input. Photos are resized and re-encoded before transmission. Progress changes invalidate stale results. Local mode works offline once loaded.

### Optional AI and Relay

1. The default build needs no secrets or backend. For optional ranking first apply Relay's `copilot-limit.sql` to the existing dashboard D1 database, deploy its updated owner Worker and refresh its portfolio report.
2. In Cloudflare Pages use the `client` project root so deployment includes `functions/api/copilot.js` alongside the `dist/pages` output. Bind `RELAY_METER` to service `relay-owner-control`, named entrypoint `Meter`. Configure `OPENAI_API_KEY` only as a runtime secret, never a Vite variable. Set build variable `VITE_GC_COPILOT=1` and rebuild to expose opt-in ranking and photos. Static uploads alone cannot run the function. Use a private project with appropriate spending controls. The origin check is not authentication.
3. The function requests only three distinct source indexes and a photo relevance boolean from `gpt-6-luna`. No generated prose reaches the panel. Numbers, flags and the single action remain local. Relay reserves up to 30 attempts per UTC day across the whole app. No retries or larger-model escalation. Ledger records metadata and estimated list cost, with missing usage unpriced. Complimentary funding is not assumed. Review **Dirt → Keys / GC Copilot** in Relay after a successful opt-in request.
4. Remove the runtime key to stop inference. Unset the build flag and rebuild to hide the opt-in UI. Missing bindings, failed reservations, malformed output, network errors and rejected reports all leave the local briefing available.
