// The Rehab track: an A–Z guide through every part of an existing house,
// modeled on the 25-component framework of J Scott's "The Book on Estimating
// Rehab Costs" — but teaching both halves of the job: how to estimate each
// component with your own local numbers, and how to actually rehab it
// yourself or subcontract it knowingly. No dollar figures are published as
// facts: prices are local and dated, so each module teaches the unit, what
// to measure, and what drives the number up or down.

import type { ChecklistGroup, Phase } from "./curriculum";
import demoImg from "./assets/rehab-demo.jpg";
import sidingImg from "./assets/rehab-siding.webp";
import plumbingImg from "./assets/rehab-plumbing.jpg";
import electricalImg from "./assets/rehab-electrical.jpg";
import kitchenImg from "./assets/rehab-kitchen.webp";
import bathImg from "./assets/rehab-bath.webp";
import floorImg from "./assets/rehab-floor.webp";
import paintImg from "./assets/rehab-paint.jpg";
import foundationImg from "./assets/foundation.jpg";
import roofImg from "./assets/roof.jpg";
import siteImg from "./assets/site.jpg";
import mepImg from "./assets/mep.jpg";
import drywallImg from "./assets/drywall.jpg";
import handoverImg from "./assets/handover.jpg";
import landImg from "./assets/land.jpg";

export const REHAB_PHASES: Phase[] = [
  {
    id: "r-scope",
    code: "RH-01",
    title: "Walk It, Scope It, Price It",
    tagline: "A rehab estimate is 25 small answers, not one big guess.",
    img: landImg,
    alt: "Surveyor in a hard hat and hi-vis vest assessing a property with surveying equipment",
    window: "Before you offer — the cheapest day of the whole rehab",
    components: "The framework itself · #22 Permits · #25 Miscellaneous",
    overview:
      "Every profitable rehab starts as a scope of work: a component-by-component list of what stays, what gets repaired, and what gets replaced. This module teaches the estimating method the whole track runs on — break the house into its 25 components, decide a finish level that matches the exit, measure each component in its natural unit, and price it with numbers you collect in your own market. Lump-sum guesses are how beginners lose money; line items are how you find it.",
    sequence: [
      { step: "Set the finish level from the exit", detail: "Rental-grade, retail-flip, or somewhere between? The ARV and the neighborhood set the spec — granite in a laminate street is a donation. Decide before you price anything." },
      { step: "Walk the 25 components in order", detail: "Roof to termites, outside to inside, top to bottom. For each: leave it, repair it, or replace it. Photograph everything; your photos are the scope's memory." },
      { step: "Measure in natural units", detail: "Roofing squares, siding squares, linear feet of gutter and trim, square feet of floor and paint, counts of windows, doors, fixtures. Units are what subs quote and suppliers sell." },
      { step: "Price with local numbers", detail: "Collect three data points per component over time: a sub's bid, a supplier's material quote, and your own past actuals. That notebook becomes your unfair advantage." },
      { step: "Add the invisible lines", detail: "Permits, dumpsters, utilities during the hold, insurance, contingency (bigger for older/heavier rehabs). The miscellaneous line is real money — budget it on purpose." },
      { step: "Run the deal math backwards", detail: "ARV minus rehab minus costs minus your margin = maximum allowable offer. If the seller's price beats your number, the estimate just saved you." },
    ],
    lessons: [
      {
        id: "r-scope-method",
        title: "The 25-component method",
        mins: 9,
        body: [
          "J Scott's framework in The Book on Estimating Rehab Costs divides a house into 25 renovation components: roof; gutters/soffit/fascia; siding; exterior paint; decks/porches; concrete; garage; landscaping; septic; foundation; demo; plumbing; electrical; HVAC; framing; insulation; sheetrock; carpentry (doors/windows/trim); interior paint; cabinets/countertops; flooring; permits; mold; termites; and miscellaneous. This track groups those 25 into 15 modules in the order work actually happens, so you learn to price and to perform each one together.",
          "The method's power is what it prevents. A single '$40k rehab' guess hides every assumption. Twenty-five line items expose them: you can see the roof is a replace, the HVAC is a repair, the kitchen is a reface. When a contractor bids, you compare his lines to yours and spot what's missing or padded. When the deal is tight, you know exactly which component to downgrade — and which ones (roof, foundation, sewer) you never downgrade.",
        ],
        takeaways: [
          "Never estimate a house; estimate 25 components and add them up.",
          "Every component gets one of three verdicts: leave, repair, replace.",
          "Your line items are also your contractor bid-comparison tool.",
        ],
      },
      {
        id: "r-scope-numbers",
        title: "Building your own price book",
        mins: 8,
        body: [
          "Published rehab prices — including the book's — are averages from someone else's market and year. Your job is to replace them with your numbers: for each component, track material cost per unit from supplier quotes, labor per unit from sub bids, and the all-in per-unit figure from jobs you've actually finished. Three columns, updated every project. Within a few rehabs your estimates stop being estimates and start being records.",
          "Separate material from labor even when a sub quotes all-in. It tells you where DIY actually saves money (usually labor-heavy, low-risk work like paint and demo), where it doesn't (material-heavy work like cabinets), and whether a bid is fair. And always carry contingency as its own line — the older the house and the deeper the rehab, the larger it should be — because walls in old houses are storage units for surprises.",
        ],
        takeaways: [
          "Track material, labor, and all-in per unit, per component, per job.",
          "DIY savings live in labor-heavy, low-risk components — prove it with the split.",
          "Contingency is a line item you protect, not padding you spend.",
        ],
      },
      {
        id: "r-scope-walk",
        title: "The walkthrough that finds the money",
        mins: 8,
        body: [
          "Walk in a fixed order so nothing gets skipped: roof and attic, exterior walls and grading, foundation and crawlspace/basement, then systems (plumbing, electrical panel, HVAC age plates), then room by room. Carry a flashlight, outlet tester, moisture meter, and phone camera. Read data plates — a water heater or furnace's age is printed on it, and age is a price.",
          "Hunt the deal-killers first: foundation movement, roof structure, sewer line, knob-and-tube or fuse panels, galvanized supply lines, mold, termite damage, unpermitted additions. Cosmetics are easy to price; systems and structure are where estimates die. If you can't verify a big-ticket item on the walk, price the worse case or make the offer contingent on inspecting it.",
        ],
        takeaways: [
          "Same walk order every time: top-down, outside-in, systems before cosmetics.",
          "Age plates on mechanicals turn 'looks fine' into a number.",
          "Unverifiable big-ticket items get worst-case pricing or a contingency clause.",
        ],
      },
    ],
    terms: [
      { term: "Scope of work (SOW)", def: "The written, component-by-component list of exactly what will be done — the contract behind every bid." },
      { term: "ARV", def: "After-repair value: what the house should appraise/sell for finished, from comparable sales." },
      { term: "Finish level", def: "The spec tier (rental-grade vs retail) set by the exit and neighborhood, decided before pricing." },
      { term: "Unit cost", def: "Price per natural unit — per square, per linear foot, per fixture — the atom of every estimate." },
    ],
    inspection: [
      "Permit triggers identified per component (structural, electrical, plumbing, roof) before offering",
      "Unpermitted work spotted and priced for legalization or removal",
      "Pre-offer inspection contingencies planned for sewer, foundation, roof structure",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "Estimating is the one job you never sub out — it's where the profit is made. Subs price work; you decide whether the deal exists.",
      learnFirst: "Walk three houses you don't buy and scope them fully. Free reps, real numbers.",
    },
    mistakes: [
      "Pricing from a per-square-foot rule of thumb instead of components",
      "Setting finish level by taste instead of ARV and comps",
      "Forgetting permits, dumpsters, holding utilities, and contingency",
    ],
    fieldwork:
      "Pick a listed fixer-upper near you. Walk it (or scope it from listing photos) through all 25 components, give each a leave/repair/replace verdict, and enter it in the Estimator worksheet with your best local unit prices. Then check: does the asking price survive your number?",
    quiz: [
      {
        q: "Why estimate by component instead of a lump sum?",
        options: ["It's faster", "It exposes assumptions and lets you compare contractor bids line by line", "Banks require it", "It makes the number smaller"],
        answer: 1,
        why: "Line items show exactly what's included, what's padded, and where a downgrade is safe — a lump sum hides all three.",
      },
      {
        q: "What should set your finish level?",
        options: ["Your personal taste", "The most expensive house on the street", "The ARV and neighborhood comps", "Whatever the contractor suggests"],
        answer: 2,
        why: "You get paid by the appraisal and the buyer pool on that street, not by your taste. Over-improving is a donation.",
      },
      {
        q: "On a walkthrough, which do you hunt first?",
        options: ["Paint colors", "Deal-killers: foundation, roof structure, sewer, panel, mold, termites", "Kitchen cabinet style", "Landscaping"],
        answer: 1,
        why: "Cosmetics are easy to price. Structure and systems are where estimates — and deals — die.",
      },
    ],
    estimate: {
      unit: "Per component, in its natural unit",
      measure: "The whole house, component by component, with photos",
      drivers: ["Finish level vs neighborhood", "Age and depth of rehab (contingency size)", "How much is hidden behind walls"],
      buildYourNumber: "Start the Estimator worksheet now and keep a price book: material / labor / all-in per unit for every component, updated from real bids and finished jobs.",
    },
  },
  {
    id: "r-demo",
    code: "RH-02",
    title: "Demo, Mold & Termites",
    tagline: "Open it up carefully — demo is where the house confesses.",
    img: demoImg,
    alt: "Worker with a sledgehammer demolishing interior walls in a dusty gutted room",
    window: "First week on site — before any other trade",
    components: "#11 Demo · #23 Mold · #24 Termites",
    overview:
      "Demolition is the cheapest labor on the job and the most informative: every wall you open either confirms your estimate or rewrites it. Done right, demo is surgical — protect what stays, remove what goes, contain dust and hazards, and discover rot, mold, termite damage, and mystery wiring while there's still time to re-price. Done wrong, it's a sledgehammer through a load-bearing wall or a live pipe.",
    sequence: [
      { step: "Hazards check before swinging", detail: "Age of house decides the risks: lead paint (pre-1978), asbestos in flooring/mastic/pipe insulation/popcorn ceilings, mold colonies. Test suspect materials; some removals legally require licensed abatement." },
      { step: "Shutoffs and protection", detail: "Kill power and water to work zones, cap lines, protect floors and fixtures that stay, seal dust barriers, set ventilation. Demo dust travels everywhere you don't seal." },
      { step: "Strip in order", detail: "Fixtures and cabinets first (salvage what's reusable), then flooring, then drywall/plaster, then framing that's truly non-structural. Keep the dumpster close and sorted — dump fees punish mixed loads in some areas." },
      { step: "Inspect what demo revealed", detail: "Subfloor rot, sill damage, termite galleries, mold extent, undersized or hacked framing. Photograph, measure, and update the scope and budget before closing anything back up." },
      { step: "Treat the biology", detail: "Fix the moisture source first, then remediate mold (small areas per EPA guidance; large or HVAC-involved areas go to pros). Termites: licensed treatment plus repair of damaged members — treatment without repair, or repair without treatment, both fail." },
    ],
    lessons: [
      {
        id: "r-demo-surgical",
        title: "Surgical demo: remove the plan, keep the house",
        mins: 8,
        body: [
          "Good demo starts from the scope, not the sledgehammer. Mark what goes and what stays — painter's tape X's on demo walls, protection on keepers. Know which walls carry load before touching them: walls parallel to joists and walls under beams or other walls are suspect until proven otherwise. When in doubt, open a small inspection hole and look, or pay an engineer for an hour — cheaper than a sagging ceiling.",
          "Work top-down and clean as you go: a tidy demo is faster, safer, and lets you actually see the structure you're exposing. Rent the right dumpster size once rather than two small ones, and price dump fees and haul distance into the estimate — demo's real cost is disposal, not swinging.",
        ],
        takeaways: [
          "Mark keep vs remove before starting; protect what stays.",
          "Assume a wall is load-bearing until you've proven it isn't.",
          "Disposal — dumpster, fees, haul — is demo's real line item.",
        ],
      },
      {
        id: "r-demo-bio",
        title: "Mold and termites: fix the cause, then the damage",
        mins: 8,
        body: [
          "Mold is a moisture report, not a cleaning problem. Bleach on a colony fed by a roof leak buys you a month. Find and fix the water source — roof, flashing, plumbing, grading, condensation — then remove contaminated porous material (drywall, insulation) rather than painting over it, clean hard surfaces, and dry the cavity before closing. Small isolated areas are DIY-able with containment and a respirator; large areas, sewage contamination, or growth inside HVAC ductwork belong to remediation pros, and some states license the work.",
          "Termites split into two bills: treatment (licensed pest control — liquid barrier, bait systems, or fumigation depending on species and region) and repair of eaten wood, which ranges from sistering a joist to replacing sill plates and studs. Get a wood-destroying-organism inspection in termite country before you buy, and budget both bills. Sellers' 'it was treated once' is not a warranty — ask for the bond/contract paperwork.",
        ],
        takeaways: [
          "Moisture source first, remediation second, close-up last.",
          "Porous moldy material comes out; it doesn't get painted over.",
          "Termites = treatment bill + repair bill. Budget both.",
        ],
      },
    ],
    terms: [
      { term: "Abatement", def: "Licensed removal of hazardous materials like asbestos or lead under containment rules." },
      { term: "Sistering", def: "Fastening a new member alongside a damaged joist/stud to restore strength." },
      { term: "WDO report", def: "Wood-destroying-organism inspection (termites, rot) — standard in termite regions." },
      { term: "Containment", def: "Sealed plastic barriers + negative air keeping demo dust/mold spores in the work zone." },
    ],
    inspection: [
      "Lead/asbestos testing done before disturbing suspect materials in older homes",
      "Structural removals permitted/engineered where required",
      "Mold remediation verified dry (moisture readings) before closing cavities",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Demo is the classic DIY savings — labor-heavy, low skill, immediate. But asbestos/lead abatement, large mold jobs, and termite treatment are licensed/pro work in most places, and structural demo needs engineering eyes.",
      learnFirst: "Respirator fit, dust containment, and how to read joist direction to spot load-bearing walls.",
    },
    mistakes: [
      "Gutting before testing for lead/asbestos in a pre-1980 house",
      "Treating mold cosmetically while the leak keeps feeding it",
      "Under-budgeting dumpsters and disposal fees",
    ],
    fieldwork:
      "Price a demo job without swinging anything: call two dumpster companies for delivered/pickup/tonnage pricing, and check your state/county rules for lead and asbestos in residential renovation. Enter your real disposal number in the Estimator.",
    quiz: [
      {
        q: "First step before demo in a 1965 house?",
        options: ["Rent the biggest dumpster", "Test suspect materials for lead paint and asbestos", "Remove the kitchen cabinets", "Shut off the water"],
        answer: 1,
        why: "Pre-1978 paint and many pre-1980 materials carry lead/asbestos; disturbing them untested creates legal and health exposure.",
      },
      {
        q: "Mold keeps returning after cleaning. Most likely cause?",
        options: ["Wrong brand of cleaner", "The moisture source was never fixed", "Not enough paint", "The house is too old"],
        answer: 1,
        why: "Mold is a symptom of water. Fix the leak/grading/condensation, remove contaminated porous material, dry, then close.",
      },
      {
        q: "A wall runs perpendicular to the ceiling joists and has another wall stacked above it. Treat it as…",
        options: ["Safe to remove", "Load-bearing until proven otherwise", "A plumbing wall only", "Decorative"],
        answer: 1,
        why: "Stacked walls perpendicular to joists commonly carry load. Verify with inspection holes or an engineer before removal.",
      },
    ],
    estimate: {
      unit: "Per room / per dumpster load, plus disposal fees",
      measure: "Rooms to gut, layers of flooring, dumpster size and haul distance",
      drivers: ["Hazardous materials (abatement)", "Plaster vs drywall, number of flooring layers", "Mold/termite extent found after opening"],
      buildYourNumber: "Get delivered dumpster pricing locally and track your crew-hours per room gutted; disposal + hours is your demo unit cost.",
    },
  },
  {
    id: "r-structure",
    code: "RH-03",
    title: "Foundation & Structure",
    tagline: "The component that can kill the deal — price it like it.",
    img: foundationImg,
    alt: "Crew pouring and finishing concrete for a house foundation",
    window: "Assess before offering; repair early in the rehab",
    components: "#10 Foundation · structural framing repairs",
    overview:
      "Foundation and structural problems are the rehab's tail risk: usually fine, occasionally five figures. Your job is to read the signs — cracks, settlement, water, rot, undersized or cut members — separate cosmetic from structural, and know when the answer is a specialist's report rather than your guess. Lenders and appraisers care about this component as much as you do; a flagged foundation can kill financing on the refi or sale.",
    sequence: [
      { step: "Read the cracks", detail: "Hairline shrinkage cracks are common; stair-step cracks in block, horizontal cracks, and cracks wider at one end suggest movement. Doors/windows out of square and sloping floors corroborate." },
      { step: "Chase the water", detail: "Most foundation damage is water damage: grading sloping toward the house, clogged gutters, downspouts dumping at the wall, hydrostatic pressure. Fix drainage before paying for structural repair." },
      { step: "Inspect the skeleton", detail: "Sill plates, joists, beams, posts: rot, termite damage, notches and holes from past trades, undersized spans, DIY 'repairs.' Probe suspect wood with a screwdriver." },
      { step: "Get the specialist when it matters", detail: "Structural engineer or foundation contractor for movement, bowing walls, or settlement — their letter also protects your exit with lenders and buyers." },
      { step: "Repair in the right order", detail: "Drainage and grading first, then structural repair (piers, wall anchors, sistering, sill replacement), then waterproofing and finishes. Never finish a basement over an active water problem." },
    ],
    lessons: [
      {
        id: "r-structure-read",
        title: "Reading a foundation like an investor",
        mins: 9,
        body: [
          "Foundations talk in cracks. Vertical hairline cracks in poured concrete are usually shrinkage and cosmetic. Stair-step cracks following mortar joints in block or brick, horizontal cracks mid-wall, and walls bowing inward point to lateral soil pressure or settlement — structural territory. Inside, the house corroborates: doors that bind, drywall cracks radiating from window corners, floors that slope toward one corner. One sign is a note; three signs are a budget line.",
          "Water is the usual author. Soil that stays saturated against a wall pushes, freezes, and rots sills. Before pricing piers and anchors, price the cheap fixes: regrade soil to fall away from the house, extend downspouts well past the foundation, clean and repair gutters. Many 'foundation problems' shrink dramatically once water stops arriving — and any repair installed against continuing water pressure is money buried.",
        ],
        takeaways: [
          "Crack pattern + interior symptoms together separate cosmetic from structural.",
          "Fix drainage before structural repair — water caused most of it.",
          "A specialist's report is also exit insurance for lenders and buyers.",
        ],
      },
      {
        id: "r-structure-repair",
        title: "Structural repairs: what pros do and what you can",
        mins: 8,
        body: [
          "The pro menu: helical or push piers to stabilize settlement, wall anchors or carbon-fiber straps for bowing walls, interior drain tile with sump for water management, sill plate and rim joist replacement for rot. These are engineered, warrantied, and priced per pier/per linear foot — and the warranty paperwork has real value at resale. This is sub-it-out work; your skill is scoping it, getting competing bids, and verifying the drainage plan around it.",
          "Your DIY lane is the wood skeleton above: sistering damaged joists, replacing rotted subfloor sections, adding proper joist hangers and bearing where past work cheated, leveling with shims and posts where appropriate. Learn load paths — roof to walls to beams to posts to footings — and never cut, notch, or remove a member whose job you can't explain. When a repair changes how loads travel, an engineer's stamp is cheap certainty.",
        ],
        takeaways: [
          "Piers, anchors, and drain systems: sub out, collect the warranty.",
          "Sistering, hangers, subfloor repair: learnable DIY with load-path literacy.",
          "If you can't explain a member's job, don't cut it.",
        ],
      },
    ],
    terms: [
      { term: "Settlement", def: "Foundation sinking unevenly, cracking walls and racking openings." },
      { term: "Hydrostatic pressure", def: "Water-saturated soil pushing against foundation walls — the bowing-crack culprit." },
      { term: "Sill plate", def: "The wood member sitting on the foundation that the framing bears on; rot here is structural." },
      { term: "Push/helical pier", def: "Steel piers driven to stable soil to lift/stabilize a settled foundation." },
    ],
    inspection: [
      "Engineer letter for structural repairs where permits/lenders require it",
      "Foundation repair permits pulled; warranty transferable to buyer",
      "Drainage corrections verified before finishes close anything in",
    ],
    diy: {
      verdict: "Sub it out",
      rationale: "Foundation stabilization is engineered, warrantied, equipment-heavy work — and the warranty is part of your exit value. DIY the drainage corrections and wood repairs above the foundation; sub the foundation itself.",
      learnFirst: "Crack-pattern literacy and grading/downspout drainage — the cheap fixes that prevent expensive ones.",
    },
    mistakes: [
      "Finishing a basement over an active water problem",
      "Paying for piers while gutters still dump water at the wall",
      "Ignoring a flagged foundation until the refi appraisal kills the loan",
    ],
    fieldwork:
      "On your next walkthrough, photograph every foundation crack with a coin for scale, check door swing and floor slope, and trace where every downspout discharges. Write the drainage fix list before you price any structural repair.",
    quiz: [
      {
        q: "Which crack pattern most suggests structural movement?",
        options: ["Hairline vertical shrinkage crack", "Stair-step cracks in block with doors binding upstairs", "A crack in the driveway", "Paint cracking on trim"],
        answer: 1,
        why: "Stair-step mortar cracks plus racked openings corroborate movement — that's specialist territory.",
      },
      {
        q: "Before paying for foundation piers, what do you fix first?",
        options: ["Interior paint", "Drainage: grading, gutters, downspout discharge", "Landscaping", "The driveway"],
        answer: 1,
        why: "Water against the wall drives most foundation damage; repairs installed against continuing pressure fail or overshoot.",
      },
      {
        q: "Why sub out foundation stabilization even if you could rent the equipment?",
        options: ["It's faster", "Engineered design plus a transferable warranty that protects your exit", "DIY is illegal everywhere", "Piers are too heavy"],
        answer: 1,
        why: "Lenders, appraisers, and buyers value the engineered, warrantied repair — that paper is part of what you're buying.",
      },
    ],
    estimate: {
      unit: "Per pier / per linear foot of wall or drain; drainage per downspout and grading load",
      measure: "Crack map, wall length affected, water entry points, sill/joist damage extent",
      drivers: ["Soil and water table", "Access (crawlspace vs basement vs slab)", "Engineer involvement and permit requirements"],
      buildYourNumber: "Collect per-pier and per-linear-foot bids from two foundation companies in your market; keep drainage unit prices separate — they're often the real fix.",
    },
  },
  {
    id: "r-roof",
    code: "RH-04",
    title: "Roof, Gutters, Soffit & Fascia",
    tagline: "Water management starts at the top — and so does the appraisal.",
    img: roofImg,
    alt: "Roof structure and shingles being installed on a house",
    window: "Early — dry the house in before interior money goes in",
    components: "#1 Roof · #2 Gutters, Soffit & Fascia",
    overview:
      "The roof is the largest single component most rehabs face and the one every appraiser, insurer, and buyer asks about first. Learn to judge remaining life, measure in squares, spec the full system (decking, underlayment, flashing, ventilation — not just shingles), and sequence gutters and soffit/fascia so water leaves the house instead of entering it.",
    sequence: [
      { step: "Judge remaining life honestly", detail: "Curling, granule loss, brittle shingles, patched valleys, daylight or stains in the attic. Insurers increasingly refuse old roofs — a roof at end-of-life is a replace line, not a hope." },
      { step: "Measure in squares", detail: "One square = 100 sq ft of roof surface. Measure footprint, adjust for pitch, add waste for hips/valleys/cuts. Count layers — tear-off cost depends on it." },
      { step: "Spec the system", detail: "Decking repair allowance, underlayment, ice/water shield where climate demands, drip edge, flashing at every penetration and wall, ridge ventilation balanced with soffit intake." },
      { step: "Gutters, soffit, fascia as one job", detail: "Fascia rot hides behind gutters; soffit is your attic intake vent. Replace rotted fascia, vent the soffit, size gutters and downspouts to actually move water away." },
      { step: "Verify from the attic", detail: "After install: daylight check, ventilation path clear, bath fans vented outside (not into the attic), no new stains after first rain." },
    ],
    lessons: [
      {
        id: "r-roof-estimate",
        title: "Estimating a roof like a roofer",
        mins: 8,
        body: [
          "Roofers think in squares and layers. Your estimate needs: total squares (surface area ÷ 100, pitch-adjusted, plus waste), tear-off layers, decking allowance (a per-sheet price for rot found underneath), pitch/steepness and stories (labor multipliers), and the flashing/ventilation package. A bid that only says 'new shingles' without decking allowance, underlayment spec, and flashing scope is a change order waiting to happen.",
          "Repair vs replace is an exit decision. A mid-life roof with a localized leak can be repaired and disclosed. An end-of-life roof on a flip or BRRRR will be flagged by the buyer's inspector, the appraiser, and the insurance underwriter — you will pay for it in price, credit, or a delayed refi. Replacing it yourself, with warranty paperwork, is usually the cheaper way to buy the same roof.",
        ],
        takeaways: [
          "Squares + layers + decking allowance + pitch = a comparable roof bid.",
          "Flashing and ventilation are the system; shingles are just the skin.",
          "End-of-life roofs get paid for at exit if you don't replace them first.",
        ],
      },
      {
        id: "r-roof-diy",
        title: "DIY roof or sub it? The honest math",
        mins: 7,
        body: [
          "Roofing is learnable and the labor savings are real — and it's also steep, hot, height work where a crew of four finishes in a day what takes a solo beginner a week of weather risk. The DIY case is strongest on a low-pitch, single-story, simple gable with good weather and a helper; weakest on steep, cut-up, multi-story roofs. Many experienced rehabbers sub the roof and DIY the gutters, soffit, and fascia repairs around it.",
          "If you sub it: verify license/insurance, get the decking per-sheet price in writing, confirm who pulls the permit, and collect the material + workmanship warranty. If you DIY it: fall protection is non-negotiable, tear-off and dry-in must be same-day capable (never open more roof than you can cover), and flashing details — valleys, chimneys, wall step-flashing — are where DIY roofs leak. Study those details before the first shingle.",
        ],
        takeaways: [
          "Crew speed is weather insurance; solo DIY stretches exposure.",
          "Decking allowance and warranty terms belong in the written bid.",
          "Flashing details, not shingle nailing, decide whether a roof leaks.",
        ],
      },
    ],
    terms: [
      { term: "Square", def: "100 sq ft of roof surface — the unit roofing is sold and bid in." },
      { term: "Tear-off", def: "Removing existing shingle layers down to decking before re-roofing." },
      { term: "Step flashing", def: "Individual metal pieces woven with shingles where a roof meets a wall." },
      { term: "Soffit/fascia", def: "The eave's underside (intake vent) and edge board (gutter mount) — rot hides here." },
    ],
    inspection: [
      "Roof permit and final where required; manufacturer warranty registered",
      "Attic ventilation balanced: soffit intake + ridge exhaust, bath fans vented out",
      "Gutter/downspout discharge directed away from foundation",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Sub steep/complex roofs to a crew; DIY simple low-pitch roofs only with fall protection and help, and DIY gutter/soffit/fascia work around either. Your estimating skill matters more than your shingling speed.",
      learnFirst: "Measuring squares with pitch/waste, and flashing details at valleys, chimneys, and walls.",
    },
    mistakes: [
      "Accepting a shingles-only bid with no decking allowance or flashing scope",
      "Leaving an end-of-life roof to be flagged at appraisal/insurance",
      "New roof over rotted fascia and unvented soffits",
    ],
    fieldwork:
      "Measure a roof from the ground: footprint, pitch estimate, layers visible at the eave. Compute squares with waste, then get one real roofer bid on a house and compare it line by line to your estimate.",
    quiz: [
      {
        q: "A roof measures 2,400 sq ft of surface. How many squares before waste?",
        options: ["12", "24", "240", "2.4"],
        answer: 1,
        why: "One square = 100 sq ft, so 2,400 ÷ 100 = 24 squares, then add waste for hips, valleys, and cuts.",
      },
      {
        q: "Which bid detail prevents the classic roof change order?",
        options: ["Shingle color", "A written per-sheet decking allowance for rot found at tear-off", "Crew size", "Start time"],
        answer: 1,
        why: "Rotten decking is discovered after tear-off; a pre-agreed per-sheet price keeps it from becoming a hostage negotiation.",
      },
      {
        q: "Why replace an end-of-life roof before a BRRRR refi?",
        options: ["It looks better in photos", "Appraisers/insurers flag it and you pay in credit, delay, or denial", "Shingles are on sale", "Tenants demand it"],
        answer: 1,
        why: "The roof gets paid for either way — on your terms with warranty paper, or at exit on theirs.",
      },
    ],
    estimate: {
      unit: "Per square installed, plus per-sheet decking and per-linear-foot gutters",
      measure: "Roof surface (pitch-adjusted), layers, pitch/stories, gutter linear feet, downspout count",
      drivers: ["Pitch and complexity (hips/valleys/dormers)", "Layers to tear off and decking condition", "Material tier vs neighborhood standard"],
      buildYourNumber: "Get per-square all-in bids from two roofers for a simple gable and a cut-up roof; the spread teaches you the complexity multiplier in your market.",
    },
  },
  {
    id: "r-exterior",
    code: "RH-05",
    title: "Siding, Exterior Paint, Windows & Doors",
    tagline: "Curb appeal is priced at the street — the envelope is priced by water.",
    img: sidingImg,
    alt: "Worker installing horizontal lap siding on a house exterior",
    window: "After roof/dry-in; before interior finishes",
    components: "#3 Siding · #4 Exterior Painting · #18 Carpentry (windows/doors, exterior half)",
    overview:
      "The exterior skin does two jobs: shed water and sell the house from the curb. This module covers siding repair vs replacement, exterior paint done as a system (prep is the product), and window/door decisions — repair, insert replacement, or full-frame — with the flashing details that keep walls dry behind all of it.",
    sequence: [
      { step: "Probe before you price", detail: "Siding hides sheathing rot, especially at window sills, grade level, and roof-wall junctions. Probe suspect areas; price sheathing repair allowance into siding work." },
      { step: "Repair, reside, or paint?", detail: "Sound siding with failed paint = prep + paint. Widespread rot, obsolete material, or a flip-grade curb-appeal reset = reside. Match the neighborhood's material standard." },
      { step: "Windows: repair, insert, full-frame", detail: "Broken glass, failed seals, and hardware are repairs. Insert replacements keep the frame; full-frame fixes rot and flashing but costs more and disturbs siding/trim. Count and measure every unit." },
      { step: "Flashing is the system", detail: "Head flashing over windows/doors, sill pans, tape/lap sequencing with housewrap. Most 'siding leaks' are flashing failures at openings." },
      { step: "Paint as a system", detail: "Wash, scrape, sand, prime bare spots, caulk joints (not laps), two finish coats. Prep hours are the estimate; paint gallons are the small part." },
    ],
    lessons: [
      {
        id: "r-exterior-envelope",
        title: "Siding and paint: prep is the product",
        mins: 8,
        body: [
          "Exterior paint fails from prep, not paint. The estimate that matters is labor: washing, scraping loose coating, feather-sanding, spot-priming bare wood, caulking gaps, masking, then two coats. A cheap paint bid is a prep shortcut that peels in two years — on a rental that's your maintenance call, on a flip it's the buyer's inspector photo. Spec prep explicitly in the scope and inspect before the first finish coat covers the evidence.",
          "Siding choice is a neighborhood equation: vinyl, fiber cement, engineered wood, and wood each have a market where they're expected and a market where they're a downgrade. Measure walls in squares, deduct large openings carefully (subs often don't), and include trim, corner boards, and housewrap/flashing in the scope — siding-only bids leak at every opening.",
        ],
        takeaways: [
          "Price paint by prep labor; inspect prep before finish coats hide it.",
          "Siding material must match the street's standard, not your preference.",
          "Trim, wrap, and flashing belong in the siding scope, in writing.",
        ],
      },
      {
        id: "r-exterior-windows",
        title: "Windows and exterior doors without the leak callbacks",
        mins: 8,
        body: [
          "Window math starts with a count and a verdict per unit. Fogged insulated glass is a sash/glass replacement, not a whole window. Rotted sills and frames push you to full-frame replacement, which also lets you fix flashing properly. Insert (pocket) replacements are faster and cheaper but shrink glass area slightly and inherit the old frame's sins. For rentals, durable mid-grade vinyl with good locks beats premium brands; for retail flips, match what comps show.",
          "Installation quality is flashing quality: sill pan or sloped sill with end dams, side flashing lapped shingle-style over the wrap, head flashing under the wrap above. DIY-able with care and a helper for large units; the failure mode is slow hidden rot, so learn the lap sequence cold. Exterior doors add threshold pan flashing and proper weatherstripping — a door that leaks at the sill rots the subfloor you just paid to fix.",
        ],
        takeaways: [
          "Verdict per window: repair glass/hardware, insert, or full-frame.",
          "Flashing lap sequence decides whether new windows rot the wall.",
          "Threshold pan flashing protects the subfloor at every exterior door.",
        ],
      },
    ],
    terms: [
      { term: "Insert replacement", def: "New window unit installed inside the existing frame — faster, keeps trim, inherits frame condition." },
      { term: "Full-frame replacement", def: "Window and frame removed to the rough opening — fixes rot/flashing, disturbs siding and trim." },
      { term: "Housewrap", def: "Weather-resistive barrier behind siding; must lap shingle-style with flashing." },
      { term: "Head flashing", def: "Metal/tape flashing over a window/door directing water out over the siding below." },
    ],
    inspection: [
      "Egress window sizes verified in bedrooms when replacing",
      "Tempered glass where code requires (near doors, tubs, low sills)",
      "Flashing inspected before siding covers it — photograph every opening",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Exterior paint and window inserts are strong DIY candidates; full residing is crew-speed work where DIY savings fight weather and ladder time. Flashing literacy is mandatory either way.",
      learnFirst: "Flashing lap sequence and paint prep discipline — both are invisible when done right and expensive when done wrong.",
    },
    mistakes: [
      "Painting over failed prep to save a day",
      "New windows flashed wrong, rotting the wall behind new siding",
      "Upgrading siding material past what the street pays for",
    ],
    fieldwork:
      "Count and measure every window on a house, give each a repair/insert/full-frame verdict, and price the set two ways: your DIY material cost vs an installed bid. Note the labor split — that's your DIY decision data.",
    quiz: [
      {
        q: "Exterior paint jobs usually fail because of…",
        options: ["Paint brand", "Skipped prep: scraping, priming, caulking", "Too many coats", "Wrong color"],
        answer: 1,
        why: "Coating over loose paint and bare wood guarantees peeling. Prep labor is the real estimate.",
      },
      {
        q: "Fogged glass in an otherwise sound window usually means…",
        options: ["Replace the whole window and frame", "Replace the insulated glass unit/sash", "Replace the siding", "Ignore it"],
        answer: 1,
        why: "Seal failure fogs the IGU; swapping glass/sash fixes it without full-frame cost.",
      },
      {
        q: "Most leaks at new windows come from…",
        options: ["The glass", "Flashing lap sequence errors at sill and head", "Window locks", "Screens"],
        answer: 1,
        why: "Water management at openings is a lapping puzzle; get the sequence wrong and the wall rots behind new siding.",
      },
    ],
    estimate: {
      unit: "Siding/paint per square or per sq ft of wall; windows/doors per unit by size",
      measure: "Wall area, window/door count and sizes, stories/ladder work, rot allowance",
      drivers: ["Stories and access (scaffolding/lifts)", "Rot found behind siding and at sills", "Material tier vs neighborhood"],
      buildYourNumber: "Track per-window installed prices by type (insert vs full-frame) and per-square siding/paint bids; your count-and-measure walk then prices the exterior in minutes.",
    },
  },
  {
    id: "r-site",
    code: "RH-06",
    title: "Concrete, Decks, Garage, Landscaping & Septic",
    tagline: "The outside-the-walls components buyers see and appraisers count.",
    img: siteImg,
    alt: "Excavator grading a residential building site",
    window: "Mid-to-late rehab; septic verified before purchase",
    components: "#5 Decks & Porches · #6 Concrete · #7 Garage · #8 Landscaping · #9 Septic System",
    overview:
      "Site components are where rehabs quietly bleed or quietly win: a cracked driveway in every listing photo, a deck that's a liability instead of an amenity, a septic surprise that eats the contingency whole. This module prices and sequences concrete flatwork, decks/porches, garage rehab, landscaping for curb appeal per dollar, and the septic system you verify before you own it.",
    sequence: [
      { step: "Septic: verify before closing", detail: "Tank size/age, pump records, drainfield condition, local point-of-sale inspection rules. A failed drainfield is a five-figure line that must be in the offer math, not discovered after." },
      { step: "Concrete: repair, overlay, replace", detail: "Trip hazards and drainage decide. Measure square feet and thickness, count demo/haul of old concrete, spec base prep and joints — flatwork fails from the base up." },
      { step: "Decks and porches: structure first", detail: "Ledger flashing, post footings, joist rot, railing code (height, baluster spacing), stair geometry. A deck is a structure with a permit, not a platform." },
      { step: "Garage: door, opener, slab, fire separation", detail: "Garage door is curb appeal and appraisal; the wall/ceiling between garage and living space is a fire assembly — drywall type and penetrations matter." },
      { step: "Landscaping for the photo and the appraisal", detail: "Grade away from foundation, mulch, trimmed shrubs, seeded/sodded bare spots, one healthy tree kept. Curb appeal per dollar, not a botanical garden." },
    ],
    lessons: [
      {
        id: "r-site-concrete-deck",
        title: "Flatwork and decks: base, structure, code",
        mins: 8,
        body: [
          "Concrete flatwork is priced per square foot but decided underneath: compacted base, proper thickness, reinforcement where loads demand, control joints cut on time, and slope that moves water away from the house. Demo and haul of the old slab is often half the bill — measure it, don't discover it. DIY is realistic for small pads and walkways with rented mixer/formwork skills; driveways are crew-and-truck work where a bad pour is permanent.",
          "Decks fail at the ledger (flashing and lag/bolt connection to the house), at post bases sitting in soil, and at railings that don't meet code. Rehab verdicts: re-deck sound framing, sister or replace rotted joists, rebuild when the structure is gone. Price per square foot by material (pressure-treated, composite) and never skip the permit conversation — deck collapses are why inspectors care.",
        ],
        takeaways: [
          "Flatwork quality is base prep and joints; demo/haul is half the price.",
          "Deck ledger flashing and post footings are the failure points.",
          "Railing height/spacing and stair geometry are code, not style.",
        ],
      },
      {
        id: "r-site-septic-curb",
        title: "Septic reality and curb-appeal economics",
        mins: 7,
        body: [
          "A septic system is a small wastewater plant you own: tank, distribution, drainfield. Age, pumping history, and soil decide its remaining life, and many jurisdictions require inspection/pumping at sale. Budget pumping and inspection on every septic purchase, get the as-built/records from the health department, and treat 'unknown drainfield' as a priced risk. Replacement systems are engineered, permitted, and expensive — this component alone can reprice a deal.",
          "Landscaping in a rehab is marketing with a shovel: correct grading (which is also foundation protection), fresh mulch beds, pruned or removed overgrown shrubs, repaired lawn, and a clean edge everywhere. It photographs, it appraises as condition, and it's mostly labor — prime DIY or day-labor work. Spend on the front yard's first impression; the back yard just needs to be clean, safe, and fenced where the market expects it.",
        ],
        takeaways: [
          "Septic: records, pump, inspect — before closing, every time.",
          "Grading is both curb appeal and foundation defense.",
          "Front yard sells; back yard just must be clean and safe.",
        ],
      },
    ],
    terms: [
      { term: "Flatwork", def: "Concrete slabs: driveways, walkways, patios, garage floors." },
      { term: "Ledger board", def: "The deck member bolted to the house; flashing here prevents wall rot." },
      { term: "Drainfield", def: "The soil absorption area of a septic system — the expensive part to replace." },
      { term: "Point-of-sale inspection", def: "Local rule requiring septic (or other) inspection/certification when a property sells." },
    ],
    inspection: [
      "Septic inspection/pumping records and health-department as-built on file",
      "Deck permit, ledger connection, and railing code verified",
      "Garage-to-house fire separation intact (drywall, sealed penetrations, self-closing door)",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Landscaping, deck re-decking, and small flatwork are DIY-friendly; driveways, structural deck rebuilds, and all septic work beyond pumping go to pros with permits.",
      learnFirst: "Grading/drainage eye and deck structure anatomy — ledger, footings, joists, railing code.",
    },
    mistakes: [
      "Buying a septic property without records, pumping, or inspection",
      "New driveway poured on uncompacted base, cracking in a year",
      "Re-decking over rotted joists and an unflashed ledger",
    ],
    fieldwork:
      "Call your county health department and ask what septic records exist for a sample address and what point-of-sale rules apply. Then price a driveway replacement per square foot including demo/haul from one concrete contractor.",
    quiz: [
      {
        q: "When do you verify a septic system?",
        options: ["After closing", "Before closing — records, pumping, inspection", "Only if it smells", "At resale"],
        answer: 1,
        why: "A failed drainfield is five figures; it belongs in the offer math, not in your post-closing surprises.",
      },
      {
        q: "Deck failures most often start at…",
        options: ["The deck boards' color", "Ledger flashing/connection and post bases", "The railing stain", "Furniture placement"],
        answer: 1,
        why: "Water at the ledger rots the house wall; posts in soil rot at grade. Structure first, surface second.",
      },
      {
        q: "Half a driveway replacement bill is often…",
        options: ["The concrete itself", "Demo and haul of the old slab plus base prep", "Sealer", "Striping"],
        answer: 1,
        why: "Removal, disposal, and base work rival the pour cost — measure and price them explicitly.",
      },
    ],
    estimate: {
      unit: "Concrete/deck per sq ft; landscaping per job; septic per inspection/pump/system",
      measure: "Flatwork area + thickness, deck area + structure condition, septic age/records",
      drivers: ["Demo/haul distance and disposal fees", "Deck material tier and railing scope", "Septic soil, system type, local rules"],
      buildYourNumber: "Keep per-sq-ft flatwork and deck bids (with demo broken out) and your county's septic inspection/pump prices in the price book.",
    },
  },
  {
    id: "r-plumbing",
    code: "RH-07",
    title: "Plumbing: Supply, Drain & Fixtures",
    tagline: "Water in, waste out, nothing leaking in between.",
    img: plumbingImg,
    alt: "Plumber working on pipes beneath a sink",
    window: "Rough-in after demo/framing; fixtures at trim-out",
    components: "#12 Plumbing",
    overview:
      "Plumbing splits into three systems with three price tags: supply lines, drain/waste/vent, and fixtures. Rehab plumbing is mostly detective work — identify pipe materials and ages, find the sewer line's condition, decide repair vs repipe — then sequence rough-in before walls close and trim-out after finishes. Water damage from a bad joint costs more than the plumber you skipped.",
    sequence: [
      { step: "Identify materials and ages", detail: "Galvanized supply (rusting shut), polybutylene (failure-prone, insurer-flagged), copper, PEX; cast iron vs PVC drains; water heater age from its data plate." },
      { step: "Scope the sewer", detail: "Camera inspection of the main line on older homes — roots, bellies, collapsed clay/Orangeburg. A sewer replacement is a major line item found cheaply by camera." },
      { step: "Repair vs repipe decision", detail: "Spot repairs on sound systems; full repipe when material/age says failures will keep coming. Price per fixture/per bathroom and compare honestly." },
      { step: "Rough-in before drywall", detail: "Supply and DWV roughed, pressure-tested, inspected. Slope on drains, venting correct, nail plates where pipes pass studs." },
      { step: "Trim-out after finishes", detail: "Fixtures, faucets, valves, water heater set and vented, every joint tested under pressure before you call it done." },
    ],
    lessons: [
      {
        id: "r-plumbing-diagnose",
        title: "Diagnosing a plumbing system on the walkthrough",
        mins: 9,
        body: [
          "Start at the water heater and work out: read its age plate, look at supply material entering the house, open a cabinet and identify the pipe. Galvanized steel supply lines corrode from inside — low pressure at fixtures is the tell — and eventually leak at threads. Polybutylene (gray plastic, common late-70s to mid-90s) has a failure history that insurers and buyers flag. Cast iron drains rust and scale; clay sewer lines invite roots. Each material is a verdict: monitor, repair, or repipe budget.",
          "Run every fixture, flush every toilet, watch drainage speed, look under every sink, check ceilings below bathrooms for stains. Then camera the sewer on any older home — a few hundred dollars to learn whether a five-figure line item exists. In estimating terms, plumbing is where 'unknown' must be converted to 'inspected' before closing, because the range between a faucet swap and a repipe-plus-sewer is the whole profit.",
        ],
        takeaways: [
          "Pipe material + age plate = the plumbing verdict.",
          "Camera the sewer on older homes before closing.",
          "Convert plumbing unknowns into inspected facts; the range is the profit.",
        ],
      },
      {
        id: "r-plumbing-diy",
        title: "What to DIY, what to sub, and how to sequence",
        mins: 8,
        body: [
          "DIY-friendly plumbing: fixture swaps (toilet, faucet, vanity), supply valves and lines, PEX supply runs in open framing once you've learned crimp/expansion fittings and pressure testing, water heater replacement where code allows owner work. Sub territory: sewer replacement, cast-iron DWV rework, gas lines (separately licensed almost everywhere), and anything requiring permits you can't pull as owner in your jurisdiction.",
          "Sequence is the skill: rough plumbing happens with walls open, gets inspected, then waits. Trim-out happens after paint and flooring so fixtures aren't damaged or painted around. Pressure-test supply, flood-test shower pans, and run every drain before final inspection. Your estimate should separate rough-in labor, fixture package (your spec choice), and water heater — three numbers, three decisions.",
        ],
        takeaways: [
          "Fixtures and PEX supply: learnable DIY. Sewer, DWV rework, gas: sub.",
          "Rough-in → inspection → finishes → trim-out. Never bury untested pipe.",
          "Estimate rough, fixtures, and water heater as separate lines.",
        ],
      },
    ],
    terms: [
      { term: "DWV", def: "Drain-waste-vent system: the gravity pipes and vents carrying waste out and sewer gas up." },
      { term: "Repipe", def: "Replacing the supply system wholesale (usually with PEX or copper) instead of spot repairs." },
      { term: "Rough-in", def: "Pipes installed in open framing before drywall, capped and tested for inspection." },
      { term: "Trim-out", def: "Final fixture/faucet/valve installation after finishes are in." },
    ],
    inspection: [
      "Rough plumbing pressure test and inspection before walls close",
      "Water heater: T&P discharge, expansion tank, venting, seismic straps where required",
      "Sewer camera report on file for older homes",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Fixture work and PEX supply are high-value DIY skills; sewer, DWV, and gas belong to licensed plumbers. Permits decide some of this for you — know your jurisdiction's owner-work rules.",
      learnFirst: "PEX fitting systems, pressure testing, and reading pipe materials/ages on sight.",
    },
    mistakes: [
      "Skipping the sewer camera on an older home",
      "Closing walls over untested rough-in",
      "Spot-repairing galvanized/polybutylene systems that need a repipe budget",
    ],
    fieldwork:
      "Identify the plumbing materials in any house you can access: supply, DWV, water heater age. Then get a sewer camera quote and a per-bathroom repipe ballpark from a local plumber for your price book.",
    quiz: [
      {
        q: "Low water pressure throughout an older home with galvanized supply lines suggests…",
        options: ["A bigger water heater", "Pipes corroding shut from inside — repipe territory", "New faucets will fix it", "Nothing to budget"],
        answer: 1,
        why: "Galvanized corrodes internally, choking flow and eventually leaking. That's a system verdict, not a fixture problem.",
      },
      {
        q: "The cheapest way to price sewer risk on an older home is…",
        options: ["Assume it's fine", "A camera inspection before closing", "Ask the seller", "Flush twice and listen"],
        answer: 1,
        why: "A camera converts a five-figure unknown into a scoped line item while you can still negotiate.",
      },
      {
        q: "Correct plumbing sequence in a rehab?",
        options: ["Trim fixtures, then rough-in", "Rough-in → test/inspect → finishes → trim-out", "Drywall first, pipes later", "Paint, then pressure test"],
        answer: 1,
        why: "Rough work is inspected in open walls; fixtures go in last so finishes don't damage them.",
      },
    ],
    estimate: {
      unit: "Per bathroom/kitchen rough-in, per fixture trim, per repipe (by size/baths)",
      measure: "Bath/kitchen count, pipe materials, sewer condition, water heater age",
      drivers: ["Access (slab vs crawlspace vs basement)", "Material verdicts: repair vs repipe", "Fixture spec level"],
      buildYourNumber: "Collect per-bath rough-in and whole-house repipe bids, plus fixture-package costs at your spec level; keep sewer replacement as its own priced risk.",
    },
  },
  {
    id: "r-electrical",
    code: "RH-08",
    title: "Electrical: Panel, Wiring & Devices",
    tagline: "The system where DIY has the hardest legal and safety lines.",
    img: electricalImg,
    alt: "Electrician working inside an open electrical panel",
    window: "Rough-in with framing open; devices at trim-out",
    components: "#13 Electrical",
    overview:
      "Electrical rehab is about capacity, safety, and code compliance: panel size and brand, wiring type and age, grounding, GFCI/AFCI protection, and enough circuits for modern life. It's also the component where licensing rules bite hardest — many jurisdictions restrict who can pull permits and do panel/service work. Learn to assess and estimate it precisely, DIY only what's legal and safe, and sub the rest without ego.",
    sequence: [
      { step: "Read the panel", detail: "Amperage (60/100/200), brand (some legacy panels are insurer-flagged fire risks), breaker space, signs of heat or DIY chaos. Panel verdict drives the budget." },
      { step: "Identify the wiring", detail: "Knob-and-tube, cloth-insulated, aluminum branch circuits, ungrounded two-prong outlets, open splices in attic/basement. Each has a price and an insurance implication." },
      { step: "Count the load and the devices", detail: "Kitchens and baths need dedicated circuits; modern buyers expect outlets everywhere, GFCI in wet areas, AFCI in living areas, smoke/CO alarms to current code." },
      { step: "Rough-in and inspection", detail: "Boxes, cable, nail plates, stapling, box fill — inspected before drywall. Photograph every wall before closing for future you." },
      { step: "Trim-out and test", detail: "Devices, fixtures, plates; test polarity/ground/GFCI trip; label the panel directory accurately." },
    ],
    lessons: [
      {
        id: "r-electrical-assess",
        title: "Assessing electrical: panel, wire, protection",
        mins: 9,
        body: [
          "The panel tells the story: a 200-amp modern panel with space is an asset; a 60-amp fuse box or a flagged-brand panel (certain Federal Pacific/Zinsco-era equipment) is a replacement line that insurers may force. Knob-and-tube wiring, common pre-1950, lacks grounding and insulation suffers when buried in attic insulation — many insurers surcharge or refuse it. Aluminum branch wiring (late-60s/70s) needs proper terminations/pigtailing by someone who knows the listed connectors. None of this is visible in listing photos; all of it is visible in a ten-minute panel-and-attic check.",
          "Estimate electrical by scope blocks: service/panel upgrade, partial or full rewire (per square foot or per device), kitchen/bath circuit additions, device/fixture trim count, alarm package. A cosmetic rehab may need only devices, GFCI/AFCI upgrades, and alarms; a gut rehab prices a rewire. Knowing which house you have is the estimating skill.",
        ],
        takeaways: [
          "Panel amperage/brand and wiring type are the electrical verdict.",
          "Knob-and-tube and flagged panels are insurance problems, not just old.",
          "Price in blocks: panel, rewire, circuits, devices, alarms.",
        ],
      },
      {
        id: "r-electrical-diy",
        title: "DIY boundaries: legal, safe, and smart",
        mins: 8,
        body: [
          "Rules vary: some jurisdictions let owner-occupants pull permits and do their own wiring with inspections; rental/flip work and service/panel work often require a licensed electrician. Learn your local rule before planning DIY electrical — unpermitted electrical discovered at sale is a disclosure and negotiation problem. Regardless of rules: de-energize, verify with a tester, and never work a live panel beyond flipping breakers. The service conductors ahead of the main breaker are always live and unforgiving.",
          "The smart DIY lane where legal: device swaps (outlets, switches, GFCI), light fixtures, ceiling fans on rated boxes, and — with study and inspection — branch-circuit rough-in in open walls. The sub lane: service upgrades, panel replacements, rewires in finished walls, and troubleshooting mysteries. Your estimate should assume sub pricing; DIY savings are a bonus you choose deliberately, not a budget assumption.",
        ],
        takeaways: [
          "Permit/licensing rules decide your DIY lane — learn them first.",
          "Service conductors are always live; panel work is pro work.",
          "Budget at sub prices; treat DIY savings as chosen bonus, not plan.",
        ],
      },
    ],
    terms: [
      { term: "Service upgrade", def: "Replacing the electrical service/panel, typically to 200 amps with modern breakers." },
      { term: "GFCI / AFCI", def: "Ground-fault / arc-fault protection required in wet areas and living spaces respectively." },
      { term: "Knob-and-tube", def: "Pre-1950 wiring on ceramic knobs/tubes; ungrounded, insurer-sensitive." },
      { term: "Box fill", def: "Code limit on conductors/devices per electrical box volume." },
    ],
    inspection: [
      "Rough electrical inspection before drywall; final after trim",
      "Smoke/CO alarms to current code locations and interconnection",
      "Panel directory labeled; GFCI/AFCI tested and documented",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Devices and fixtures are DIY where legal; panel/service and rewires are licensed-electrician work in most rehab scenarios. Safety and insurance both enforce this line.",
      learnFirst: "Panel/wiring identification, GFCI/AFCI rules, and your jurisdiction's owner-work permit rules.",
    },
    mistakes: [
      "Budgeting cosmetic electrical on a knob-and-tube/fuse-box house",
      "Unpermitted panel work that surfaces at sale or insurance underwriting",
      "Forgetting kitchen/bath dedicated circuits and alarm code in the scope",
    ],
    fieldwork:
      "Photograph a panel (cover on — don't open what you don't understand), note amperage and brand, count two-prong outlets, and check your building department's rule for owner electrical permits. Price a panel upgrade from one electrician for the book.",
    quiz: [
      {
        q: "Which finding most likely forces an electrical budget line?",
        options: ["Brass light fixtures", "60-amp fuse panel with knob-and-tube wiring", "Few outlets in a bedroom", "Old switch plates"],
        answer: 1,
        why: "Undersized service plus ungrounded legacy wiring is a safety, code, and insurance issue — panel/rewire money.",
      },
      {
        q: "Why budget electrical at sub prices even if you plan DIY?",
        options: ["Subs are always cheaper", "Licensing/permit rules may remove the DIY option; savings should be a bonus, not the plan", "DIY is always illegal", "Materials cost more for owners"],
        answer: 1,
        why: "If the jurisdiction or scope forces a licensed electrician, a DIY-priced budget breaks the deal. Price the sub, choose DIY deliberately.",
      },
      {
        q: "GFCI protection is required primarily in…",
        options: ["Bedrooms", "Wet areas: kitchens, baths, laundry, exterior, garage", "Attics", "Closets"],
        answer: 1,
        why: "Ground-fault protection guards where water and electricity meet; AFCI covers living-area arc faults.",
      },
    ],
    estimate: {
      unit: "Panel/service per job; rewire per sq ft or per device; trim per device/fixture",
      measure: "Panel size/brand, wiring type, device count, kitchen/bath circuit needs",
      drivers: ["Finished-wall vs open-wall access", "Service upgrade and utility coordination", "Code upgrades triggered by scope"],
      buildYourNumber: "Get panel-upgrade and per-device trim prices from a licensed electrician; rewire bids per square foot for gut vs finished conditions.",
    },
  },
  {
    id: "r-hvac",
    code: "RH-09",
    title: "HVAC: Heating, Cooling & Ducts",
    tagline: "Comfort is a system — equipment, ducts, and the house itself.",
    img: mepImg,
    alt: "Mechanical systems and ductwork being installed in a house",
    window: "Decide early (lead times); install mid-rehab, start-up at the end",
    components: "#14 HVAC",
    overview:
      "HVAC is the second-largest mechanical line after the roof, and the one buyers test first at a showing. Rehab HVAC means judging equipment age and condition, duct integrity, fuel type, and whether the system matches the house after your envelope improvements. Size it by load calculation, not by what was there before.",
    sequence: [
      { step: "Read the data plates", detail: "Furnace/AC/heat-pump age, capacity, efficiency, fuel. Equipment past typical service life is a replace line in the estimate, however well it runs today." },
      { step: "Inspect the ducts", detail: "Disconnected, crushed, uninsulated, or asbestos-wrapped ducts in attic/crawlspace. Duct leakage can waste a quarter of capacity before air reaches a room." },
      { step: "Load calculation, not rule of thumb", detail: "Manual J-style sizing after envelope work (insulation, windows, air sealing) — oversized equipment short-cycles, dehumidifies poorly, and dies young." },
      { step: "Decide repair, replace, or convert", detail: "Heat pump vs furnace+AC, ducted vs mini-split for additions/no-duct houses, fuel availability and operating cost for the exit (rental vs retail)." },
      { step: "Install, commission, document", detail: "Refrigerant work by licensed techs, permits, start-up measurements, thermostat setup, filter/access for the next owner, warranty registration." },
    ],
    lessons: [
      {
        id: "r-hvac-judge",
        title: "Judging an HVAC system in ten minutes",
        mins: 8,
        body: [
          "Age first: furnaces and AC units carry manufacture dates on their plates; equipment in its second decade is living on borrowed time, and appraisers/inspectors will say so. Run both heat and cool, listen for bearing noise and short-cycling, check the filter (a neglected filter narrates the maintenance history), look for rust in the furnace cabinet and condensate damage. In the attic or crawlspace, follow the ducts: disconnected runs heating the crawlspace are common and cheap to fix relative to their waste.",
          "Estimate in blocks: equipment replacement (by tonnage/type), duct repair or replacement (per run/per system), line set, electrical/gas connections, thermostat, permits. A house with no ducts prices differently — mini-split heads per zone vs full duct installation. And sequence envelope work first in your head: insulation and air sealing shrink the load, which can shrink the equipment size and price.",
        ],
        takeaways: [
          "Data-plate age is the HVAC verdict; run heat and cool on the walk.",
          "Duct condition can waste more than equipment efficiency saves.",
          "Envelope improvements shrink load — size equipment after them.",
        ],
      },
      {
        id: "r-hvac-diy",
        title: "The DIY boundary: ducts and maintenance yes, refrigerant no",
        mins: 7,
        body: [
          "Refrigerant handling requires EPA certification, gas connections require licensed work in most places, and equipment warranties often require licensed installation. So the equipment swap is sub work — your job is getting comparable bids (same capacity, efficiency, duct scope, warranty) and verifying commissioning. Bids that differ wildly usually differ in scope: ductwork, line set, pad, disconnect, permits, thermostat.",
          "Your DIY lane is real: duct sealing with mastic (not duct tape), insulating ducts in unconditioned space, reconnecting and supporting runs, filter racks and returns, condensate drain maintenance, thermostat installation. These unglamorous tasks recover capacity the equipment already paid for. Learn to read a bid's scope line by line and you'll save more than most DIY equipment installs ever would.",
        ],
        takeaways: [
          "Refrigerant/gas/warranty rules make equipment swaps pro work.",
          "Duct sealing/insulating is high-return DIY.",
          "Compare bids by scope blocks, not bottom lines.",
        ],
      },
    ],
    terms: [
      { term: "Ton", def: "12,000 BTU/hr of cooling capacity — equipment sizing unit." },
      { term: "Manual J", def: "The load-calculation method for sizing HVAC to the house, not a rule of thumb." },
      { term: "Short-cycling", def: "Oversized equipment turning on/off rapidly — poor humidity control, extra wear." },
      { term: "Mini-split", def: "Ductless heat-pump system with indoor heads per zone; useful where ducts don't exist." },
    ],
    inspection: [
      "Mechanical permit, gas pressure test, and final inspection where required",
      "Combustion venting and CO safety verified; condensate drain trapped and routed",
      "Warranty registered; start-up readings documented",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Sub equipment replacement (certification, gas, warranty); DIY duct sealing/insulation and maintenance. Bid-scope literacy is your money skill here.",
      learnFirst: "Data-plate reading, duct inspection, and mastic duct sealing.",
    },
    mistakes: [
      "Replacing equipment like-for-like without a load calc after envelope upgrades",
      "New equipment on leaking, disconnected ducts",
      "Comparing HVAC bids by bottom line instead of scope blocks",
    ],
    fieldwork:
      "Find the data plates on a furnace and condenser, decode the manufacture dates, and inspect the duct runs you can reach. Get one replacement bid and break it into scope blocks in your price book.",
    quiz: [
      {
        q: "First HVAC fact to collect on a walkthrough?",
        options: ["Thermostat brand", "Equipment age from data plates", "Filter size", "Vent color"],
        answer: 1,
        why: "Age predicts remaining life and whether replacement belongs in the estimate, regardless of how it runs today.",
      },
      {
        q: "Why size equipment after insulation/air-sealing decisions?",
        options: ["Smaller equipment is always cheaper to run", "Envelope work reduces load; oversized systems short-cycle and dehumidify poorly", "Inspectors require it", "Ducts shrink"],
        answer: 1,
        why: "Load follows the house. Improve the envelope first, then size to the improved load.",
      },
      {
        q: "Which HVAC task is solid DIY?",
        options: ["Charging refrigerant", "Gas line connection", "Sealing ducts with mastic and insulating them", "Replacing the compressor"],
        answer: 2,
        why: "Duct sealing recovers lost capacity without certification issues; refrigerant and gas are licensed territory.",
      },
    ],
    estimate: {
      unit: "Per system by tonnage/type; ducts per run or per system",
      measure: "Equipment age/capacity, duct condition/length, fuel type, zones",
      drivers: ["Duct replacement vs repair", "Fuel conversion or mini-split vs ducted", "Electrical/gas upgrades triggered"],
      buildYourNumber: "Collect installed bids by tonnage for furnace+AC and heat pump, with duct scope broken out; note warranty terms beside price.",
    },
  },
  {
    id: "r-walls",
    code: "RH-10",
    title: "Framing Changes, Insulation & Sheetrock",
    tagline: "Move walls on paper first; close them only after inspections.",
    img: drywallImg,
    alt: "Worker finishing drywall inside a house under renovation",
    window: "After demo and rough MEP; the house becomes rooms again",
    components: "#15 Framing · #16 Insulation · #17 Sheetrock",
    overview:
      "This is where a gutted house becomes a floor plan again: framing repairs and layout changes, insulation and air sealing, then sheetrock hung, taped, and finished to the level your paint will reveal. Each layer hides the previous one, so sequence and inspection gates matter more than speed.",
    sequence: [
      { step: "Frame repairs and changes", detail: "Sister damaged members, frame new partitions (with blocking for cabinets/fixtures), headers for moved openings — engineered where loads move." },
      { step: "Rough MEP + inspections", detail: "Plumbing, electrical, HVAC rough-ins pass inspection before anything closes. Photograph every wall cavity." },
      { step: "Insulate and air-seal", detail: "Cavity insulation fitted without voids/compression, top plates and penetrations sealed, attic insulation to climate-appropriate depth, baffles at eaves." },
      { step: "Hang sheetrock", detail: "Layout to minimize butt joints, screws over nails, moisture-resistant board in baths, fire-rated where garages/ceilings require." },
      { step: "Tape, mud, sand — to the finish level", detail: "Level 4 standard for most paint; level 5 skim where raking light and gloss paint demand. Prime with PVA before paint." },
    ],
    lessons: [
      {
        id: "r-walls-framing",
        title: "Framing changes without structural surprises",
        mins: 8,
        body: [
          "Most rehab framing is repair and partition work: replacing rotted studs and plates, adding walls for a bedroom/bath split, framing closets, soffits, and shower niches, adding blocking where cabinets, grab bars, and TVs will hang. The discipline is load literacy — know which walls carry, size headers for openings in them, and get engineering where spans or point loads change. Moving a wall on paper is free; moving it after MEP rough-in is a change order cascade.",
          "Estimate framing by the job blocks: linear feet of new partition, per-opening header work, per-member repair. Lumber packages from a takeoff beat guessing. And frame for the finishes: flat, plumb, in-plane walls are what make drywall, tile, and cabinets look professional — shimming and planing studs now is cheaper than floating mud later.",
        ],
        takeaways: [
          "Layout changes are free on paper, expensive after rough-in.",
          "Blocking for cabinets/fixtures goes in before drywall, always.",
          "Flat framing is the secret under flat drywall and tile.",
        ],
      },
      {
        id: "r-walls-insul-dry",
        title: "Insulation, air sealing, and drywall finish levels",
        mins: 9,
        body: [
          "Insulation without air sealing underperforms: seal top/bottom plates, penetrations, and can lights, then fit cavity insulation snug without voids. Attic insulation is usually the cheapest energy upgrade in the house — price per square foot at target depth, with eave baffles keeping soffit vents open. In walls you're already opening, upgrading cavity insulation is nearly free performance; in closed walls, blown-in is a sub job priced per square foot.",
          "Drywall is a finish-level purchase. Level 4 (taped, three coats, sanded) suits flat paint and most rehabs; level 5 (full skim) is for gloss paint and harsh window light. Hanging is learnable DIY with a lift and helper; finishing is a craft where pros are dramatically faster and flatter — many rehabbers hang their own and sub the tape/mud, or sub both and DIY paint. Estimate per sheet hung and per square foot finished, and count corner bead, ceiling height, and texture matching in older homes.",
        ],
        takeaways: [
          "Air-seal first, then insulate; attic depth is the cheap win.",
          "Buy the finish level your paint and light require — usually Level 4.",
          "Hang DIY if you like; finishing speed/flatness favors pros.",
        ],
      },
    ],
    terms: [
      { term: "Header", def: "Beam over an opening carrying load around it; sized by span and load." },
      { term: "Blocking", def: "Extra framing inside walls giving cabinets/fixtures solid screw purchase." },
      { term: "Level 4 / Level 5", def: "Drywall finish standards: taped-and-coated vs full skim coat." },
      { term: "Butt joint", def: "Drywall joint at sheet ends (no tapered edge) — hardest to hide, minimize by layout." },
    ],
    inspection: [
      "Framing and rough MEP inspections passed before insulation/drywall",
      "Insulation inspection where required; fire blocking/draft stopping in place",
      "Garage/ceiling fire-rated assemblies and moisture board in wet areas verified",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Partition framing, insulation, and hanging drywall are learnable; structural changes need engineering and drywall finishing rewards pro speed. Sequence discipline is your real job.",
      learnFirst: "Load-path basics, air-sealing details, and drywall layout to minimize butt joints.",
    },
    mistakes: [
      "Closing walls before rough inspections pass",
      "Insulating without air sealing, then wondering why bills didn't drop",
      "Level 4 finish under gloss paint and raking light",
    ],
    fieldwork:
      "Measure a room and take off its drywall: sheets by size, corner bead linear feet, mud/tape/screws. Price materials, then get a per-square-foot hang-and-finish bid to see the labor split.",
    quiz: [
      {
        q: "What must happen before insulation and drywall close the walls?",
        options: ["Paint selection", "Rough MEP and framing inspections pass", "Flooring installation", "Cabinet delivery"],
        answer: 1,
        why: "Closed walls hide uninspected work; reopening them is the expensive way to learn sequencing.",
      },
      {
        q: "Why add blocking during framing?",
        options: ["Decoration", "Solid attachment for cabinets, grab bars, and fixtures later", "Insulation", "Soundproofing only"],
        answer: 1,
        why: "Screws into blocking hold; screws into drywall alone don't. Blocking is free now, impossible later.",
      },
      {
        q: "Air sealing matters because…",
        options: ["It replaces insulation", "Moving air bypasses insulation and carries moisture into cavities", "Inspectors like foam", "It soundproofs"],
        answer: 1,
        why: "Insulation slows conduction; air leaks carry heat and moisture around it. Seal, then insulate.",
      },
    ],
    estimate: {
      unit: "Framing per linear ft/opening; insulation per sq ft; drywall per sheet / per sq ft finished",
      measure: "Partition lengths, openings, wall/ceiling area, attic area and target depth",
      drivers: ["Ceiling height and texture matching", "Finish level (4 vs 5)", "Structural engineering for moved loads"],
      buildYourNumber: "Track per-sheet hang and per-sq-ft finish bids separately — the split tells you where DIY pays.",
    },
  },
  {
    id: "r-kitchen",
    code: "RH-11",
    title: "Kitchen: Cabinets, Countertops & Layout",
    tagline: "The room that sells the house — and eats the budget.",
    img: kitchenImg,
    alt: "Worker installing white kitchen cabinets during a remodel",
    window: "Design early (lead times); install after paint/flooring sequence allows",
    components: "#20 Cabinets & Countertops",
    overview:
      "Kitchens carry the highest dollars-per-square-foot in most rehabs and the highest return when specced to the neighborhood. The decisions: keep layout or move plumbing/walls, reface vs replace cabinets, stock vs semi-custom, countertop material, appliance package. Each decision is a price lever — learn to pull them in order.",
    sequence: [
      { step: "Layout before products", detail: "Work triangle/flow, landing zones, appliance sizes, whether moving sink/range (plumbing/gas/electrical) earns its cost. Keeping wet walls put saves thousands." },
      { step: "Cabinet verdict", detail: "Sound boxes + dated doors = reface or paint. Failed boxes/layout = replace: stock (fast, limited sizes), RTA (assemble, save labor), semi-custom (fit odd spaces, lead time)." },
      { step: "Measure like an installer", detail: "Wall lengths, ceiling height, window/door positions, plumbing/electrical locations, out-of-square checks. Cabinet orders punish measurement errors at full price." },
      { step: "Counters templated after cabinets", detail: "Stone/quartz templated on installed, level cabinets; laminate/butcher block can be DIY-cut. Sink mount style decided before templating." },
      { step: "Appliances and trim", detail: "Package priced as a set, dimensions verified against openings, ventilation ducted outside, GFCI/dedicated circuits confirmed." },
    ],
    lessons: [
      {
        id: "r-kitchen-estimate",
        title: "Estimating a kitchen by its levers",
        mins: 9,
        body: [
          "Price a kitchen in blocks: cabinets (per linear foot by tier), countertops (per square foot by material, plus sink cutouts/edges), appliances (package), backsplash (per square foot), plumbing/electrical moves (per relocation), demo and disposal. The levers in order of impact: layout moves (plumbing/walls), cabinet tier, counter material, appliance tier. A same-layout stock-cabinet kitchen and a moved-wall semi-custom kitchen can differ by multiples in the same room — both can be right, for different exits.",
          "Match spec to street: rental-grade durable (stock cabinets, laminate or entry quartz, mid appliances) vs retail flip (shaker cabinets, stone, stainless package, tile backsplash). Overbuilding the kitchen is the classic flip error because it's the room you enjoy specifying. Let comps set the tier; spend your creativity on layout and light, which photograph above their cost.",
        ],
        takeaways: [
          "Blocks: cabinets/LF, counters/sq ft, appliances, backsplash, moves.",
          "Layout moves are the biggest lever; keeping wet walls saves thousands.",
          "Comps set the tier — the kitchen is where overbuilding hides.",
        ],
      },
      {
        id: "r-kitchen-diy",
        title: "Installing cabinets and counters yourself",
        mins: 8,
        body: [
          "Cabinet installation is very DIY-able with patience: find studs, hang uppers first on a level ledger line, shim bases level and plumb, screw cabinets to each other and the wall, scribe fillers to walls. RTA (ready-to-assemble) cabinets trade your assembly hours for real savings. The failure modes are unlevel runs (counters won't sit), doors that won't align (boxes racked), and no blocking where uppers hang.",
          "Countertops split by material: laminate and butcher block are DIY-cut with a track/circular saw and router; stone and quartz are templated, fabricated, and installed by shops — your job is level cabinets and clear sink/faucet decisions. Backsplash tile is learnable DIY (see bathrooms for waterproofing-adjacent skills). Sequence: cabinets → counter template → paint/flooring coordination → counters → backsplash → appliances → plumbing trim.",
        ],
        takeaways: [
          "Level ledger line + studs + shims = cabinets that align.",
          "RTA cabinets convert your hours into savings at a good rate.",
          "Stone counters are shop work; laminate/butcher block are DIY.",
        ],
      },
    ],
    terms: [
      { term: "RTA cabinets", def: "Ready-to-assemble flat-pack cabinets; lower cost, your assembly labor." },
      { term: "Reface", def: "New doors/drawer fronts and veneer on existing cabinet boxes." },
      { term: "Template", def: "Precise pattern of installed cabinets used to fabricate stone counters." },
      { term: "Landing zone", def: "Counter space beside sink/range/fridge where things get set down." },
    ],
    inspection: [
      "Kitchen electrical: dedicated small-appliance circuits, GFCI, range/hood requirements",
      "Range hood vented outside where required; gas connections permitted/tested",
      "Plumbing rough/trim inspected if layout moved",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "Cabinet install, RTA assembly, laminate counters, and backsplash are high-savings DIY. Stone fabrication and gas/plumbing moves go to pros.",
      learnFirst: "Measuring for cabinet orders and hanging uppers on a level ledger.",
    },
    mistakes: [
      "Ordering cabinets from rough measurements",
      "Moving plumbing/walls without pricing the cascade",
      "Retail-flip spec in a rental-grade neighborhood (or vice versa)",
    ],
    fieldwork:
      "Measure a kitchen and price it three ways in the Estimator: reface, stock replace same-layout, and semi-custom with one plumbing move. The spread is your estimating education.",
    quiz: [
      {
        q: "Biggest kitchen cost lever?",
        options: ["Cabinet hardware", "Layout moves — relocating plumbing, gas, and walls", "Backsplash grout color", "Faucet brand"],
        answer: 1,
        why: "Moving wet walls triggers plumbing, electrical, flooring, and drywall cascades. Same-layout kitchens cost multiples less.",
      },
      {
        q: "Stone countertops are templated…",
        options: ["From the floor plan", "After cabinets are installed and level", "Before demo", "From listing photos"],
        answer: 1,
        why: "Fabrication tolerances are fractions of an inch; the template captures the as-built cabinets, not the plan.",
      },
      {
        q: "Sound cabinet boxes with dated doors in a rental rehab — best value move?",
        options: ["Full semi-custom replacement", "Reface or paint, new hardware", "Remove uppers for open shelving everywhere", "Leave as-is"],
        answer: 1,
        why: "Boxes are the structure; doors are the face. Refacing buys the look at a fraction of replacement.",
      },
    ],
    estimate: {
      unit: "Cabinets per linear ft by tier; counters per sq ft; appliances per package",
      measure: "Cabinet run lengths, counter area, appliance sizes, relocations count",
      drivers: ["Layout moves (plumbing/gas/walls)", "Cabinet tier and lead time", "Counter material and edge/sink details"],
      buildYourNumber: "Price the same kitchen at three tiers with real supplier quotes; keep per-LF cabinet and per-sq-ft counter numbers by tier.",
    },
  },
  {
    id: "r-bath",
    code: "RH-12",
    title: "Bathrooms: Waterproofing, Tile & Fixtures",
    tagline: "Small rooms, dense trades, unforgiving water.",
    img: bathImg,
    alt: "Worker setting large-format tile on a shower wall during a bathroom remodel",
    window: "Rough early; tile/finishes late; longest trade chain per sq ft",
    components: "#12 Plumbing + #20 Cabinets (bathroom application) · tile & waterproofing",
    overview:
      "Bathrooms pack plumbing, electrical, waterproofing, tile, glass, and ventilation into the smallest rooms — which is why they price per bathroom, not per square foot. The rehab skill is waterproofing discipline: tile and grout are not waterproof, the membrane behind them is. Get that right and a bathroom lasts decades; get it wrong and it rots quietly.",
    sequence: [
      { step: "Verdict per bathroom", detail: "Cosmetic refresh (vanity, mirror, light, paint), tub/shower replacement, or full gut with layout moves. Each is a different price universe." },
      { step: "Subfloor and framing check", detail: "Rot around toilet/tub is standard in older baths; price subfloor replacement and joist repair allowance before tile dreams." },
      { step: "Rough plumbing/electrical", detail: "Valve heights, drain locations, GFCI, fan/light, heated floor circuit if spec'd — inspected before board." },
      { step: "Waterproofing system", detail: "Cement board or foam board, membrane (liquid or sheet) on shower walls/floor, pan slope to drain, flood test before tile. Corners and penetrations detailed per manufacturer." },
      { step: "Tile, glass, fixtures, ventilation", detail: "Tile layout centered and planned, grout/caulk at changes of plane, glass measured after tile, fan sized and ducted outside, fixtures trimmed and tested." },
    ],
    lessons: [
      {
        id: "r-bath-waterproof",
        title: "Waterproofing: the membrane is the shower",
        mins: 9,
        body: [
          "Tile, grout, and stone all pass water. The waterproofing layer — sheet membrane, liquid-applied membrane, or foam board system installed per its manufacturer — is what keeps the framing dry. Seams, corners, niches, benches, and valve penetrations are the details that decide success, and the flood test (plug the drain, fill the pan, wait, check below) is the proof before tile hides everything. Skipping the flood test to save a day is how you buy a callback in year two.",
          "Estimate bathrooms per room by scope tier, with tile priced per square foot by size/complexity (large format, mosaics, niches, and benches all add labor). Subfloor rot allowance belongs in every older-bath estimate. And ventilation is part of waterproofing: a properly sized fan ducted outside, on a timer or humidity sensor, protects paint, grout, and the next owner's opinion of your work.",
        ],
        takeaways: [
          "Tile is decoration; the membrane behind it is the waterproofing.",
          "Flood-test the pan before tile — proof before it's hidden.",
          "Price per bathroom by tier, with a subfloor-rot allowance.",
        ],
      },
      {
        id: "r-bath-diy",
        title: "DIY tile and fixtures: where the savings are",
        mins: 8,
        body: [
          "Tile setting is learnable and the labor savings are large: layout planning, flat substrate, correct thinset and trowel size, spacers/leveling clips, grout and caulk discipline. Start with a floor or backsplash before a shower; showers add slope, membrane, and niche details where mistakes leak. Rent a wet saw, buy 10-15% extra tile, and dry-lay the pattern — cuts at edges reveal planning quality.",
          "Fixture trim (toilet, vanity, faucets, mirror, lights) is straightforward DIY. Glass shower enclosures are measured and installed by shops. Moving drains/vents in slab or structural floors is plumber territory. A common smart split: sub the shower waterproofing/tile if it's your first, DIY everything else in the room — then take the shower on the next house with the lessons priced in.",
        ],
        takeaways: [
          "Learn tile on floors/backsplashes; showers are the exam.",
          "Buy extra tile; dry-lay before thinset.",
          "Glass and drain moves are shop/plumber work.",
        ],
      },
    ],
    terms: [
      { term: "Membrane", def: "Sheet or liquid waterproofing layer behind tile — the actual water barrier." },
      { term: "Flood test", def: "Filling the shower pan with water to prove waterproofing before tile." },
      { term: "Change of plane", def: "Inside corners where surfaces meet — caulked, not grouted, because they move." },
      { term: "Thinset", def: "Cement-based tile adhesive; type and trowel size match tile size/substrate." },
    ],
    inspection: [
      "Plumbing/electrical rough inspected; shower pan flood test witnessed or documented",
      "GFCI protection, fan ducted outside, tempered glass where required",
      "Water heater/anti-scald valve settings verified at trim",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Tile and fixture DIY saves heavily, but shower waterproofing punishes first attempts invisibly. Learn the membrane system on a lower-stakes surface first.",
      learnFirst: "One complete waterproofing system (pick a manufacturer and follow it exactly) and tile layout planning.",
    },
    mistakes: [
      "Treating grout as waterproofing",
      "Skipping the flood test",
      "Grouting inside corners instead of caulking changes of plane",
    ],
    fieldwork:
      "Price one bathroom at three tiers — cosmetic, tub/shower swap, full gut — with tile per square foot and fixture packages itemized. Note which tier your likely exit actually pays for.",
    quiz: [
      {
        q: "What actually waterproofs a tile shower?",
        options: ["Grout sealer", "The membrane system behind the tile", "Large tiles", "Caulk at the corners"],
        answer: 1,
        why: "Tile and grout pass water by design; the membrane, correctly seamed and flood-tested, is the barrier.",
      },
      {
        q: "Inside corners in tile get…",
        options: ["Grout", "Flexible caulk/silicone", "Nothing", "Extra thinset"],
        answer: 1,
        why: "Changes of plane move; rigid grout cracks there. Flexible sealant is the detail.",
      },
      {
        q: "Why price bathrooms per room instead of per square foot?",
        options: ["Tradition", "Trade density: plumbing, electrical, waterproofing, tile, glass in a tiny footprint", "Bathrooms have no square feet", "Tile is free"],
        answer: 1,
        why: "Cost follows fixtures and systems, not area. Per-bathroom tiers estimate far more accurately.",
      },
    ],
    estimate: {
      unit: "Per bathroom by scope tier; tile per sq ft by complexity",
      measure: "Bath count, shower/tub type, tile area, layout moves, subfloor condition",
      drivers: ["Layout/drain moves", "Tile size, niches, benches, glass", "Rot found at subfloor/framing"],
      buildYourNumber: "Keep per-bathroom actuals by tier from every job; tile labor per sq ft by format. Two jobs of data beats any published average.",
    },
  },
  {
    id: "r-flooring",
    code: "RH-13",
    title: "Flooring: Subfloor to Surface",
    tagline: "The largest visible surface — continuity sells, prep decides.",
    img: floorImg,
    alt: "New hardwood flooring being installed in a renovated room",
    window: "After paint (or protected through it); before trim/doors final",
    components: "#21 Flooring",
    overview:
      "Flooring is measured in square feet and judged in photographs. The rehab decisions: refinish vs replace, material by room and exit, subfloor prep, and transitions. Continuous flooring through main spaces reads larger and newer; patchwork room-by-room reads as a rental — sometimes that's exactly right.",
    sequence: [
      { step: "Verdict per surface", detail: "Refinishable hardwood under carpet is found money. Failed laminate, stained carpet, cracked tile: replace. Pet damage may mean subfloor sealing/replacement." },
      { step: "Subfloor prep", detail: "Flatness, squeaks screwed down, rot replaced, moisture tested before wood/laminate. Flooring telegraphs every subfloor sin." },
      { step: "Material by exit and room", detail: "LVP for rentals/wet areas, hardwood or engineered for retail, tile in baths/entries, carpet only where market expects (bedrooms in some regions)." },
      { step: "Install with expansion and transitions", detail: "Acclimation for wood, expansion gaps, underlayment where required, transitions planned at doorways, baseboards/quarter-round sequenced." },
      { step: "Protect through punch", detail: "Flooring installed late gets damaged by remaining trades; cover it or sequence it after heavy work." },
    ],
    lessons: [
      {
        id: "r-flooring-estimate",
        title: "Estimating flooring: area, prep, and waste",
        mins: 8,
        body: [
          "Measure room by room, add waste (5-10% straight lay, more for diagonal/herringbone), and price material + underlayment + labor per square foot by type. Then price the invisible: demo/disposal of old flooring (layers!), subfloor repair allowance, leveling compound, transitions, baseboard removal/reinstall. The per-square-foot material price is the smallest honest number in flooring.",
          "Refinishing existing hardwood is often the highest-return line in a rehab — priced per square foot, it buys the retail look without material cost. Check thickness (how many sandings remain), stain damage depth, and whether boards hide under carpet in main rooms. For rentals, LVP's waterproof, replaceable-plank durability usually beats both carpet and cheap laminate on lifecycle cost.",
        ],
        takeaways: [
          "Area + waste + demo layers + subfloor prep = the real flooring number.",
          "Refinishable hardwood under carpet is found money — check before demo.",
          "Rentals: lifecycle cost favors LVP over carpet/laminate.",
        ],
      },
      {
        id: "r-flooring-diy",
        title: "Installing floors: LVP, laminate, hardwood, tile",
        mins: 8,
        body: [
          "Click-lock LVP/laminate is the most DIY-friendly floor: flat subfloor, underlayment, staggered joints, expansion gaps hidden by baseboards, cuts with a saw and patience. Hardwood nail-down adds acclimation, moisture testing, and a rented nailer — learnable, slower. Hardwood refinishing is drum-sander work where beginners leave waves; many rehabbers sub refinishing and DIY everything else. Tile floors demand flat, stiff substrate and layout planning (see bathrooms).",
          "Sequence flooring after paint when possible, or protect it ruthlessly. Baseboards come off before flooring and go back after — budget that labor and the caulk/paint touch-up. Doors may need undercutting for new floor height; plan it before the doors are rehung and painted.",
        ],
        takeaways: [
          "Click LVP: best DIY savings-to-risk ratio in flooring.",
          "Refinishing waves are forever — sub it until you've practiced.",
          "Baseboards and door undercuts are part of the flooring scope.",
        ],
      },
    ],
    terms: [
      { term: "LVP", def: "Luxury vinyl plank: waterproof click-lock flooring, rental-rehab standard." },
      { term: "Acclimation", def: "Letting wood flooring equalize to house humidity before install." },
      { term: "Telegraphing", def: "Subfloor imperfections showing through finished flooring." },
      { term: "Transition", def: "Strip/profile bridging two flooring types or heights at doorways." },
    ],
    inspection: [
      "Moisture testing documented before wood/laminate install",
      "Floor height changes checked against door swings, appliances, stair nosings",
      "Tile substrate deflection/flatness verified before setting",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "LVP/laminate and even nail-down hardwood are learnable with big labor savings. Refinishing and large tile are the sub candidates.",
      learnFirst: "Subfloor flatness prep and click-lock layout with proper stagger/expansion.",
    },
    mistakes: [
      "New flooring over unflat, squeaky, or moisture-wet subfloor",
      "No waste allowance; running short of a discontinued lot",
      "Installing floors before paint/heavy trades without protection",
    ],
    fieldwork:
      "Measure a house's flooring room by room, price LVP material+labor vs your DIY material-only, and check what's under any carpet corner you can lift. Enter per-sq-ft numbers in the Estimator.",
    quiz: [
      {
        q: "Hardwood under old carpet in main rooms usually means…",
        options: ["Demo it all", "Price refinishing first — often the highest-return line", "Cover with laminate", "It's always ruined"],
        answer: 1,
        why: "Refinishing buys the retail hardwood look at per-sq-ft labor cost, no new material. Check thickness and stain depth.",
      },
      {
        q: "Flooring estimates most often miss…",
        options: ["Material price", "Demo layers, subfloor prep, transitions, baseboard labor", "Room count", "Waste"],
        answer: 1,
        why: "The visible per-sq-ft price hides disposal, prep, and trim labor that can rival material cost.",
      },
      {
        q: "Best DIY flooring for a first rehab?",
        options: ["Herringbone hardwood", "Click-lock LVP on a flat subfloor", "Large-format tile", "Drum-sander refinishing"],
        answer: 1,
        why: "Forgiving install, waterproof, replaceable planks — savings without specialized risk.",
      },
    ],
    estimate: {
      unit: "Per sq ft installed by material, plus demo/prep allowances",
      measure: "Room areas, waste %, old flooring layers, subfloor condition",
      drivers: ["Subfloor repair/leveling", "Pattern complexity and transitions", "Refinish vs replace verdict"],
      buildYourNumber: "Keep per-sq-ft material and labor by flooring type, plus your demo/prep actuals per room.",
    },
  },
  {
    id: "r-finish",
    code: "RH-14",
    title: "Interior Paint, Trim, Doors & Carpentry",
    tagline: "The finish layer buyers touch — prep and caulk are the craft.",
    img: paintImg,
    alt: "Painter rolling interior wall paint during a renovation",
    window: "After drywall/flooring sequence; the visible final stretch",
    components: "#18 Carpentry (doors/trim) · #19 Interior Painting",
    overview:
      "Interior paint and trim are where a rehab starts looking finished — and where sloppy prep announces itself in every photo. This module covers paint as a prep system, trim/door carpentry, hardware, and the small carpentry (closets, shelving, repairs) that makes a house feel complete.",
    sequence: [
      { step: "Prep like it matters (it is the job)", detail: "Patch, sand, caulk trim gaps, mask, prime stains with shellac/oil primer, PVA on new drywall. Paint reveals prep; it never hides it." },
      { step: "Paint order", detail: "Ceilings, walls, trim/doors — or trim sprayed first in empty rehabs. Two coats, cut lines sharp, sheen by room (flat ceilings, eggshell/satin walls, semi-gloss trim)." },
      { step: "Trim carpentry", detail: "Baseboards, casing, crown where market expects; mitered or butt joints with coping on inside corners, caulked and painted as one system." },
      { step: "Doors and hardware", detail: "Slab vs prehung replacement, jamb repair, hinge/lock alignment, consistent hardware finish through the house." },
      { step: "Closets and small carpentry", detail: "Shelving/rods, pantry, laundry hookups area, attic access, handrails — the completeness details appraisers notice." },
    ],
    lessons: [
      {
        id: "r-finish-paint",
        title: "Interior paint estimating and execution",
        mins: 8,
        body: [
          "Painters price per square foot of wall/ceiling or per room, driven by prep condition, ceiling height, color change (dark-to-light needs primer/extra coat), and trim scope. Your estimate should separate walls/ceilings from trim/doors/cabinets — trim is slow, fiddly labor that per-room prices hide. Material is the minor cost; prep and cut-in labor are the job.",
          "DIY painting saves real money and the skill is mostly prep discipline plus cutting-in practice. Spraying trim/doors in an empty rehab gives a factory finish but demands masking skill; rolling walls with a quality 3/8-inch nap and keeping a wet edge beats cheap tools every time. One consistent warm-white palette through a rehab photographs bigger and touches up forever — save accent walls for retail flips where comps show them.",
        ],
        takeaways: [
          "Separate walls/ceilings from trim/doors in the estimate.",
          "Prep and cut-in are the labor; paint gallons are minor.",
          "One palette through the house: bigger photos, easy touch-ups.",
        ],
      },
      {
        id: "r-finish-trim",
        title: "Trim and doors: the carpentry buyers touch",
        mins: 8,
        body: [
          "Trim is priced per linear foot installed, by profile/size, with casing per opening and crown at a premium for its angles. Coped inside corners stay tight through seasons; mitered inside corners open. Caulk and paint unify trim into architecture — uncaulked gaps read as 'flip' in photos. Match trim scale to ceiling height and neighborhood: skinny builder trim in a retail flip undersells the rooms.",
          "Interior doors: replacing slabs in sound jambs is fast and cheap; prehung units fix racked jambs and latch alignment at higher labor. Hollow-core for rentals, solid-core where retail buyers feel the difference. Consistent lever/knob hardware, hinges, and stops through the house cost little and read as intentional. Learn to hang, shim, and adjust a door — it's a lifetime rehab skill with daily use.",
        ],
        takeaways: [
          "Coped corners + caulk + paint = trim that reads as architecture.",
          "Slab vs prehung is a jamb-condition decision, priced per opening.",
          "Consistent hardware is cheap intentionality.",
        ],
      },
    ],
    terms: [
      { term: "Cutting in", def: "Brush-painting edges/corners before rolling the field." },
      { term: "Coping", def: "Shaping trim end to match the profile it meets — tight inside corners." },
      { term: "Prehung door", def: "Door slab pre-mounted in its jamb, installed as a unit." },
      { term: "Sheen", def: "Paint gloss level: flat, eggshell, satin, semi-gloss — by surface and room." },
    ],
    inspection: [
      "Handrail/guardrail code verified on stairs and landings",
      "Bedroom egress and closet requirements checked for room count claims",
      "Lead-safe work practices where pre-1978 paint is disturbed",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "Paint and trim are labor-heavy, low-risk, high-visibility — the core DIY savings of a rehab. Pros win on speed when holding costs bite.",
      learnFirst: "Prep discipline, cutting-in, coping inside corners, and door hanging/adjustment.",
    },
    mistakes: [
      "Painting over unprepped walls and uncaulked trim",
      "Glossy walls showing every drywall flaw (wrong sheen)",
      "Mismatched hardware and door styles room to room",
    ],
    fieldwork:
      "Price one room's paint both ways: painter bid vs your material + hours. Then measure its trim linear feet and price baseboard/casing installed vs DIY. That's your finish-layer labor value.",
    quiz: [
      {
        q: "Interior paint cost is mostly…",
        options: ["Paint gallons", "Prep and cut-in labor", "Roller covers", "Primer"],
        answer: 1,
        why: "Material is minor; patching, caulking, masking, and cutting-in consume the hours.",
      },
      {
        q: "Inside trim corners stay tightest when…",
        options: ["Mitered at 45°", "Coped to the mating profile", "Butted square", "Glued only"],
        answer: 1,
        why: "Coping nests into the profile and hides seasonal movement that opens miters.",
      },
      {
        q: "Trim/doors should be estimated separately from walls because…",
        options: ["Different paint color", "Trim labor is slow and fiddly; per-room prices hide it", "Trim needs no prep", "Doors are free"],
        answer: 1,
        why: "Linear feet of trim and per-opening casing/door labor behave nothing like wall square footage.",
      },
    ],
    estimate: {
      unit: "Paint per sq ft or per room (trim separate); trim per linear ft; doors per opening",
      measure: "Wall/ceiling area, trim linear feet, door count, prep condition",
      drivers: ["Prep condition and color change", "Ceiling height and crown scope", "Slab vs prehung door verdicts"],
      buildYourNumber: "Track painter bids per room with trim broken out, and your own hours per room — the DIY rate you actually earn.",
    },
  },
  {
    id: "r-exit",
    code: "RH-15",
    title: "Punch, Appraisal & the BRRRR Exit",
    tagline: "Finish like an appraiser is coming — because one is.",
    img: handoverImg,
    alt: "Finished house exterior ready for handover",
    window: "Final two weeks — where the rehab becomes money",
    components: "Putting it all together · #22 Permits (closeout) · #25 Miscellaneous",
    overview:
      "The last module is the first module's promise kept: punch-list discipline, permit closeout, cleaning and staging for appraisal/photos, tenant or buyer handover, and the refinance that makes BRRRR work. Your rehab estimate, actuals, and lessons feed the price book that makes the next deal sharper.",
    sequence: [
      { step: "Punch list walk", detail: "Room by room with blue tape: paint touch-ups, caulk gaps, door adjustments, outlet covers, grout haze, every fixture tested, every window operated." },
      { step: "Permits closed, paper collected", detail: "Final inspections passed, warranties filed (roof, HVAC, appliances, foundation), manuals and paint codes left for the next owner/tenant." },
      { step: "Deep clean and curb reset", detail: "Construction dust out of every track and vent, windows washed, yard mowed/edged/mulched, entry staged — appraisal and listing photos happen once." },
      { step: "Appraisal/tenant/buyer package", detail: "Scope summary with before/after photos, permit records, rent comps for the appraiser, lease-ready systems documentation." },
      { step: "Job-cost the rehab", detail: "Estimate vs actual by component, hours by DIY task, surprises logged. Update the price book while memory is fresh — this is compound interest." },
    ],
    lessons: [
      {
        id: "r-exit-punch",
        title: "Punch discipline: the last 2% buyers judge",
        mins: 7,
        body: [
          "Buyers, tenants, and appraisers judge the whole rehab by its worst details: the uncaulked baseboard gap, the paint line wobble, the door that sticks, the grout haze. A systematic punch walk — same order every time, tape on every flaw, list by trade — converts 'almost done' into done. Hold final payments until punch items clear; leverage lives in the last check, for subs and for your own motivation.",
          "Cleaning is a trade, not an afterthought: construction dust in HVAC returns, window tracks, and appliance seals reads as 'unfinished' no matter how good the work is. Budget a professional deep clean on retail exits; DIY it on rentals with the same checklist. Then photograph everything — before/after pairs are your appraisal package, your listing, your lender credibility, and your content.",
        ],
        takeaways: [
          "Punch walk in fixed order, tape every flaw, list by trade.",
          "Final payment follows punch completion — always.",
          "Deep clean and photos are part of the product, not extras.",
        ],
      },
      {
        id: "r-exit-brrrr",
        title: "The refinance: where rehab quality becomes capital",
        mins: 9,
        body: [
          "BRRRR math: buy + rehab + holding/closing, refinance at appraised ARV (typically a percentage of value), pull capital back out, rent covers the new payment. The rehab's job in that equation is appraised value per dollar spent — which is why finish level matched to comps, permits closed, and systems documented matter as much as tile choice. Appraisers value condition, updates, room/bath count, and comparable sales; your scope summary and before/after photos help them see the work.",
          "Seasoning rules, rent requirements, and appraisal gaps are lender-specific — know your refi lender's rules before you buy, not after you rehab. If the appraisal lands low, options include appraisal reconsideration with better comps, a different lender, or holding longer; all are easier if your rehab budget had contingency and your purchase price had margin. The estimate discipline from Module 1 is what makes this module boring — and boring refinances are the goal.",
        ],
        takeaways: [
          "Appraised value per rehab dollar is the BRRRR scoreboard.",
          "Know refi lender rules (seasoning, rent, LTV) before buying.",
          "Margin at purchase + contingency in rehab = boring, successful refi.",
        ],
      },
    ],
    terms: [
      { term: "Punch list", def: "The itemized list of defects/incompletions to fix before final payment/handover." },
      { term: "Seasoning", def: "Lender-required ownership period before refinance at new appraised value." },
      { term: "Job costing", def: "Comparing estimate vs actual by component to sharpen future estimates." },
      { term: "ARV appraisal", def: "Post-rehab valuation from comparable sales — the refi's foundation." },
    ],
    inspection: [
      "All permits finaled and closed; certificate/documentation filed",
      "Smoke/CO, GFCI, water-heater safety re-verified at handover",
      "Warranties, manuals, paint/finish codes transferred to owner/tenant file",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "Punch, cleaning coordination, documentation, and job-costing are owner work with outsized return. Nobody cares about the last 2% like the person whose capital is in it.",
      learnFirst: "A fixed punch-walk order and an estimate-vs-actual spreadsheet habit.",
    },
    mistakes: [
      "Releasing final payments before punch clears",
      "Appraisal scheduled before cleaning, curb reset, and permit closeout",
      "Skipping job-cost review — repeating the same estimating errors",
    ],
    fieldwork:
      "Build your punch checklist and appraisal package template now, before you need them: scope summary, before/after photos, permits, warranties, rent comps. Then run a mock BRRRR refi on your Module 1 estimate.",
    quiz: [
      {
        q: "Final sub payment should be released…",
        options: ["At substantial completion", "After punch items clear and finals pass", "When the sub asks", "Before appraisal"],
        answer: 1,
        why: "The last check is the leverage that gets details finished. Spend it on completion.",
      },
      {
        q: "In BRRRR, the rehab's scoreboard is…",
        options: ["Total spent", "Appraised value created per rehab dollar", "Speed alone", "Luxury finishes"],
        answer: 1,
        why: "The refi lends against appraised value; value-per-dollar decides how much capital comes back out.",
      },
      {
        q: "Job-costing after each rehab matters because…",
        options: ["Taxes require it", "Estimate-vs-actual by component compounds into a price book that wins deals", "Subs request it", "It delays the next project"],
        answer: 1,
        why: "Your actuals replace published averages; each job makes the next estimate — and offer — sharper.",
      },
    ],
    estimate: {
      unit: "Per job: punch/clean/stage package + holding costs to exit",
      measure: "Punch items by trade, days of hold remaining, appraisal/lender requirements",
      drivers: ["Permit closeout delays", "Appraisal value vs ARV assumption", "Seasoning and rent documentation"],
      buildYourNumber: "Track holding cost per day and punch/clean actuals; include them in every future estimate's miscellaneous line.",
    },
  },
];

/** The 25 estimating components, for the Estimator worksheet. */
export const REHAB_COMPONENTS: { id: string; n: number; label: string; unit: string; moduleId: string; range?: readonly [number, number] }[] = [
  { id: "roof", n: 1, label: "Roof", unit: "squares", moduleId: "r-roof" },
  { id: "gutters", n: 2, label: "Gutters, soffit & fascia", unit: "linear ft", moduleId: "r-roof" },
  { id: "siding", n: 3, label: "Siding", unit: "squares", moduleId: "r-exterior" },
  { id: "ext-paint", n: 4, label: "Exterior painting", unit: "sq ft wall", moduleId: "r-exterior" },
  { id: "decks", n: 5, label: "Decks & porches", unit: "sq ft", moduleId: "r-site" },
  { id: "concrete", n: 6, label: "Concrete", unit: "sq ft", moduleId: "r-site" },
  { id: "garage", n: 7, label: "Garage", unit: "job", moduleId: "r-site" },
  { id: "landscape", n: 8, label: "Landscaping", unit: "job", moduleId: "r-site" },
  { id: "septic", n: 9, label: "Septic system", unit: "job", moduleId: "r-site" },
  { id: "foundation", n: 10, label: "Foundation", unit: "job", moduleId: "r-structure" },
  { id: "demo", n: 11, label: "Demo", unit: "rooms/loads", moduleId: "r-demo" },
  { id: "plumbing", n: 12, label: "Plumbing", unit: "baths/job", moduleId: "r-plumbing" },
  { id: "electrical", n: 13, label: "Electrical", unit: "job/devices", moduleId: "r-electrical" },
  { id: "hvac", n: 14, label: "HVAC", unit: "system", moduleId: "r-hvac" },
  { id: "framing", n: 15, label: "Framing", unit: "linear ft", moduleId: "r-walls" },
  { id: "insulation", n: 16, label: "Insulation", unit: "sq ft", moduleId: "r-walls" },
  { id: "sheetrock", n: 17, label: "Sheetrock", unit: "sq ft", moduleId: "r-walls" },
  { id: "carpentry", n: 18, label: "Carpentry — doors, windows, trim", unit: "units/linear ft", moduleId: "r-finish" },
  { id: "int-paint", n: 19, label: "Interior painting", unit: "sq ft/rooms", moduleId: "r-finish" },
  { id: "cabinets", n: 20, label: "Cabinets & countertops", unit: "linear ft", moduleId: "r-kitchen" },
  { id: "flooring", n: 21, label: "Flooring", unit: "sq ft", moduleId: "r-flooring" },
  { id: "permits", n: 22, label: "Permits", unit: "job", moduleId: "r-scope" },
  { id: "mold", n: 23, label: "Mold", unit: "job", moduleId: "r-demo" },
  { id: "termites", n: 24, label: "Termites", unit: "job", moduleId: "r-demo" },
  { id: "misc", n: 25, label: "Miscellaneous", unit: "job", moduleId: "r-scope" },
];

export const REHAB_CHECKLISTS: ChecklistGroup[] = [
  {
    id: "r-walk",
    title: "Walkthrough & scope",
    intro: "Same order every house, so nothing gets skipped.",
    items: [
      { id: "finish", label: "Finish level set from ARV/comps", detail: "Rental-grade vs retail decided before pricing anything." },
      { id: "components", label: "All 25 components verdicted", detail: "Leave / repair / replace, with photos of each." },
      { id: "deal-killers", label: "Deal-killers hunted first", detail: "Foundation, roof structure, sewer, panel, mold, termites." },
      { id: "ages", label: "Data plates read", detail: "Roof age estimate, HVAC, water heater — age is a price." },
      { id: "measure", label: "Measured in natural units", detail: "Squares, linear feet, square feet, counts — ready to price." },
      { id: "contingency", label: "Contingency sized to age/depth", detail: "Older and deeper rehabs carry more unknown." },
    ],
  },
  {
    id: "r-bids",
    title: "Bidding the rehab",
    intro: "Your line items vs their line items — that's the negotiation.",
    items: [
      { id: "sow", label: "Written scope per component", detail: "Same SOW to every bidder; inclusions and exclusions named." },
      { id: "split", label: "Material vs labor split requested", detail: "Tells you where DIY saves and whether bids are fair." },
      { id: "allowances", label: "Allowances named (fixtures, tile, counters)", detail: "No mystery lump sums where budgets bleed." },
      { id: "license", label: "License/insurance verified", detail: "Board lookup and carrier certificates, not photocopies." },
      { id: "payments", label: "Milestone payments + lien waivers", detail: "Pay for completed, inspected work; final after punch." },
      { id: "permits", label: "Who pulls which permit, in writing", detail: "And who schedules inspections." },
    ],
  },
  {
    id: "r-sequence",
    title: "Rehab sequence",
    intro: "Dry-in and rough work first; finishes last; inspections between.",
    items: [
      { id: "hazards", label: "Hazards tested before demo", detail: "Lead, asbestos, mold extent in older homes." },
      { id: "dryin", label: "Roof/exterior dry-in early", detail: "No interior money under a leaking roof." },
      { id: "rough", label: "Rough MEP inspected before closing walls", detail: "Photograph every cavity before drywall." },
      { id: "leadtimes", label: "Long-lead items ordered (cabinets, windows, HVAC)", detail: "Lead time is schedule; order against the sequence." },
      { id: "punch", label: "Punch walk + permit closeout", detail: "Tape every flaw; finals passed; warranties filed." },
      { id: "jobcost", label: "Estimate vs actual by component", detail: "Update the price book while memory is fresh." },
    ],
  },
];
