// The A–Z curriculum. Order is real construction order: each phase is a
// gate the next one depends on. Content is editorial teaching material;
// jurisdiction-specific rules (permits, licensing, code editions) are
// taught as patterns to verify locally, never as settled local fact.

import landImg from "./assets/land.jpg";
import siteImg from "./assets/site.jpg";
import foundationImg from "./assets/foundation.jpg";
import framingImg from "./assets/framing.jpg";
import roofImg from "./assets/roof.jpg";
import envelopeImg from "./assets/envelope.jpg";
import mepImg from "./assets/mep.jpg";
import insulationImg from "./assets/insulation.jpg";
import drywallImg from "./assets/drywall.jpg";
import finishesImg from "./assets/finishes.jpg";
import handoverImg from "./assets/handover.jpg";
import gcImg from "./assets/gc.jpg";

export interface Lesson {
  id: string;
  title: string;
  mins: number;
  body: string[];
  takeaways: string[];
}

export interface QuizQ {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Phase {
  id: string;
  code: string;
  title: string;
  tagline: string;
  img: string;
  alt: string;
  window: string;
  overview: string;
  sequence: { step: string; detail: string }[];
  lessons: Lesson[];
  terms: { term: string; def: string }[];
  inspection: string[];
  diy: { verdict: "DIY-friendly" | "Hybrid" | "Sub it out"; rationale: string; learnFirst: string };
  mistakes: string[];
  fieldwork: string;
  quiz: QuizQ[];
  /** Rehab modules only: which of the 25 estimating components this covers. */
  components?: string;
  /** Rehab modules only: how to price this component with your own local numbers. */
  estimate?: { unit: string; measure: string; drivers: string[]; buildYourNumber: string };
}

export const PHASES: Phase[] = [
  {
    id: "land",
    code: "PH-01",
    title: "Land, Money & Permits",
    tagline: "The house is won or lost on paper before a shovel touches dirt.",
    img: landImg,
    alt: "Surveyor in a hard hat and hi-vis vest checking a building lot with surveying equipment",
    window: "Weeks to months — the longest, cheapest phase to get right",
    overview:
      "Before framing, before concrete, a build is three questions: Is this lot buildable? Can I finance the whole sequence, not just the start? Will the jurisdiction let me build it, and as whom — owner-builder or licensed GC? Every dollar of confusion here multiplies later, because land, plans, and permits lock in what every later phase is allowed to do.",
    sequence: [
      { step: "Pick the lot like an investor", detail: "Zoning, setbacks, easements, flood zone, soil/septic suitability, utility access (water, sewer or septic, power, gas, internet), slope and drainage, and what comparable finished homes sell for on that street. A cheap lot with no sewer tap and bad soil is not cheap." },
      { step: "Due diligence before closing", detail: "Survey, title search, perc test if septic, utility tap fees, HOA/de deed restrictions, and a call to the building department: 'What do you require to permit a single-family home here?' Get answers before you own the problem." },
      { step: "Plans that can actually be permitted", detail: "Stock plans are a starting sketch. Most jurisdictions want site plan, floor plans, elevations, foundation and framing details, energy compliance, and sometimes engineered trusses or a soils report. Budget for a designer/architect and structural review where required." },
      { step: "Financing the sequence", detail: "Construction loans pay in draws after inspected milestones, usually converting to a mortgage at completion. Lenders care about your builder (or owner-builder plan), budget, appraisal of the finished home, and contingency. Cash builds skip the lender but not the discipline." },
      { step: "Permits and the owner-builder question", detail: "Rules vary by state and county: many places let an owner act as their own contractor on a home they'll live in, often with an affidavit, direct-supervision duty, and a presumption against you if you sell or rent within about a year. Electrical and plumbing frequently have separate licensing. Permits and inspections apply either way." },
      { step: "Budget + schedule baseline", detail: "Build a line-item budget by phase with allowances (fixtures, flooring) named explicitly and a contingency you protect. Then a schedule that respects inspection gates and long-lead items (windows, trusses, cabinets). This baseline is what you'll manage against for a year." },
    ],
    lessons: [
      {
        id: "land-lot",
        title: "Reading a lot like a builder",
        mins: 8,
        body: [
          "A lot is not dirt; it's a set of permissions and constraints. Zoning tells you what can exist there. Setbacks draw the invisible box your house must fit inside. Easements carve out strips you can't build on. Flood maps decide insurance and finished-floor height. Utilities decide five-figure tap fees or a septic system. Slope decides excavation and foundation cost more than almost anything else you choose.",
          "Walk it after rain if you can. Where does water stand and where does it run? Water management starts here: a house that sits high with grade falling away from it will forgive a decade of small mistakes; a house in a bowl will punish perfect ones. For a future BRRRR or spec exit, also read the street — the finished value is capped by neighbors no matter how well you build.",
        ],
        takeaways: [
          "Buildable area = lot minus setbacks, easements, septic reserve, and unbuildable slope.",
          "Tap fees, septic, and grading are where 'cheap land' gets expensive.",
          "Drainage and finished-floor height are decided by the lot, not the house.",
        ],
      },
      {
        id: "land-permit",
        title: "Permits, codes & the owner-builder path",
        mins: 9,
        body: [
          "Most U.S. jurisdictions build to some edition of the International Residential Code (IRC) with local amendments. The permit set is your contract with that code: plans get reviewed, then inspectors verify the work at gates — foundation, framing, rough MEP, insulation, final. Inspections are not bureaucracy to dodge; they are free quality control and the paper trail your future buyer, lender, and insurer will ask for.",
          "There is no single national owner-builder rule. The common pattern: you may act as your own GC on a home for your own occupancy, you sign a disclosure/affidavit, you directly supervise, and selling or leasing soon after completion (often within a year) creates a presumption you built it for sale — which can require a license you don't have. Electrical and plumbing often need licensed trades regardless. Before buying land, ask the building department exactly: Can I pull the building permit in my name? Which trades must pull their own? Is there an affidavit or homeowner exam? Does renting or selling within a year change anything?",
        ],
        takeaways: [
          "Permit + inspections = legal house, financeable house, sellable house.",
          "Owner-builder is usually for your own home, with supervision duties and resale conditions.",
          "Licensing is state/county law — verify for your exact address before you commit.",
        ],
      },
      {
        id: "land-money",
        title: "How construction money actually flows",
        mins: 8,
        body: [
          "Construction financing pays in draws: the lender releases money after an inspector confirms a milestone (foundation complete, framing complete, and so on). That means you or your subs float work between draws, and a slow inspection is a cash-flow event, not just a schedule event. Lenders underwrite the finished appraisal, your budget's realism, and who is building — an owner-builder without experience is a harder loan than a licensed GC with a track record.",
          "Your budget needs three buckets people forget: soft costs (plans, permits, tap fees, surveys, insurance), allowances (the placeholder numbers for cabinets, counters, fixtures, flooring — where budgets quietly bleed), and contingency for the unknowns underground and inside walls. A GC's overhead and profit is the price of transferring this coordination risk; when you self-perform the GC role, that margin is your pay for doing the job — earn it by actually doing the job.",
        ],
        takeaways: [
          "Draws follow inspected milestones — schedule and cash flow are the same problem.",
          "Allowances and soft costs are where budgets lie; name them line by line.",
          "Contingency is not padding to spend; it's insurance you hope to keep.",
        ],
      },
    ],
    terms: [
      { term: "Setback", def: "Minimum distance a structure must sit from property lines and streets." },
      { term: "Easement", def: "Someone else's legal right to use part of your lot (utilities, access); usually unbuildable." },
      { term: "Perc test", def: "Soil absorption test that decides whether a septic system can work on the lot." },
      { term: "Draw", def: "A staged release of construction-loan funds after a milestone is inspected." },
      { term: "Allowance", def: "A placeholder budget amount for an item not yet selected (e.g., lighting)." },
      { term: "IRC", def: "International Residential Code — the model code most U.S. jurisdictions adopt with local amendments." },
    ],
    inspection: [
      "Plan review approval before any ground is broken",
      "Confirm which inspections your jurisdiction requires and in what order",
      "Verify who may pull each permit (you vs. licensed trades) in writing",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "This phase is research, phone calls, and spreadsheets — exactly where an owner-builder should personally be. Hire the surveyor, designer, and (where required) engineer; keep the decisions.",
      learnFirst: "How to read a plat/survey, zoning table, and a set of plans well enough to ask sharp questions.",
    },
    mistakes: [
      "Buying the lot before confirming sewer/septic, tap fees, and buildable area.",
      "Treating stock plans as permit-ready in a jurisdiction that wants engineering.",
      "Budgeting construction only — forgetting soft costs, allowances, and contingency.",
      "Assuming owner-builder rules from a video apply in your county.",
    ],
    fieldwork:
      "Pick a real listed lot in a market you'd build in. Find its zoning, setbacks, flood zone, and utility situation from public records, then write the five questions you'd ask that building department before making an offer.",
    quiz: [
      {
        q: "A lot is priced well below neighbors. What's the most likely builder-relevant reason to investigate first?",
        options: ["The seller is in a hurry", "Septic/tap-fee/grading costs or a small buildable area", "The grass needs mowing", "It has no HOA"],
        answer: 1,
        why: "Cheap lots usually carry hidden site costs: no sewer, failing perc, steep slope, easements, or setbacks that shrink the buildable box.",
      },
      {
        q: "Under the common owner-builder pattern, which action most risks violating the exemption?",
        options: ["Hiring licensed electricians", "Passing inspections", "Selling or renting the home within about a year of completion", "Supervising the work yourself"],
        answer: 2,
        why: "Many jurisdictions presume a quick sale/lease means you built for profit without a license. Direct supervision and licensed subs are expected, not violations.",
      },
      {
        q: "How does a construction loan typically release money?",
        options: ["All upfront at closing", "In draws after inspected milestones", "Only after you move in", "Weekly, regardless of progress"],
        answer: 1,
        why: "Draws follow verified progress — which is why inspection timing drives both schedule and cash flow.",
      },
    ],
  },
  {
    id: "site",
    code: "PH-02",
    title: "Site Work & Excavation",
    tagline: "Shape the ground so water, trucks, and inspectors all cooperate.",
    img: siteImg,
    alt: "Excavator digging and grading earth at a house construction site",
    window: "Days to a few weeks, weather permitting",
    overview:
      "Site work turns a lot into a jobsite: clearing, erosion control, rough grading, excavation for the foundation, utility trenches, and a pad or hole that is level, compacted, and drained. It looks like 'just digging,' but elevations set here decide whether the foundation, driveway, septic, and drainage all work together — and dirt moved twice is money burned.",
    sequence: [
      { step: "Layout and batter boards", detail: "The surveyor or builder stakes the house corners and a benchmark elevation. Batter boards and string lines preserve those corners after excavation destroys the stakes. Everything is measured from this datum." },
      { step: "Clearing and erosion control", detail: "Remove trees/stumps in the build area, protect the ones staying, install silt fence and a stabilized construction entrance so mud doesn't leave the site. Many jurisdictions inspect erosion control before digging." },
      { step: "Rough grading", detail: "Cut and fill to shape the pad and drainage pattern. Topsoil (organic, compressible) is stripped and stockpiled separately — it never goes under a foundation or slab." },
      { step: "Excavation", detail: "Dig footings/basement to the depth and width on the plans, in undisturbed or properly compacted soil, below frost depth where required. Over-digging and backfilling with loose dirt under footings causes settlement." },
      { step: "Utilities rough-in to the site", detail: "Water service, sewer/septic line, power conduit, and gas are trenched in coordination with the foundation work — sleeving through foundation walls beats core-drilling later." },
      { step: "Compaction and proof", detail: "Fill under slabs and around foundations is placed in lifts and compacted; some jobs require density testing. Soft spots found now are cheap; found after the pour they are structural." },
    ],
    lessons: [
      {
        id: "site-elevations",
        title: "Elevations: the invisible structure",
        mins: 7,
        body: [
          "A house is a stack of elevations: street, driveway, garage slab, finished floor, septic invert, sewer tap. Get the finished floor too low and drainage, septic fall, and flood risk all turn against you. Get it too high and you buy retaining walls, steps, and fill forever. Builders manage this with a benchmark, a laser level, and constant checking — 'eyeballing grade' is how slabs end up below the street crown.",
          "Gravity is the cheapest subcontractor on the job. Sewer and septic lines need continuous fall; surface water needs somewhere to go that isn't your foundation. Every site decision is really a water decision made early, while it's still just dirt.",
        ],
        takeaways: [
          "One benchmark elevation controls the whole job — protect it and check against it.",
          "Finished-floor height trades drainage safety against fill, steps, and cost.",
          "Sewer/septic fall is unforgiving; plan elevations from the tap backward.",
        ],
      },
      {
        id: "site-soil",
        title: "Soil: what you're actually building on",
        mins: 8,
        body: [
          "Foundations don't fail because concrete is weak; they fail because soil moves — settling fill, expansive clay swelling and shrinking with moisture, or organics rotting out from under a footing. That's why footings bear on undisturbed soil or engineered, compacted fill, why topsoil is stripped, and why some lots need a geotechnical report before anyone designs a foundation.",
          "Compaction is not 'driving over it a few times.' It's placing fill in thin lifts, at the right moisture, with the right equipment, sometimes verified by density tests. If you remember one site-work sentence: loose dirt under anything structural is a future crack with a date on it.",
        ],
        takeaways: [
          "Bear on undisturbed or engineered compacted soil — never on topsoil or loose fill.",
          "Expansive clay and high water tables change foundation design; test, don't guess.",
          "Compaction in lifts, verified where required, prevents settlement cracks.",
        ],
      },
      {
        id: "site-logistics",
        title: "Jobsite logistics start here",
        mins: 6,
        body: [
          "Where do trucks turn, where does the dumpster sit, where do materials land so the crane or forklift can reach them, where's temporary power and water, where do subs park without destroying the septic field? A GC thinks about the site as a factory floor. Poor logistics tax every later phase in double-handling and damage.",
          "Also protect what exists: septic areas, wells, neighbor property, and trees you're keeping (roots die from compaction and grade changes, then the tree dies a year later). Photograph conditions before work starts — documentation is a GC habit that pays for itself in disputes.",
        ],
        takeaways: [
          "Plan access, staging, dumpster, and temp utilities before the first truck arrives.",
          "Protect septic/well areas and keeper trees from compaction and traffic.",
          "Photo-document existing conditions — cheap insurance for every argument later.",
        ],
      },
    ],
    terms: [
      { term: "Batter boards", def: "Temporary boards outside the excavation holding string lines that mark building corners." },
      { term: "Benchmark", def: "A fixed reference elevation everything on site is measured from." },
      { term: "Lift", def: "One layer of fill placed and compacted before the next is added." },
      { term: "Silt fence", def: "Erosion-control fabric that keeps sediment from leaving the site." },
      { term: "Invert", def: "The inside bottom elevation of a pipe — decides gravity flow." },
      { term: "Rough grade", def: "Approximate final ground shape before topsoil and landscaping." },
    ],
    inspection: [
      "Erosion control / silt fence in many jurisdictions",
      "Footing excavation depth and bearing soil before concrete",
      "Utility trench and tap inspections as lines go in",
    ],
    diy: {
      verdict: "Sub it out",
      rationale: "Excavation is equipment, operator skill, and liability (hitting utilities, collapsing trenches). Your job is layout verification, elevations, and sequencing — hire the iron.",
      learnFirst: "Reading a site plan and checking elevations with a laser level so you can verify the operator's work.",
    },
    mistakes: [
      "Digging before utility locates (call 811) and erosion control are in place.",
      "Backfilling over-dug footings with loose soil and pouring on top.",
      "Setting finished-floor elevation without checking sewer/septic fall.",
      "Stockpiling dirt where it blocks drainage or the next trade's access.",
    ],
    fieldwork:
      "On any active build you can observe from the street, identify the silt fence, construction entrance, dumpster, material staging, and where water would flow in a storm. Sketch the site plan from memory.",
    quiz: [
      {
        q: "Why is topsoil stripped before building a pad or slab?",
        options: ["It looks messy", "It's organic and compressible — it settles and rots under structures", "Inspectors dislike grass", "It attracts termites only"],
        answer: 1,
        why: "Topsoil compresses and decomposes. Structural fill must be mineral soil, placed and compacted in lifts.",
      },
      {
        q: "A footing trench was dug 8 inches too deep. The correct fix is:",
        options: ["Shovel loose dirt back in and level it", "Pour extra concrete to fill the over-dig (or engineered compacted fill)", "Ignore it; concrete bridges anything", "Add gravel loosely"],
        answer: 1,
        why: "Footings must bear on undisturbed or properly compacted material. Loose backfill settles and cracks the foundation.",
      },
      {
        q: "What single reference controls elevations across the whole job?",
        options: ["The street curb", "The benchmark", "The excavator's bucket", "The neighbor's slab"],
        answer: 1,
        why: "All elevations — floor, grade, pipe inverts — tie back to one protected benchmark.",
      },
    ],
  },
  {
    id: "foundation",
    code: "PH-03",
    title: "Foundation & Concrete",
    tagline: "The one phase you can never redo. Square, level, and dry — or regret it forever.",
    img: foundationImg,
    alt: "Concrete pump truck pouring a house foundation slab with workers finishing the surface",
    window: "One to three weeks including cure time",
    overview:
      "The foundation carries every load in the house to the soil and sets the geometry every later trade builds on. Slab-on-grade, crawlspace, and basement systems differ by climate, soil, and budget, but the principles are constant: footings sized for the load and soil, reinforcement placed where tension occurs, concrete placed and cured correctly, and water managed away from the structure from day one.",
    sequence: [
      { step: "Footings", detail: "Widened concrete pads under walls/columns that spread loads onto soil. Width and depth come from soil bearing and frost depth; rebar runs continuously, especially around corners." },
      { step: "Foundation walls / stem walls", detail: "Poured concrete, block (CMU), or insulated concrete forms (ICF) rise from footings to floor level. Anchor bolts or straps are set to tie the wood framing down against uplift." },
      { step: "Under-slab work", detail: "Plumbing drains, water lines, electrical conduit, radon venting, vapor barrier, and insulation go in before a slab pour — after the pour, changes mean a concrete saw. Pressure-test drains before covering." },
      { step: "The pour", detail: "Concrete arrives by truck on a clock. Crew places, consolidates (vibrating out voids), screeds level, and finishes. Too much added water makes placement easy and the slab weak and crack-prone." },
      { step: "Curing", detail: "Concrete gains strength by hydration over days to weeks; it must stay moist and protected from freezing or rapid drying. Loading or framing too early, or letting it dry out, costs strength permanently." },
      { step: "Waterproofing & drainage", detail: "Below-grade walls get damp-proofing or waterproofing membrane, footing drains to daylight or sump, and backfill placed carefully so it doesn't damage walls or drains. Gutters and grade finish the system later." },
    ],
    lessons: [
      {
        id: "foundation-systems",
        title: "Slab vs. crawlspace vs. basement",
        mins: 8,
        body: [
          "Slab-on-grade is fast and economical in warm climates and where frost depth is shallow; plumbing lives under concrete, so layout decisions are permanent and repairs are invasive. Crawlspaces lift the floor for access to plumbing and ducts but must be vented or sealed/conditioned correctly or they become moisture and mold farms. Basements buy usable space where frost already forces deep footings, at the price of excavation, taller walls, waterproofing, and egress requirements.",
          "Choose by climate, soil, water table, and how the house will be serviced for 50 years — not by habit. In much of the Southeast slab and crawlspace dominate; in the North the basement is nearly free space because you're digging deep anyway. A future GC should be able to defend the choice with numbers for the specific lot.",
        ],
        takeaways: [
          "Frost depth and water table often choose the foundation for you.",
          "Slab = cheap and fast, but under-slab plumbing is forever.",
          "Crawlspaces must be deliberately vented or sealed — never accidental.",
        ],
      },
      {
        id: "foundation-concrete",
        title: "Concrete is chemistry on a deadline",
        mins: 9,
        body: [
          "Concrete doesn't 'dry' — it cures, a chemical reaction between cement and water that continues for weeks. The water-cement ratio is the master variable: extra water added for easy placement leaves pores when it evaporates, cutting strength and durability. That's why pros order the right mix and slump, use plasticizers instead of hose water, and reject loads that have sat too long.",
          "Reinforcement handles tension that concrete can't: rebar in footings and walls, mesh or fiber in slabs, placed at the correct depth (not lying on the dirt, not poking out the top). Control joints give shrinkage cracks a planned, straight place to happen. And curing — keeping it moist and above freezing early — is where a good pour becomes a good foundation or a dusty, weak one.",
        ],
        takeaways: [
          "More water = weaker concrete. Order workability, don't hose it in.",
          "Rebar only works at the designed position, fully embedded in concrete.",
          "Curing is construction, not waiting: moisture and temperature control matter.",
        ],
      },
      {
        id: "foundation-geometry",
        title: "Square, level, plumb: geometry is destiny",
        mins: 7,
        body: [
          "Framers can hide a lot, but a foundation that's out of square, out of level, or the wrong dimension taxes every phase: walls racked to fit, floors shimmed, cabinets scribed, tile lippage. The checks are ancient and non-negotiable — equal diagonals for square, string lines and levels for straight and flat, dimensions verified against plans before and during the pour, while forms can still move.",
          "Anchor bolt placement, hold-downs, and embedded straps are also decided in wet concrete. Missing or misplaced hardware means drilling and epoxy later — possible, but a sign the GC wasn't checking. Your job on pour day is not holding a shovel; it's holding the plans and the tape.",
        ],
        takeaways: [
          "Equal diagonals = square. Check before, during, and after the pour.",
          "Foundation errors compound into every trade that follows.",
          "Embedded hardware is placed once, in wet concrete — verify against plans.",
        ],
      },
    ],
    terms: [
      { term: "Footing", def: "Widened base that spreads wall loads onto the soil." },
      { term: "Rebar", def: "Steel reinforcing bar that carries tension concrete cannot." },
      { term: "Slump", def: "A measure of fresh concrete's consistency/workability." },
      { term: "Curing", def: "Keeping concrete moist and temperate while it gains strength by hydration." },
      { term: "Control joint", def: "A planned groove that directs shrinkage cracking into a straight line." },
      { term: "ICF", def: "Insulated concrete forms — foam blocks stacked and filled with concrete." },
    ],
    inspection: [
      "Footing excavation, rebar, and forms before pouring",
      "Under-slab plumbing pressure test and vapor barrier before slab pour",
      "Foundation wall / anchor bolt verification; waterproofing and footing drain before backfill",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Sub the pour to a concrete crew — it's a timed, crew-sized operation. Own the layout checks, rebar inspection, under-slab coordination, and curing discipline yourself.",
      learnFirst: "Layout math (diagonals, batter boards) and how to read a foundation plan, including anchor/hold-down locations.",
    },
    mistakes: [
      "Pouring over untested under-slab plumbing or a punctured vapor barrier.",
      "Adding water to the truck to make finishing easier.",
      "Backfilling against fresh walls before they've gained strength or been braced.",
      "Skipping footing drains and waterproofing because 'the lot seems dry.'",
    ],
    fieldwork:
      "Find a foundation pour to watch (from public ground) or study one on video end-to-end. List every check you'd make in the hour before the first truck arrives — forms, rebar, embeds, plumbing, weather, crew, pump vs. chute access.",
    quiz: [
      {
        q: "The finishing crew asks to add water to the truck to make the slab easier to work. The trade-off is:",
        options: ["None — water evaporates harmlessly", "Easier placement now, weaker and more crack-prone concrete later", "Faster curing", "Better color only"],
        answer: 1,
        why: "Higher water-cement ratio leaves pores as water evaporates, cutting strength and durability permanently.",
      },
      {
        q: "How do you verify a rectangular foundation layout is square?",
        options: ["Measure one side twice", "Check that both diagonals are equal", "Ask the excavator", "Compare to the neighbor's house"],
        answer: 1,
        why: "Equal diagonals prove square corners — the oldest layout check in building.",
      },
      {
        q: "Why must under-slab plumbing be pressure-tested before the pour?",
        options: ["To clean the pipes", "After the pour, fixing a leak means cutting concrete", "Inspectors enjoy gauges", "It speeds curing"],
        answer: 1,
        why: "Anything under a slab is effectively permanent. Test before it's buried in concrete.",
      },
    ],
  },
  {
    id: "framing",
    code: "PH-04",
    title: "Framing",
    tagline: "The skeleton: floors, walls, and roof that carry every load to the foundation.",
    img: framingImg,
    alt: "Two-story wood-framed house under construction with exposed studs and roof trusses",
    window: "Two to six weeks for a typical single-family frame",
    overview:
      "Framing is where the house becomes visible — and where structural logic becomes physical. Loads travel a continuous path: roof to walls to floors to foundation to soil. Every stud, joist, header, and connector either maintains that path or interrupts it. A good frame is also straight, plumb, and true, because drywall, cabinets, and tile all assume it is.",
    sequence: [
      { step: "Floor system", detail: "Sill plates anchor to the foundation over a seal; joists or trusses span bearing to bearing with rim boards, blocking, and subfloor glued and nailed/screwed into a stiff diaphragm." },
      { step: "Wall framing", detail: "Walls are laid out, built flat, and raised: bottom/top plates, studs, headers over openings sized for span and load, king/jack studs carrying header loads down." },
      { step: "Sheathing and bracing", detail: "Structural sheathing (OSB/plywood) nailed to a schedule turns walls into shear panels that resist racking from wind and seismic forces. Temporary bracing keeps walls plumb until the box is complete." },
      { step: "Second floor / ceiling", detail: "Repeat the floor system, or ceiling joists that also tie walls against roof thrust. Stair openings are framed with headers and trimmers — stairs are geometry puzzles solved now, not later." },
      { step: "Roof framing", detail: "Engineered trusses (fast, precise, long spans) or stick-framed rafters with ridge, hips, and valleys. Truss bracing and uplift connectors are part of the structure, not accessories." },
      { step: "Straighten and punch the frame", detail: "Walls plumbed and lined, studs crowned consistently, floors checked for squeaks and humps, blocking added for cabinets, grab bars, and fixtures. The GC walks the frame with plans before MEP rough-in." },
    ],
    lessons: [
      {
        id: "framing-loadpath",
        title: "Load paths: gravity never takes a day off",
        mins: 9,
        body: [
          "Every pound in a house — roof, snow, floors, people, bathtub full of water — travels down a load path to the soil. Headers exist because an opening interrupts that path and the load must be carried around it. Jack studs exist because header ends need somewhere to land. Point loads (a post, a truss bearing) need support all the way down, ideally stacked over foundation bearing.",
          "Wind reverses the problem: uplift tries to peel the roof off and rack walls sideways. That's why hurricane ties, anchor bolts, shear sheathing nailing schedules, and continuous connections from rafter to foundation matter — the house must be tied together as one structure, not stacked like blocks. When you look at framing, train your eye to trace loads down and tie-downs up.",
        ],
        takeaways: [
          "Trace every load to the soil; interruptions need headers and bearing.",
          "Uplift and racking are structural loads too — connections complete the path.",
          "Point loads must stack over support, not land mid-span on hope.",
        ],
      },
      {
        id: "framing-lumber",
        title: "Lumber, spans & engineered wood",
        mins: 8,
        body: [
          "Dimension lumber (2x4, 2x6, 2x10) is graded for strength, and span tables in the code match joist/rafter size, spacing, species, and load. Engineered products — I-joists, LVL beams, floor and roof trusses — span farther, stay straighter, and use material efficiently, but they have strict rules: never cut or notch a truss chord, never drill an LVL flange, and install bracing exactly as the truss drawings show.",
          "Moisture is framing's quiet variable. Lumber arrives at a moisture content and dries in place, shrinking mostly across its width — the source of nail pops and drywall cracks months later. Keeping the frame dry (dry-in fast), using dry material, and detailing for shrinkage are quality decisions a GC makes before finishes ever start.",
        ],
        takeaways: [
          "Span tables, not habit, size joists and rafters.",
          "Trusses and I-joists are engineered systems — no field modifications without engineering.",
          "Lumber shrinks as it dries; plan details and dry-in speed around it.",
        ],
      },
      {
        id: "framing-accuracy",
        title: "Straight, plumb, true: framing for finishes",
        mins: 7,
        body: [
          "Finish trades inherit framing accuracy. A bowed stud telegraphs through drywall; an out-of-plumb wall fights cabinets and tile; a humped floor rocks flooring. Pros crown studs the same direction, plane or shim before drywall, check wall lines with string, and add blocking everywhere something heavy will hang — cabinets, TVs, grab bars, towel bars, handrails.",
          "This is also where the plan meets reality: window and door rough openings sized for the actual units ordered, plumbing walls thick enough for drains, chase space for ducts. A GC walks the frame with the MEP subs before they drill — a hole in the wrong joist is structural damage, not a shortcut.",
        ],
        takeaways: [
          "Finishes can't fix crooked framing; they advertise it.",
          "Blocking is cheap now, impossible later — map it before drywall.",
          "Rough openings must match the actual windows/doors on order.",
        ],
      },
    ],
    terms: [
      { term: "Header", def: "Beam over an opening that carries load around it to jack studs." },
      { term: "Jack stud", def: "Short stud under a header end that carries its load down." },
      { term: "Shear wall", def: "Sheathed wall panel that resists sideways racking forces." },
      { term: "Truss", def: "Engineered triangulated frame spanning roof or floor without intermediate support." },
      { term: "Crown", def: "The slight natural bow in a board; oriented consistently so surfaces stay flat." },
      { term: "Diaphragm", def: "A stiff horizontal plane (floor/roof sheathing) that transfers lateral loads to shear walls." },
    ],
    inspection: [
      "Framing inspection after rough MEP (or combined, by jurisdiction)",
      "Truss drawings and bracing on site for the inspector",
      "Shear-wall nailing and hold-down/connector verification",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Framing is the most learnable structural trade and deeply satisfying — but speed, safety at height, and crew coordination favor a framing sub on a first whole house. Frame a garage, shed, or addition yourself first to earn the skill.",
      learnFirst: "Wall layout, header sizing from span tables, and raising/plumbing walls safely with a small crew.",
    },
    mistakes: [
      "Cutting or notching trusses/I-joists to make ducts or pipes fit.",
      "Missing uplift connectors and shear nailing — invisible until a storm.",
      "Forgetting blocking for cabinets, rails, and fixtures.",
      "Letting the frame sit wet for weeks before dry-in.",
    ],
    fieldwork:
      "Sketch the load path of a house you know: roof → walls → floors → foundation. Mark every header and point load, then check whether each lands on support below. Where would wind uplift try to separate the structure?",
    quiz: [
      {
        q: "A duct doesn't fit past a roof truss chord. The correct move is:",
        options: ["Cut the chord and sister it later", "Reroute the duct or get an engineered truss modification", "Notch it halfway", "Remove one truss; spacing is approximate"],
        answer: 1,
        why: "Trusses are engineered as a system. Field-cutting chords voids the engineering and can collapse the roof.",
      },
      {
        q: "What carries the load over a window opening to the foundation?",
        options: ["The window frame", "Header → jack studs → plates/floor → foundation", "The sheathing alone", "Drywall"],
        answer: 1,
        why: "The header spans the opening and lands on jack studs, continuing the load path down.",
      },
      {
        q: "Why do framers crown studs in the same direction?",
        options: ["Tradition", "So wall surfaces stay flat instead of wavy under drywall", "To save lumber", "For insulation fit only"],
        answer: 1,
        why: "Consistent crown keeps the wall plane even; random crowns telegraph through finishes.",
      },
    ],
  },
  {
    id: "roof",
    code: "PH-05",
    title: "Roof & Dry-In",
    tagline: "Get a hat on the house. Everything after this phase assumes the rain stays out.",
    img: roofImg,
    alt: "Roofing crew installing shingles on a steep new house roof",
    window: "Days to two weeks — speed matters once framing is up",
    overview:
      "Dry-in is the milestone where the structure sheds water: roof deck, underlayment, flashing, and roofing installed, openings covered. From here, interior work can proceed without weather destroying it. The roof is also a system — deck, underlayment, flashing at every penetration and valley, ventilation, and the visible covering — and leaks almost always start at details, not in the field of shingles.",
    sequence: [
      { step: "Roof deck", detail: "Sheathing nailed to schedule over trusses/rafters, with H-clips or spacing for expansion. Deck quality decides how flat and durable the roof above it will be." },
      { step: "Underlayment", detail: "Felt or synthetic underlayment, plus ice-and-water shield at eaves, valleys, and penetrations where code/climate require. This is the real waterproofing; shingles shed, underlayment seals." },
      { step: "Flashing", detail: "Drip edge, valley metal, step flashing at walls, chimney and vent flashings — metal details that direct water out of every joint. Flashing is integrated shingle-by-shingle, never surface-caulked as an afterthought." },
      { step: "Roof covering", detail: "Asphalt shingles (most common), metal, tile, or other systems installed to manufacturer specs — fastener placement, exposure, and starter/ridge details decide wind resistance and warranty." },
      { step: "Ventilation", detail: "Intake at soffits, exhaust at ridge, balanced to move air through the attic — controlling moisture and heat that otherwise cook shingles and condense on the deck." },
      { step: "Dry-in the openings", detail: "Windows/doors set or openings temporarily covered, housewrap on walls. The interior is now a workspace, not a weather experiment." },
    ],
    lessons: [
      {
        id: "roof-system",
        title: "A roof is a system, not a surface",
        mins: 8,
        body: [
          "Shingles are the visible armor, but water management is layered: deck, underlayment, flashing, then covering — each layer assumes the one above it will someday let a little water through and gives it a path out. Valleys concentrate a roof's worth of water into one channel; penetrations (vents, chimneys, skylights) interrupt the field and must be flashed into the layering, step by step.",
          "Most leaks trace to flashing done wrong or sealant asked to do a metal detail's job. Caulk is a maintenance item with a short life; properly lapped metal and membrane are a system with a long one. When you evaluate any roof — yours or a flip's — inspect the details first and the shingles second.",
        ],
        takeaways: [
          "Underlayment and flashing are the waterproofing; covering is armor.",
          "Valleys and penetrations are where roofs leak — detail them in metal and membrane.",
          "Sealant is not flashing.",
        ],
      },
      {
        id: "roof-ventilation",
        title: "Attic ventilation & the hot-roof problem",
        mins: 7,
        body: [
          "A vented attic moves outside air from soffit intake to ridge exhaust, flushing moisture that escapes from the house and heat that bakes shingles from below. Blocked soffits (insulation stuffed into eaves) or exhaust without intake short-circuit the system. The alternative — an unvented, conditioned attic with insulation at the roof deck — is legitimate building science when designed as a complete assembly, not improvised.",
          "Bath fans and dryer vents must exhaust outside, never into the attic; that warm moist air condensing on a cold deck is a classic hidden rot and mold source. Ventilation decisions here connect directly to the insulation phase: pick one coherent strategy for the roof/attic assembly.",
        ],
        takeaways: [
          "Intake and exhaust must balance; one without the other barely works.",
          "Never vent baths/dryers into the attic.",
          "Vented vs. unvented attic is a designed assembly choice — commit to one.",
        ],
      },
      {
        id: "roof-safety",
        title: "Working at height: the GC's safety duty",
        mins: 6,
        body: [
          "Roofing and framing at height are among the most dangerous work on a residential site. Fall protection, ladder discipline, weather judgment, and housekeeping (no loose material underfoot) are not paperwork — as the GC, even an owner-builder coordinating subs, you set the safety culture and carry real liability for the site you control.",
          "This is also a scheduling lesson: dry-in speed protects everything you've built. Materials staged, crew ready, and a weather window chosen deliberately beat starting the roof the day before a storm because the calendar said so.",
        ],
        takeaways: [
          "Fall protection and weather calls are GC responsibilities, not crew preferences.",
          "Dry-in quickly to protect the frame and everything after it.",
          "Your site, your safety culture — and potentially your liability.",
        ],
      },
    ],
    terms: [
      { term: "Dry-in", def: "The point where roof and openings shed water and interior work is protected." },
      { term: "Underlayment", def: "Water-resistant layer under roofing; the secondary waterproofing." },
      { term: "Step flashing", def: "Individual metal pieces woven with shingles where a roof meets a wall." },
      { term: "Ice-and-water shield", def: "Self-adhering membrane at eaves/valleys that seals around fasteners." },
      { term: "Soffit", def: "Underside of the roof overhang; common attic intake location." },
      { term: "Exposure", def: "The visible portion of each shingle course; set by manufacturer spec." },
    ],
    inspection: [
      "Roof deck nailing in some jurisdictions before covering",
      "Underlayment/flashing checks where required",
      "Final roof inspection with the building final",
    ],
    diy: {
      verdict: "Sub it out",
      rationale: "Steep, high, fast, and unforgiving of detail errors — roofing is a specialist crew's game on a whole house. Learn the system so you can spec and inspect it; keep your feet off a steep roof until trained and equipped.",
      learnFirst: "Flashing details and manufacturer installation specs, so you can tell a good roof from a fast one.",
    },
    mistakes: [
      "Surface-caulking flashing instead of integrating metal into the shingle courses.",
      "Skipping ice-and-water shield at valleys/eaves where climate demands it.",
      "Blocking soffit intake with insulation later (coordinate with insulation phase).",
      "Venting bath fans into the attic.",
    ],
    fieldwork:
      "From the ground, audit three roofs: covering type, valley treatment, vent locations, flashing at chimneys/walls, and signs of age. Predict where each roof will leak first and why.",
    quiz: [
      {
        q: "Where do most roof leaks actually start?",
        options: ["Middle of shingle fields", "Flashing details at valleys, walls, and penetrations", "The ridge cap only", "Gutters"],
        answer: 1,
        why: "Interruptions in the roof plane concentrate water and depend on flashing integration — the classic failure point.",
      },
      {
        q: "Attic ventilation works when:",
        options: ["There's a big ridge vent only", "Soffit intake and ridge exhaust are balanced and unblocked", "The attic is sealed and uninsulated", "Bath fans exhaust into it"],
        answer: 1,
        why: "Air needs a path in and out. Exhaust without intake (or blocked soffits) stalls the system.",
      },
      {
        q: "Why is dry-in a schedule milestone, not just a task?",
        options: ["It looks finished from the street", "Interior phases and materials are unprotected until the house sheds water", "Inspectors require a party", "Shingles need sun"],
        answer: 1,
        why: "Rain on an open frame damages lumber, subfloor, and everything staged inside; dry-in unlocks interior work.",
      },
    ],
  },
  {
    id: "envelope",
    code: "PH-06",
    title: "Envelope: Windows, Doors & Siding",
    tagline: "The wall is a water-management system wearing a pretty face.",
    img: envelopeImg,
    alt: "Worker on a ladder finishing siding on the exterior wall of a house with new windows",
    window: "Two to five weeks, overlapping roof and rough-in",
    overview:
      "The building envelope — housewrap/weather barrier, windows, doors, flashing, and siding — decides whether the house stays dry and durable for decades. Building science's core insight lives here: walls will get wet, so design them to drain and dry. The four control layers (water, air, vapor, thermal) must each be continuous, and every hole punched in them must be flashed back into the system.",
    sequence: [
      { step: "Weather-resistive barrier", detail: "Housewrap or fluid-applied membrane over sheathing, lapped shingle-style so water running down is directed out, taped/sealed at seams and penetrations." },
      { step: "Window and door installation", detail: "Sill pans/flashing first, units set level/plumb/square, shimmed, fastened, then head and side flashing integrated with the barrier so water is directed out, never behind." },
      { step: "Flashing the details", detail: "Kickout flashing at roof-wall junctions, head flashing over openings and trim, sealed penetrations for vents, lights, hose bibs, and linesets." },
      { step: "Siding and trim", detail: "Fiber cement, vinyl, wood, masonry veneer, or stucco over the drainage plane, with clearances from grade and roofing, and joints detailed to shed — not trap — water." },
      { step: "Exterior doors and hardware", detail: "Thresholds flashed and sealed, weatherstripping continuous; the front door is a hole in your envelope that must perform like a wall." },
      { step: "Gutters and downspouts", detail: "Collect roof water and discharge it away from the foundation — the envelope's final water handoff to site drainage." },
    ],
    lessons: [
      {
        id: "envelope-water",
        title: "Walls get wet. Design them to drain.",
        mins: 9,
        body: [
          "No siding is waterproof. Wind-driven rain gets behind vinyl, fiber cement, brick, and stucco — that's expected. Durable walls accept it and provide a drainage plane (the weather barrier over sheathing) plus a gap or drainage path so water runs down and out at flashings and the base of the wall. Walls fail when water gets in and can't get out: reversed laps, missing kickout flashing, siding buried into grade or roofing.",
          "This is the single most valuable building-science idea for a future GC: manage water by gravity and lapping, not by caulk and hope. Every layer laps over the one below like shingles, every horizontal surface gets flashing, and every penetration is sealed to the drainage plane.",
        ],
        takeaways: [
          "Siding sheds most water; the drainage plane handles the rest.",
          "Lap everything shingle-style so gravity works for you.",
          "Trapped water rots walls; drained water is harmless.",
        ],
      },
      {
        id: "envelope-windows",
        title: "Windows: holes you have to waterproof",
        mins: 8,
        body: [
          "A window is a manufactured hole in the envelope. Installation is a sequence, not an event: sill flashing/pan to catch and drain leaks, unit set and shimmed so it operates, fasteners per manufacturer, side and head flashing tape integrated with the weather barrier in the right lap order, interior air sealing around the frame. Skip the sill pan and the first leak rots the wall below the window invisibly.",
          "Window choice is also energy and comfort: U-factor (insulation), solar heat gain coefficient (SHGC) tuned to climate and orientation, and installation quality matter as much as the glass. Big west glass in a hot climate is a cooling-load decision disguised as a view.",
        ],
        takeaways: [
          "Sill pan + integrated flashing tape, in lap order, every window.",
          "Air-seal the frame perimeter from inside; flashing handles water outside.",
          "U-factor and SHGC are climate/orientation decisions, not just price tags.",
        ],
      },
      {
        id: "envelope-layers",
        title: "The four control layers",
        mins: 8,
        body: [
          "Building science (the Lstiburek/Building Science Corporation school) organizes the envelope into four control layers, in priority order: water (bulk rain), air, vapor, and thermal. Each must be continuous around the whole house — a perfect air barrier with a gap at the rim joist is a leak with extra steps. Continuity is a GC coordination problem: framers, window installers, electricians, and plumbers all punch holes in layers someone else must restore.",
          "Air leakage deserves special respect: moving air carries far more moisture into assemblies than vapor diffusion does, and it's the main driver of comfort complaints and energy loss. Sealing the envelope deliberately — plates, penetrations, chases, attic hatches — is cheap during construction and miserable to retrofit.",
        ],
        takeaways: [
          "Water, air, vapor, thermal — continuous, in that priority order.",
          "Air leaks move moisture and energy; seal penetrations as you go.",
          "Every trade punches holes; the GC owns restoring the layers.",
        ],
      },
    ],
    terms: [
      { term: "Drainage plane", def: "The water-shedding layer behind siding that directs leaked water down and out." },
      { term: "Housewrap / WRB", def: "Weather-resistive barrier over sheathing; part of the drainage plane." },
      { term: "Kickout flashing", def: "Metal diverter where a roof edge meets a wall, kicking water into the gutter." },
      { term: "Sill pan", def: "Flashing tray under a window/door that drains leaks to the exterior." },
      { term: "U-factor", def: "Rate of heat loss through a window assembly; lower is better." },
      { term: "SHGC", def: "Solar heat gain coefficient — fraction of solar heat admitted through glass." },
    ],
    inspection: [
      "Weather barrier and flashing checks in some jurisdictions",
      "Window/door installation per manufacturer instructions (warranty depends on it)",
      "Final exterior inspection: clearances, gutters, grading away from foundation",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Windows and siding are learnable and satisfying, with flashing discipline as the real skill. Many owner-builders sub siding for speed and self-perform window flashing oversight. Masonry/stucco: sub it.",
      learnFirst: "Flashing sequences and WRB lapping — practice on a mock wall or outbuilding first.",
    },
    mistakes: [
      "Reverse-lapping housewrap or flashing so water is directed into the wall.",
      "No sill pan under windows; relying on caulk at the sill.",
      "Missing kickout flashing where roofs meet walls — a classic rot starter.",
      "Siding tight to grade, roofing, or concrete with no clearance.",
    ],
    fieldwork:
      "Walk a neighborhood and find: one kickout flashing, one window with proper head flashing, one wall where siding meets grade badly, and where each house's downspouts discharge. Photograph and annotate.",
    quiz: [
      {
        q: "Rain gets behind siding on a well-built wall. What happens next?",
        options: ["It rots the sheathing", "It drains down the weather barrier and exits at flashings/base", "It evaporates instantly", "It enters the insulation"],
        answer: 1,
        why: "Durable walls assume some water gets behind cladding and give it a drainage plane and exit path.",
      },
      {
        q: "What is the correct priority order of envelope control layers?",
        options: ["Thermal, vapor, air, water", "Water, air, vapor, thermal", "Air, thermal, water, vapor", "Vapor, water, thermal, air"],
        answer: 1,
        why: "Bulk water first, then air, vapor, and thermal — the building-science hierarchy.",
      },
      {
        q: "A roof edge ends against a side wall with no kickout flashing. The likely result:",
        options: ["Nothing; gutters catch it all", "Water runs behind siding at that corner and rots the wall", "Better ventilation", "Ice dams only"],
        answer: 1,
        why: "Kickout flashing diverts roof runoff into the gutter instead of behind the cladding — a small metal piece preventing major rot.",
      },
    ],
  },
  {
    id: "mep",
    code: "PH-07",
    title: "Rough MEP: Plumbing, Electrical & HVAC",
    tagline: "The house's nervous, circulatory, and respiratory systems — installed before walls close.",
    img: mepImg,
    alt: "Electrician wiring outlets and switches in exposed wood wall framing",
    window: "Two to four weeks, trades sequenced inside the frame",
    overview:
      "Rough-in is when plumbing drains and water lines, electrical wiring and boxes, and HVAC ducts/equipment are installed inside the open frame — then inspected before insulation and drywall bury them. Sequencing matters: big, inflexible systems (ducts, drain stacks) claim space first; flexible ones (wiring) weave around. This is also where code, licensing, and life safety are densest.",
    sequence: [
      { step: "HVAC rough-in", detail: "Equipment set, ductwork run with sealed joints, returns sized generously, refrigerant lines, gas piping, condensate drainage, and ventilation (bath fans, range hood, fresh-air strategy)." },
      { step: "Plumbing rough-in", detail: "Drain-waste-vent (DWV) system with correct slope and venting, water supply lines, tub/shower valves, hose bibs, water heater location and pan/drain. Pressure-test supply, test DWV." },
      { step: "Electrical rough-in", detail: "Panel, circuits, boxes at planned locations, wiring with protection where it passes framing, GFCI/AFCI requirements by location, smoke/CO alarm wiring, low-voltage (data, doorbell, cameras) while walls are open." },
      { step: "Fire and draft protection", detail: "Fire-blocking in concealed cavities, draft-stopping, and sealing penetrations through plates and floors — slowing fire and air movement inside walls." },
      { step: "Rough inspections", detail: "Each trade inspected (often together as 'roughs') before anything is covered. Corrections now cost minutes; after drywall they cost demolition." },
      { step: "Pre-close walk", detail: "GC walks every room with plans: outlet/switch locations, blocking, fixture rough dimensions, future-proofing (conduit, extra circuits, backing). Photograph every wall before it's closed — future you will thank present you." },
    ],
    lessons: [
      {
        id: "mep-plumbing",
        title: "Plumbing: slope, venting & pressure",
        mins: 9,
        body: [
          "Drains work by gravity: too flat and solids strand; too steep and water outruns solids. Vents protect trap seals from siphoning and let drains flow — a gurgling, sewer-smelling house is usually a venting story. Supply plumbing is pressure: sizing for simultaneous demand, protecting pipes from freezing and nails (nail plates where pipes pass near framing faces), and pressure-testing before close-up.",
          "Fixture rough-in dimensions are unforgiving: toilet flange distance from the wall, shower valve depth, tub drain location. A GC verifies these against the actual fixtures selected, not generic numbers — especially the statement tub or wall-hung toilet someone fell in love with after rough-in.",
        ],
        takeaways: [
          "Drain slope and venting are physics, not preferences.",
          "Nail plates and freeze protection prevent the classic hidden leaks.",
          "Rough dimensions must match selected fixtures exactly.",
        ],
      },
      {
        id: "mep-electrical",
        title: "Electrical: safety systems in the walls",
        mins: 9,
        body: [
          "Residential electrical is a safety system first: grounding and bonding to clear faults, breakers sized to wire, GFCI protection where water and electricity meet, AFCI protection against arc faults in living areas, tamper-resistant receptacles, and smoke/CO alarms interconnected so one alarm wakes the house. Box fill, wire protection from nails, and proper splices inside boxes (never buried) are where quality hides.",
          "Design decisions made at rough-in are nearly permanent: panel size and spare capacity (EV charger, shop, future addition), switch locations and three-way logic, lighting layout, outlet placement beyond code minimums. Walk rooms imagining furniture and daily paths — code minimum outlets are a floor, not a design.",
        ],
        takeaways: [
          "Grounding, GFCI/AFCI, and alarms are life-safety, not upsells.",
          "Panel capacity is future-proofing; spare spaces are cheap now.",
          "Design switch/outlet layout around furniture and paths, not just code minimums.",
        ],
      },
      {
        id: "mep-hvac",
        title: "HVAC: sized by math, not by tonnage folklore",
        mins: 8,
        body: [
          "Correct HVAC starts with a load calculation (Manual J): house size, insulation, windows, orientation, climate. Oversized equipment short-cycles — noisy, humid, inefficient, short-lived. Duct design (Manual D) matters as much as the box: sealed joints, adequate returns, and ducts inside conditioned space where possible, because ducts in a hot attic leak energy you paid to condition.",
          "Ventilation is part of the system now that envelopes are tight: bath exhaust, range hood vented outside, and a deliberate fresh-air strategy. A house that can't breathe on purpose will breathe through random leaks, bringing moisture and pollutants with it.",
        ],
        takeaways: [
          "Manual J load calc first; oversizing is a defect, not a safety margin.",
          "Duct sealing, returns, and location decide delivered comfort.",
          "Tight houses need deliberate ventilation.",
        ],
      },
    ],
    terms: [
      { term: "DWV", def: "Drain-waste-vent plumbing system; gravity drains plus vent piping." },
      { term: "Trap", def: "Water-filled bend that blocks sewer gas from entering the house." },
      { term: "GFCI", def: "Ground-fault circuit interrupter; cuts power when current leaks to ground (shock protection)." },
      { term: "AFCI", def: "Arc-fault circuit interrupter; detects dangerous arcing in wiring." },
      { term: "Manual J", def: "Industry method for calculating heating/cooling loads to size equipment." },
      { term: "Fire-blocking", def: "Material sealing concealed cavities to slow fire spread inside framing." },
    ],
    inspection: [
      "Plumbing rough: DWV test, supply pressure test",
      "Electrical rough: boxes, wiring protection, grounding, panel",
      "Mechanical rough: ducts, gas piping pressure test, venting",
      "Framing + fire-blocking verified before cover",
    ],
    diy: {
      verdict: "Sub it out",
      rationale: "Licensing often requires it, and life-safety systems punish amateur errors invisibly. Your leverage is design decisions, layout walks, and verifying tests — plus low-voltage/data runs, which are DIY-friendly while walls are open.",
      learnFirst: "How to read MEP plans, verify rough dimensions, and witness pressure tests so you can sign off with understanding.",
    },
    mistakes: [
      "Covering roughs before inspection, or 'fixing' failed items without re-inspection.",
      "Oversizing HVAC by rule of thumb instead of load calculation.",
      "Drilling/notching joists and studs beyond allowed limits for pipes and ducts.",
      "Forgetting low-voltage, blocking, and future circuits until after drywall.",
    ],
    fieldwork:
      "In your current home, map one bathroom's plumbing logic (supply, drain, vent path guess), test every GFCI, and find the panel schedule. Note three rough-in decisions you'd make differently in a house you build.",
    quiz: [
      {
        q: "Why do drains need vents?",
        options: ["To let smells out the roof only", "To protect trap seals and let drains flow without siphoning", "To dry the pipes", "Code decoration"],
        answer: 1,
        why: "Vents equalize pressure so flowing water doesn't siphon trap seals and admit sewer gas.",
      },
      {
        q: "An oversized air conditioner typically causes:",
        options: ["Better dehumidification", "Short-cycling, poor humidity control, and wear", "Lower bills", "Quieter operation"],
        answer: 1,
        why: "Oversized equipment satisfies the thermostat fast and shuts off before removing humidity — clammy and inefficient.",
      },
      {
        q: "The cheapest moment to add data cable, blocking, and spare circuits is:",
        options: ["After drywall, with a fish tape", "During rough-in, before walls close", "At final walkthrough", "Never — wireless solves everything"],
        answer: 1,
        why: "Open walls make additions trivial; closed walls make them demolition projects.",
      },
    ],
  },
  {
    id: "insulation",
    code: "PH-08",
    title: "Insulation & Air Sealing",
    tagline: "Comfort and energy bills are decided in the one phase nobody sees again.",
    img: insulationImg,
    alt: "Worker installing insulation batts between wood wall studs",
    window: "About a week — small phase, lifetime consequences",
    overview:
      "Insulation slows heat flow; air sealing stops air (and its moisture) from bypassing insulation entirely. Together they decide comfort, energy cost, condensation risk, and how hard the HVAC works. The best assemblies are designed for the climate — vapor control that helps in Minnesota can trap moisture in Florida — which is why climate-specific building science matters more than any single product.",
    sequence: [
      { step: "Air sealing first", detail: "Seal top/bottom plates, penetrations, chases, rim joists, and attic bypasses with foam/caulk/gaskets before insulation hides them. This is the highest-value hour in the whole build." },
      { step: "Wall insulation", detail: "Fiberglass/rockwool batts fitted without compression or gaps, blown-in, spray foam, or exterior continuous insulation over sheathing to cut thermal bridging through studs." },
      { step: "Attic / roof insulation", detail: "Blown insulation to target R-value with baffles keeping soffit intake open, attic hatch insulated and gasketed, or foam at the roof deck for an unvented assembly." },
      { step: "Floor / foundation insulation", detail: "Crawlspace or basement wall insulation, slab edge insulation where climate requires — foundations are heat leaks too." },
      { step: "Vapor control", detail: "Vapor retarder class and placement chosen for climate zone and assembly so walls can dry to at least one side. Interior plastic in a hot-humid climate is a moisture trap." },
      { step: "Verify", detail: "Insulation inspection, and ideally a blower-door test measuring air leakage while fixes are still possible. Numbers beat opinions." },
    ],
    lessons: [
      {
        id: "insulation-rvalue",
        title: "R-value, thermal bridging & installation quality",
        mins: 8,
        body: [
          "R-value measures resistance to heat flow, but the label assumes perfect installation. A batt compressed around wires, split around pipes, or leaving voids at the top of a cavity performs far below its rating — insulation works by trapping still air, and gaps let air loop around it. Rockwool and blown products forgive irregular cavities better; spray foam seals and insulates in one step at higher cost.",
          "Studs themselves are thermal bridges — wood conducts heat far better than insulation, so a wall's real performance is the area-weighted average of cavity and framing. Continuous exterior insulation (foam or rockwool boards over sheathing) breaks that bridge and keeps sheathing warmer, reducing condensation risk. Advanced framing (24-inch spacing, aligned studs, minimal headers) reduces bridging from the start.",
        ],
        takeaways: [
          "Installation quality decides real R-value; voids and compression kill it.",
          "Framing is a thermal bridge; continuous exterior insulation breaks it.",
          "Match product to cavity: batts, blown, foam each have a best use.",
        ],
      },
      {
        id: "insulation-air",
        title: "Air sealing: the invisible half",
        mins: 8,
        body: [
          "A wall with great insulation and leaky plates is a sweater in the wind. Air leakage drives energy loss, drafts, and — critically — moisture transport into cold assemblies where it condenses. The big leaks are rarely at windows; they're at attic bypasses: plumbing and wiring penetrations, chases, dropped soffits, recessed lights, and the attic hatch.",
          "A blower-door test quantifies leakage (air changes per hour) and, with a smoke pencil or thermal camera, finds the holes while drywall is still off. Many energy codes now require testing. As GC, schedule it before close-up and treat the number as a quality gate, like a pressure test for plumbing.",
        ],
        takeaways: [
          "Seal plates, penetrations, and attic bypasses before insulating.",
          "Air leaks carry moisture into assemblies — a durability issue, not just energy.",
          "Blower-door test before drywall; fix while it's cheap.",
        ],
      },
      {
        id: "insulation-climate",
        title: "Climate decides the assembly",
        mins: 8,
        body: [
          "Cold climates drive vapor outward in winter; hot-humid climates drive it inward in summer. Vapor retarders, insulation placement, and drying direction must match that reality. This is exactly what the DOE/EEBA Builder's Guides (Lstiburek, Building Science Corporation) detail by climate — cold, mixed-humid, hot-humid, hot-dry — with drawings for every assembly.",
          "The durable principle: every assembly should be able to dry to at least one side, and moisture-sensitive layers shouldn't be sandwiched between two vapor barriers. When in doubt, choose assemblies with a track record in your climate over novel stacks from the internet.",
        ],
        takeaways: [
          "Vapor drive direction flips by climate; assemblies must match.",
          "Walls need a drying path — never sandwich moisture between two barriers.",
          "Use climate-specific guides, not generic internet assemblies.",
        ],
      },
    ],
    terms: [
      { term: "R-value", def: "Resistance to heat flow; higher is better. Whole-wall R includes framing bridges." },
      { term: "Thermal bridging", def: "Heat bypassing insulation through conductive framing or fasteners." },
      { term: "Continuous insulation", def: "Insulation layer uninterrupted by framing, usually outside the sheathing." },
      { term: "Blower door", def: "Fan test measuring house air leakage in air changes per hour." },
      { term: "Vapor retarder", def: "Layer slowing vapor diffusion; class and placement are climate-specific." },
      { term: "Rim joist", def: "Perimeter floor framing — a classic air-leak and insulation miss." },
    ],
    inspection: [
      "Insulation inspection before drywall (R-values, baffles, vapor retarder)",
      "Blower-door / duct-leakage testing where energy code requires",
      "Air-sealing verification at plates, chases, and penetrations",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "Air sealing and batt/blown insulation are high-value, low-license-barrier work an owner-builder can do well with patience. Spray foam is a pro job (equipment, chemistry, safety).",
      learnFirst: "Air-sealing details and batt fitting technique — quality here is care, not strength.",
    },
    mistakes: [
      "Insulating over unsealed penetrations and attic bypasses.",
      "Compressing batts around wiring and pipes instead of splitting/fitting them.",
      "Blocking soffit intake with attic insulation (no baffles).",
      "Copying a cold-climate vapor strategy into a hot-humid build.",
    ],
    fieldwork:
      "Feel for drafts around outlets, attic hatches, and plumbing penetrations in your current home on a windy day. List the top five air leaks you'd seal during construction, and where in the sequence each seal happens.",
    quiz: [
      {
        q: "A batt is stuffed and compressed around pipes in a wall cavity. Its performance:",
        options: ["Improves — denser is better", "Drops — voids and compression let air bypass it", "Unchanged", "Doubles"],
        answer: 1,
        why: "Insulation traps still air. Compression and gaps create convective loops that slash effective R-value.",
      },
      {
        q: "The biggest air leaks in most houses are typically:",
        options: ["Window glass", "Attic bypasses — penetrations, chases, hatches", "Door knobs", "Brick mortar"],
        answer: 1,
        why: "Stack effect drives air through ceiling penetrations and chases; sealing those beats fussing over windows.",
      },
      {
        q: "Why can interior plastic vapor barrier be wrong in a hot-humid climate?",
        options: ["Plastic is flammable only", "Inward vapor drive can condense on it and trap moisture in the wall", "It blocks Wi-Fi", "Inspectors dislike it"],
        answer: 1,
        why: "Summer vapor drive is inward; a cold-side barrier becomes a condensing surface inside the assembly.",
      },
    ],
  },
  {
    id: "drywall",
    code: "PH-09",
    title: "Drywall & Interior Surfaces",
    tagline: "Walls close, rooms appear — and every earlier mistake gets a spotlight.",
    img: drywallImg,
    alt: "Worker taping and mudding drywall seams on a ceiling",
    window: "Two to three weeks including finishing and prime",
    overview:
      "Drywall turns framing into rooms. Hanging is fast; finishing (tape, mud, sand, repeat) is craft, and paint reveals everything. This phase also sets up trim, cabinets, and flooring with flat, true surfaces — or fights them. Moisture content, screw patterns, joint treatment, and primer choice decide whether walls look calm or haunted under raking light.",
    sequence: [
      { step: "Hang", detail: "Sheets laid out to minimize joints (especially at door/window corners where cracks start), screwed to framing on schedule, moisture-resistant board in wet areas, cement board at showers/tubs for tile." },
      { step: "Tape and mud", detail: "Joints taped and coated in progressively wider passes, corners beaded, screw heads spotted. Each coat dries before the next; rushing traps moisture and shrinks later." },
      { step: "Sand and inspect", detail: "Sanding, then a critical-light inspection: work light at an angle reveals ridges, bubbles, and misses that paint will magnify. Touch up before primer, not after." },
      { step: "Prime", detail: "PVA/drywall primer seals porous board and mud evenly so finish paint doesn't flash (show sheen differences). Primer is not optional on new drywall." },
      { step: "Paint", detail: "Ceilings, then walls; cut and roll maintaining a wet edge. Two finish coats over primer for durable, even color. Paint before trim/flooring where possible to protect finished surfaces." },
      { step: "Texture (if specified)", detail: "Orange-peel, knockdown, or smooth — a regional and price decision. Smooth walls demand the best finishing; texture forgives, which is why it's common." },
    ],
    lessons: [
      {
        id: "drywall-finishing",
        title: "Levels of finish and why paint tells the truth",
        mins: 7,
        body: [
          "Drywall finish levels run from basic (garage) to Level 5 (skim-coated, for glossy paint and critical light). Most homes get Level 4: taped joints, three coats, sanded smooth. Under flat paint in normal light it looks perfect; under satin paint with sun raking across it, every joint can photograph through. Specifying finish level and paint sheen together is a GC decision, not a painter surprise.",
          "Cracks telegraph structure: joints at door corners, long ceiling spans, and truss uplift (seasonal arching of trusses) are classic crack locations. Floating corners, control joints on long runs, and keeping joints away from opening corners are framing-stage decisions that pay off here.",
        ],
        takeaways: [
          "Finish level + paint sheen + light = how flat walls look. Spec them together.",
          "Primer seals mud/board differences; skipping it causes flashing.",
          "Crack locations are predictable — detail against them early.",
        ],
      },
      {
        id: "drywall-wet",
        title: "Wet areas: backer, waterproofing & tile prep",
        mins: 8,
        body: [
          "Tile and grout are not waterproof — water passes through grout and must be managed behind it. Showers need a waterproofing system: cement board or foam board with sealed seams, or a sheet/liquid membrane over backer, sloped shower pan to drain, and curbs/flashing that keep water in the system. Green board alone behind a shower is a slow failure.",
          "Floors for tile need stiffness (deflection limits) and flatness; large-format tile magnifies every hump. Self-leveling underlayment, uncoupling membranes, and correct mortar coverage are the difference between a floor that lasts decades and one that cracks grout in a year.",
        ],
        takeaways: [
          "Waterproofing lives behind tile; grout is not the barrier.",
          "Shower pans slope to drain and get flood-tested before tile.",
          "Tile needs stiff, flat substrates — check deflection and flatness first.",
        ],
      },
      {
        id: "drywall-sequence",
        title: "Sequencing interiors without damaging them",
        mins: 6,
        body: [
          "Interior order is a protection strategy: drywall → prime/paint ceilings and walls → flooring or cabinets (order varies by flooring type) → trim → final paint touch-ups → fixtures. Every trade that follows can damage every surface before it, so the GC sequences from most fragile to most robust and protects what's done (floor protection, dust control, HVAC filters during dusty work).",
          "Climate control matters now: drywall mud, paint, flooring, and cabinets all want the house at living temperature and humidity. Running the HVAC (with filters protected from construction dust) or temporary heat/dehumidification is part of quality, not comfort.",
        ],
        takeaways: [
          "Sequence fragile-to-robust and protect finished surfaces.",
          "Condition the house for mud, paint, wood, and flooring to cure/acclimate.",
          "Dust control protects HVAC and finishes alike.",
        ],
      },
    ],
    terms: [
      { term: "Level 4 / Level 5", def: "Drywall finish standards; Level 5 adds a full skim coat for critical light/gloss." },
      { term: "Flashing (paint)", def: "Sheen differences where paint absorbs unevenly into mud vs. board." },
      { term: "Cement board", def: "Water-durable tile backer for wet areas; still needs waterproofing at seams/system." },
      { term: "Truss uplift", def: "Seasonal arching of roof trusses that can crack ceiling-wall joints." },
      { term: "Raking light", def: "Low-angle light across a surface that reveals every imperfection." },
      { term: "PVA primer", def: "Primer formulated to seal new drywall and joint compound evenly." },
    ],
    inspection: [
      "Drywall screw pattern / fire-rating checks where required (garage separation)",
      "Shower pan flood test before tile in many jurisdictions",
      "No general drywall inspection in many areas — your critical-light walk is the gate",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Hanging is learnable with a lift and a partner; finishing to a paint-ready standard is a craft that takes rooms of practice. Many owner-builders hang and sub the finish, or practice on a garage/closet first.",
      learnFirst: "Mud consistency, knife work, and sanding on a low-stakes room before committing the whole house.",
    },
    mistakes: [
      "Joints landing at door/window corners — guaranteed crack lines.",
      "Painting new drywall without primer, then chasing flashing forever.",
      "Tile over green board with no waterproofing system in a shower.",
      "Rushing mud coats before drying; shrinkage shows after paint.",
    ],
    fieldwork:
      "Shine a phone flashlight at a low angle across walls in your current home. Find joint ridges, nail pops, and patches. Note which paint sheens hide or reveal them.",
    quiz: [
      {
        q: "Why prime new drywall before finish paint?",
        options: ["Color coverage only", "Mud and board absorb differently; primer prevents sheen flashing", "Primer is waterproofing", "It replaces a finish coat"],
        answer: 1,
        why: "Uneven absorption shows as flashing under finish paint. PVA primer equalizes the surface.",
      },
      {
        q: "In a tiled shower, the waterproofing layer is:",
        options: ["The grout", "The tile glaze", "A membrane/backer system behind the tile", "Caulk at corners"],
        answer: 2,
        why: "Water passes grout by design; the membrane and sloped pan behind tile manage it to the drain.",
      },
      {
        q: "Drywall joints should avoid landing:",
        options: ["Mid-wall", "At door and window corners", "On ceilings", "Near floors"],
        answer: 1,
        why: "Opening corners concentrate stress; joints there crack. Offset sheets so joints land away from corners.",
      },
    ],
  },
  {
    id: "finishes",
    code: "PH-10",
    title: "Finishes: Kitchen, Baths & Trim",
    tagline: "Where the budget lives, where buyers look, and where allowances go to die.",
    img: finishesImg,
    alt: "New kitchen cabinets being installed in a home under construction",
    window: "Four to eight weeks — long-lead items rule this phase",
    overview:
      "Finishes convert a structure into a home and consume a disproportionate share of budget and decision energy: cabinets, counters, flooring, tile, trim and doors, fixtures, appliances, lighting. The GC skills here are procurement (lead times), allowance discipline, and installation sequencing so trades don't destroy each other's work. For resale/BRRRR value, this phase is also where appraisals and renters form opinions.",
    sequence: [
      { step: "Flooring", detail: "Hardwood, LVP, tile, carpet installed per manufacturer acclimation and moisture requirements. Subfloor flatness and moisture testing decide success before the first plank." },
      { step: "Cabinets and counters", detail: "Cabinets set level/plumb and scribed to walls; counters templated after cabinets (stone/quartz lead time), sinks and cooktops coordinated with cutouts." },
      { step: "Trim and interior doors", detail: "Base, casing, crown, built-ins; doors hung with even reveals. Trim carpentry is where craftsmanship is most visible at arm's length." },
      { step: "Tile and stone", detail: "Showers, backsplashes, floors with layout planned from focal points, movement joints, and grout/caulk at changes of plane." },
      { step: "Fixture trim-out", detail: "Plumbing fixtures, faucets, toilets; electrical devices, lighting, fans; HVAC registers and thermostat. Systems come alive and get tested." },
      { step: "Appliances and hardware", detail: "Appliances set and leveled, connected and tested; door hardware, mirrors, shower glass measured and installed." },
    ],
    lessons: [
      {
        id: "finishes-procurement",
        title: "Lead times run the schedule now",
        mins: 7,
        body: [
          "Windows, cabinets, counters, appliances, and specialty fixtures are ordered weeks to months ahead — a GC works backward from install dates and orders during framing, not during finishes. A single delayed vanity can stall a bathroom, its inspection, and the closing. Track selections in a log with order dates, promised dates, and storage plans; 'the supplier said soon' is not a schedule.",
          "Allowances meet reality here. Every upgrade chosen in a showroom is a change order against the budget. Discipline is deciding where finish money earns return (kitchen, primary bath, flooring continuity) and where it evaporates (over-custom everything in a neighborhood that won't pay for it).",
        ],
        takeaways: [
          "Order long-lead finishes during framing; track promises in a log.",
          "Allowance overruns are the top budget leak — decide upgrades against the whole budget.",
          "Spend finish money where appraisal/rent actually rewards it.",
        ],
      },
      {
        id: "finishes-flooring",
        title: "Flooring: moisture and flatness decide",
        mins: 7,
        body: [
          "Wood flooring fails from moisture: subfloor too wet, house not conditioned, no acclimation, missing expansion gaps. LVP fails from unflat subfloors telegraphing and joints stressing. Tile fails from deflection and movement. Every flooring manufacturer publishes moisture and flatness limits — the GC's job is testing and documenting them before installation, because warranty claims start with those numbers.",
          "Transitions, stair nosings, and floor-height changes between materials are planned at framing (subfloor heights) not improvised at install. A flush, trip-free transition is a detail buyers feel with their feet.",
        ],
        takeaways: [
          "Test subfloor moisture/flatness and document it before installing.",
          "Acclimate materials in a conditioned house.",
          "Plan floor-height transitions early; feet notice what eyes miss.",
        ],
      },
      {
        id: "finishes-trimout",
        title: "Trim-out: systems come alive",
        mins: 7,
        body: [
          "Trim-out is when plumbing holds pressure with real fixtures, circuits energize real loads, and HVAC runs real cycles. Leaks at supply connections, reversed polarity, dead circuits, and unbalanced airflow surface now — while trades are still mobilized. A GC tests everything personally: every outlet, switch, faucet, drain, fan, and the water heater's temperature/pressure relief path.",
          "Label the panel accurately, photograph shutoffs and cleanouts, and start the homeowner manual: manuals, warranties, paint colors, filter sizes, shutoff locations. That binder is professionalism made visible — and gold at resale or rental turnover.",
        ],
        takeaways: [
          "Test every device and fixture while trades are still on site.",
          "Label panel, valves, and shutoffs; photograph hidden systems.",
          "Start the home manual during trim-out, not from memory later.",
        ],
      },
    ],
    terms: [
      { term: "Trim-out", def: "Final installation of fixtures/devices after surfaces are finished." },
      { term: "Templating", def: "Measuring installed cabinets to fabricate stone counters precisely." },
      { term: "Reveal", def: "The consistent gap around a door/drawer; evenness signals craftsmanship." },
      { term: "Acclimation", def: "Letting flooring reach house temperature/humidity before installation." },
      { term: "Change order", def: "Written, priced modification to the contract scope — agreed before work." },
      { term: "Punch list", def: "The list of incomplete/defective items to finish before final payment." },
    ],
    inspection: [
      "Plumbing/electrical/mechanical finals as systems complete",
      "Appliance connections, gas leak check, water heater T&P discharge",
      "Smoke/CO alarms, GFCI protection, egress windows verified at final",
    ],
    diy: {
      verdict: "Hybrid",
      rationale: "Trim, flooring (LVP), paint, and hardware are owner-builder friendly. Cabinets, stone counters, tile showers, and glass reward specialists. Choose DIY where a redo is cheap, sub where it's not.",
      learnFirst: "Trim carpentry basics and flooring layout on a single room before scaling up.",
    },
    mistakes: [
      "Ordering cabinets/windows after framing starts and stalling the job.",
      "Installing wood flooring over untested, wet subfloors.",
      "Blowing allowances room by room without watching the total.",
      "Skipping personal testing of every fixture and device.",
    ],
    fieldwork:
      "Price one real kitchen two ways from a supplier's catalog: builder-grade vs. your taste. List which upgrades you'd defend to an appraiser and which are purely for you — both are fine, but know which is which.",
    quiz: [
      {
        q: "When should cabinets and windows be ordered?",
        options: ["When the installer asks", "During framing, working backward from install dates", "After drywall", "At final inspection"],
        answer: 1,
        why: "Long lead times mean finishes procurement starts months before finishes installation.",
      },
      {
        q: "Wood flooring cups and gaps a season after install. Most likely cause:",
        options: ["Wrong stain color", "Moisture — subfloor/house humidity or skipped acclimation", "Too many nails", "Sunlight"],
        answer: 1,
        why: "Wood moves with moisture. Testing, acclimation, conditioning, and expansion gaps prevent it.",
      },
      {
        q: "An allowance overrun is best handled by:",
        options: ["Hiding it in contingency silently", "A written change order priced against the whole budget before purchase", "Downgrading structure to compensate", "Ignoring it until closing"],
        answer: 1,
        why: "Change orders keep budget, lender draws, and expectations honest — agreed before money moves.",
      },
    ],
  },
  {
    id: "handover",
    code: "PH-11",
    title: "Site Finish, Punch & Certificate of Occupancy",
    tagline: "Finish the outside, prove the inside, earn the keys legally.",
    img: handoverImg,
    alt: "Finished new house with landscaped front yard and driveway",
    window: "Two to four weeks, overlapping finishes",
    overview:
      "The last stretch: driveway and walks, final grading and landscaping, decks/porches, exterior paint completion, deep clean, punch-list correction, final inspections, and the certificate of occupancy (CO) that makes the house legally habitable. Many builds stall here because 'almost done' hides a hundred small items — the GC's job is a ruthless, written closeout.",
    sequence: [
      { step: "Flatwork", detail: "Driveway, walks, patios poured with proper base, slope away from the house, control joints, and cure discipline — same concrete rules as the foundation." },
      { step: "Final grade and landscape", detail: "Soil sloped away from foundation, topsoil and seed/sod, plantings kept off siding, irrigation if planned. Final grade is a water-management inspection item, not just curb appeal." },
      { step: "Decks, porches, rails", detail: "Ledger flashing, post footings, guardrails and handrails to code heights/openings, stairs with consistent rise/run — exterior structures get inspected too." },
      { step: "Punch list", detail: "Room-by-room, system-by-system list of defects and incompletes with owners and dates. Blue tape on walls, photos, and re-walks until items close." },
      { step: "Final inspections and CO", detail: "Building, electrical, plumbing, mechanical finals; energy/air-leakage results; address numbers, alarms, egress. Passing earns the certificate of occupancy." },
      { step: "Closeout package", detail: "Lien waivers from subs/suppliers, warranties, manuals, as-built notes, keys/codes, and final payment released against completed punch — not promises." },
    ],
    lessons: [
      {
        id: "handover-grade",
        title: "Final grade: the last water decision",
        mins: 6,
        body: [
          "Soil must slope away from the foundation so roof and surface water leave the building — commonly checked at final inspection. Downspouts discharge away from the house, window wells drain, and mulch/soil stay below siding and weep holes. More basements and crawlspaces get wet from bad final grade and short downspouts than from failed waterproofing.",
          "Flatwork joints, driveway slope, and walkway drainage follow the same rule: water goes where you send it, so send it away from structures and neighbors. Concrete poured against siding or over weep screeds traps moisture in walls.",
        ],
        takeaways: [
          "Grade falls away from the foundation; downspouts discharge well away.",
          "Keep soil/mulch/concrete below siding clearances and weeps.",
          "Final grade is drainage infrastructure disguised as landscaping.",
        ],
      },
      {
        id: "handover-punch",
        title: "Punch lists and the art of finishing",
        mins: 7,
        body: [
          "The last 5% of a build contains 50% of the visible quality. A disciplined punch process — written list, photos, responsible party, due date, re-inspection — is what separates finished from abandoned-at-95%. Hold final payments (retainage where contracted) until punch items close; leverage evaporates after the last check.",
          "Test like an occupant: run showers and check for leaks below, flush every toilet, run HVAC through a full cycle, open every window, lock every door, trip and reset GFCIs. The punch walk is your last cheap chance to find defects.",
        ],
        takeaways: [
          "Written punch list with owners and dates; re-walk to close items.",
          "Final payment follows completed punch, not promises.",
          "Live in it for an hour during punch: run everything.",
        ],
      },
      {
        id: "handover-co",
        title: "Certificate of occupancy & closeout paper",
        mins: 6,
        body: [
          "The CO is the jurisdiction's statement that the house passed required inspections and may be occupied — lenders, insurers, and buyers will ask for it. Closeout paper matters equally: lien waivers prove subs and suppliers were paid (protecting you from liens for someone else's debt), warranties transfer, and the home manual preserves knowledge that otherwise walks off the site.",
          "For a future rental/BRRRR, this package is your refinance and management file: CO, final costs by phase, warranties, systems ages, shutoff map, and photos of every wall before drywall. Build the file as you go; reconstructing it later is archaeology.",
        ],
        takeaways: [
          "CO = legally habitable; lender/insurer/buyer will want it.",
          "Lien waivers protect you from double-paying for the same work.",
          "Closeout file doubles as your refinance/rental management record.",
        ],
      },
    ],
    terms: [
      { term: "Certificate of occupancy", def: "Jurisdiction approval that the building passed finals and may be occupied." },
      { term: "Retainage", def: "Percentage of payment held until work/punch is complete." },
      { term: "Lien waiver", def: "Signed release of lien rights in exchange for payment received." },
      { term: "Flatwork", def: "Horizontal concrete: driveways, walks, patios, slabs." },
      { term: "Weep screed", def: "Drainage flashing at the base of stucco/masonry walls; must stay clear." },
      { term: "Final grade", def: "Finished ground elevation and slope around the house." },
    ],
    inspection: [
      "Final building/electrical/plumbing/mechanical inspections",
      "Final grade, downspout discharge, address numbers, alarms",
      "Energy compliance / air-leakage results where required for CO",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "Landscaping, punch correction, cleaning, and closeout documentation are owner-builder territory. Sub flatwork and any structural deck work you're not trained for.",
      learnFirst: "Punch-list discipline and final-grade checking with a level/string.",
    },
    mistakes: [
      "Releasing final payments before punch items are verified complete.",
      "Soil and mulch piled against siding; downspouts dumping at the foundation.",
      "No lien waivers collected from subs and material suppliers.",
      "Moving in before CO where the jurisdiction/lender requires it.",
    ],
    fieldwork:
      "Punch-list your current home as if you were the GC handing it over: 20 items minimum, each with a responsible trade and a fix. Notice how many are water, safety, or finish-quality items.",
    quiz: [
      {
        q: "What does a certificate of occupancy certify?",
        options: ["The house is decorated", "Required inspections passed and the home may legally be occupied", "The loan is paid off", "Warranties are registered"],
        answer: 1,
        why: "CO follows final inspections and is required by lenders/insurers for occupancy.",
      },
      {
        q: "Why collect lien waivers at closeout?",
        options: ["Tax deduction", "Proof subs/suppliers were paid, protecting you from liens for their unpaid bills", "Permit renewal", "Insurance discount"],
        answer: 1,
        why: "Without waivers, an unpaid supplier can lien your house even if you paid the sub.",
      },
      {
        q: "Final grade around a foundation should:",
        options: ["Be flat for mowing", "Slope away from the house so water drains off", "Slope toward window wells", "Match the driveway exactly"],
        answer: 1,
        why: "Positive drainage away from the foundation is a final-inspection and durability requirement.",
      },
    ],
  },
  {
    id: "gc",
    code: "PH-12",
    title: "The GC Business: From One House to a Company",
    tagline: "Building a house is a project. Being a general contractor is a business system.",
    img: gcImg,
    alt: "General contractor in a hard hat reviewing blueprints on a construction site",
    window: "The long game — licensing, systems, reputation",
    overview:
      "Everything before this phase was building one house. This phase is the aspiration beyond BRRRR: becoming the general contractor — estimating accurately, contracting cleanly, scheduling trades, managing money and risk, and earning the license and reputation to build for others. The craft knowledge from Phases 1–11 is your credibility; business systems are what turn it into a company.",
    sequence: [
      { step: "Licensing path", detail: "Requirements are state-specific: experience years, trade/business exams, insurance, bonding, financial statements, continuing education in many states. Map your target state's exact path early and log qualifying experience as you earn it." },
      { step: "Estimating", detail: "Quantity takeoff from plans, unit pricing from real sub bids and supplier quotes, labor burden, overhead, and profit — priced as separate lines so you know what you're earning and why." },
      { step: "Contracts and scope", detail: "Written scopes with inclusions/exclusions, allowances, change-order procedure, payment schedule tied to milestones, warranty terms, and lien-waiver exchange. Ambiguity is where disputes breed." },
      { step: "Scheduling and trade management", detail: "Critical-path thinking: which tasks gate which inspections and trades. Subs are scheduled with lead time, confirmed before mobilization, and paid promptly — good subs are a GC's scarcest asset." },
      { step: "Money management", detail: "Job costing by phase (budget vs. actual), draw schedules, retainage, and cash reserves for the gaps. Most contractors don't fail from bad building; they fail from bad cash flow." },
      { step: "Reputation and pipeline", detail: "Document builds, collect reviews, specialize (spec, custom, ADU, renovation) and let finished work sell the next job. In BRRRR terms: your GC skill lowers basis on every future deal." },
    ],
    lessons: [
      {
        id: "gc-estimating",
        title: "Estimating: where profit is made or lost",
        mins: 9,
        body: [
          "An estimate is a prediction built from quantities and prices: takeoff the concrete, lumber, roofing squares, and fixtures from plans; price materials from suppliers; get sub bids on written scopes; add labor with burden (taxes, insurance, workers' comp), overhead (truck, phone, software, your salary), and profit as its own line. GCs who 'forget' overhead and profit are buying jobs and donating the margin.",
          "Then job-cost relentlessly: actuals by phase against estimate, reviewed while the job can still change. Your first house — even your own — is estimating school: keep every bid, invoice, and hour, and you'll graduate with a cost database no course can sell you.",
        ],
        takeaways: [
          "Takeoff + real bids + burden + overhead + profit, as separate lines.",
          "Job-cost actuals vs. estimate during the build, not after.",
          "Your own build is your cost database — record everything.",
        ],
      },
      {
        id: "gc-subs",
        title: "Hiring and managing subcontractors",
        mins: 8,
        body: [
          "Vet subs like lenders: license, insurance certificates (verified, not photocopied promises), references, recent work visited in person, and a written scope with price, schedule, payment terms, and warranty. The cheapest bid with no insurance is the most expensive bid you'll ever accept — one injury or defect becomes your bill.",
          "Manage with clarity and respect: ready work areas, confirmed schedules, decisions made before they arrive, prompt payment on completed milestones. Subs prioritize GCs who are organized and pay fast; that priority is worth more than squeezing the last 3% out of a bid.",
        ],
        takeaways: [
          "Verify license and insurance directly; visit recent work.",
          "Written scope + milestone payments + lien waivers, every sub, every job.",
          "Organized, fast-paying GCs get the best subs and schedules.",
        ],
      },
      {
        id: "gc-licensing",
        title: "Licensing, insurance & the road to building for others",
        mins: 8,
        body: [
          "Owner-building your own home and contracting for the public are different legal worlds. Most states require a residential/general contractor license to build for others above modest thresholds, with experience requirements, exams (trade and business/law), insurance, and often bonding. Trade licenses (electrical, plumbing, HVAC) are separate. The exact path is state law — research your target state now and design your experience-gathering (your build, working for a GC, remodeling) to qualify.",
          "Insurance is the business's armor: general liability, workers' comp, builder's risk during construction, and commercial auto. Bonding, where required, is a financial guarantee of completion. None of this is glamorous; all of it is what separates a contractor from a guy with a truck when something goes wrong.",
        ],
        takeaways: [
          "Building for others requires licensing in most states — map your state's path early.",
          "Experience requirements mean your early builds are credential-building; document them.",
          "Liability, workers' comp, and builder's risk are non-negotiable overhead.",
        ],
      },
    ],
    terms: [
      { term: "Takeoff", def: "Measuring quantities of materials/work from plans for estimating." },
      { term: "Job costing", def: "Tracking actual cost by phase/category against the estimate." },
      { term: "Scope of work", def: "Written definition of what's included/excluded in a price." },
      { term: "Builder's risk", def: "Insurance covering the structure/materials during construction." },
      { term: "Bonding", def: "Surety guarantee that the contractor will complete/pay obligations." },
      { term: "Critical path", def: "The chain of tasks that determines the earliest finish date." },
    ],
    inspection: [
      "License board requirements for your state (experience, exams, insurance, bond)",
      "Insurance certificates verified with carriers, not just collected",
      "Contract review by a construction attorney before building for clients",
    ],
    diy: {
      verdict: "DIY-friendly",
      rationale: "This phase is study and systems — your homework. The 'sub' here is professional advice: a construction attorney and CPA for contracts and entity/tax setup are cheap at the start, expensive later.",
      learnFirst: "Your target state's licensing requirements and one estimating system you will actually maintain.",
    },
    mistakes: [
      "Pricing jobs without overhead, burden, and profit lines.",
      "Handshake scopes and verbal change orders.",
      "Hiring uninsured subs because the bid was low.",
      "Building for others before licensing where it's required.",
    ],
    fieldwork:
      "Look up your target state's residential contractor licensing requirements from the official board. Write the exact checklist — experience, exams, insurance, bond, fees — and date each step against your Army timeline.",
    quiz: [
      {
        q: "A bid that covers materials and labor but no overhead or profit is:",
        options: ["Competitive and smart", "Buying the job — the GC donates margin and eventually fails", "Required by law", "How all GCs price"],
        answer: 1,
        why: "Overhead and profit are real costs of running the business. Omitting them converts revenue into slow losses.",
      },
      {
        q: "Before a sub starts, the GC should have:",
        options: ["A handshake and a start date", "Verified license/insurance, written scope, price, schedule, payment terms", "Only the lowest price", "The sub's word on quality"],
        answer: 1,
        why: "Verification and written scope prevent the disputes and liabilities that sink projects.",
      },
      {
        q: "Owner-builder experience toward a GC license should be:",
        options: ["Assumed to count automatically", "Documented and checked against your state's specific requirements", "Kept secret", "Only counted if profitable"],
        answer: 1,
        why: "States define qualifying experience differently. Document everything and verify what counts.",
      },
    ],
  },
];

export interface Resource {
  id: string;
  kind: "Book" | "Course" | "Reference" | "Skip for now";
  title: string;
  by: string;
  verdict: string;
  when: string;
  url?: string;
  urlLabel?: string;
  /** Which track's library shows it; omitted = both. */
  track?: "new" | "rehab";
}

export const RESOURCES: Resource[] = [
  {
    id: "complete-visual-guide",
    kind: "Book",
    title: "The Complete Visual Guide to Building a House",
    by: "John Carroll & Chuck Lockhart · Taunton Press (Fine Homebuilding)",
    verdict:
      "The spine of your library. A full foundation-to-finish course in residential construction told through 1,200+ detailed drawings by a builder who has framed and contracted since the late 1960s. If you buy one book, this is it — read it alongside the phases in this app.",
    when: "Start now; re-read each section as you reach that phase.",
    url: "https://www.finehomebuilding.com/author/john-carroll",
    urlLabel: "Fine Homebuilding — about the author",
  },
  {
    id: "visual-handbook",
    kind: "Book",
    title: "Visual Handbook of Building and Remodeling, 5th Edition",
    by: "Charlie Wing · Taunton Press (2023)",
    verdict:
      "The systems reference: 688 pages, ~1,700 illustrations and hundreds of quick-reference charts covering structure, envelope, and mechanicals. Less a cover-to-cover read, more the book you open when a detail question stops you.",
    when: "Keep on the desk during Phases 4–8.",
    url: "https://www.architecturelab.net/books-on-building-a-house/",
    urlLabel: "Roundup comparing the top building books",
  },
  {
    id: "very-efficient-carpenter",
    kind: "Book",
    title: "The Very Efficient Carpenter",
    by: "Larry Haun · Taunton Press",
    verdict:
      "The framing masterclass: layout and raising of floors, walls, stairs, and roofs by a production framer who thought in systems. The book that turns framing from muscle into method.",
    when: "Before Phase 4, and before framing anything yourself.",
  },
  {
    id: "builders-guide-climate",
    kind: "Book",
    title: "Builder's Guide (your climate edition)",
    by: "Joseph Lstiburek · Building Science Corporation / EEBA",
    verdict:
      "The building-science bible, published per climate (cold, mixed-humid, hot-humid, hot-dry) with DOE Building America backing. Foundation-to-roof details for assemblies that stay dry, comfortable, and durable. Buy the edition for where you'll actually build.",
    when: "Phases 5–8; reference forever after.",
    url: "https://www.energy.gov/sites/default/files/2014/01/f6/3_1a_ba_innov_eeba_buildersguides_011713.pdf",
    urlLabel: "DOE profile of the EEBA Builder's Guides (PDF)",
  },
  {
    id: "be-your-own-contractor",
    kind: "Book",
    title: "Be Your Own House Contractor",
    by: "Carl Heldmann · Storey Publishing",
    verdict:
      "The owner-builder/GC-role classic: land, budget, schedule, hiring subs, and managing the build without lifting a hammer. Dated in places, but the roles and sequencing it teaches haven't changed.",
    when: "Phase 1 and Phase 12 — the business of being your own GC.",
  },
  {
    id: "how-to-build-course",
    kind: "Course",
    title: "How to Build Your Own Home — Self Managed course",
    by: "Keith / howtobuildyourownhome.com",
    verdict:
      "The strongest owner-builder course found: budgeting, sourcing contractors and materials, site management, and construction sequencing from a builder who teaches the management layer, with a private owner-builder community. Note the military/first-responder scholarships they advertise — ask.",
    when: "When a real lot/project is on the horizon; use the free checklist first.",
    url: "https://www.howtobuildyourownhome.com/courses",
    urlLabel: "Course tiers and details",
  },
  {
    id: "buildup-course",
    kind: "Course",
    title: "Owner Builder Course (Beginner's Guide to Building)",
    by: "BuildUp Community — Ruben & Arthur",
    verdict:
      "Investor-flavored owner-builder path from raw lot to finished home, taught by operators who built while working jobs. Useful for the deal/land/financing angle that pairs with your BRRRR background; evaluate the upsells with clear eyes.",
    when: "Phase 1 thinking: land, deals, and financing strategy.",
    url: "https://www.buildupcommunity.com/content/owner-builder-course",
    urlLabel: "Course overview",
  },
  {
    id: "custom-build-academy",
    kind: "Course",
    title: "Custom Build Academy — 'So You Want to Be a Builder'",
    by: "Custom Build Academy",
    verdict:
      "A builder-operations path (budgeting, estimating, scheduling, coordination) aimed at upcoming professional builders rather than one-time owner-builders — closest to your GC aspiration. Vet pricing and curriculum against the books above before paying.",
    when: "Phase 12, when transitioning from own-build to business.",
    url: "https://custombuildacademy.com/courses",
    urlLabel: "Learning paths",
  },
  {
    id: "owner-builder-rules",
    kind: "Reference",
    title: "Owner-Builder Rules in All 50 States and DC",
    by: "PermitNotebook research (checked Dec 2026)",
    verdict:
      "State-by-state owner-builder exemptions with live-in/resale conditions and official license lookups. A starting map, not legal advice — always confirm with your local building department.",
    when: "Phase 1, before buying land anywhere.",
    url: "https://permitnotebook.com/guides/who-pulls-the-permit/",
    urlLabel: "State-by-state owner-builder guide",
  },

  {
    id: "estimating-rehab-costs",
    kind: "Book",
    track: "rehab",
    title: "The Book on Estimating Rehab Costs (2nd Edition)",
    by: "J Scott · BiggerPockets Publishing (2019)",
    verdict:
      "The rehab track's spine, and the book this curriculum is modeled on: it breaks a house into 25 renovation components — roof to termites — and teaches you to scope and price each one instead of guessing a lump sum. Its dollar figures are a starting framework, not your market; the durable skill is the component-by-component method, which is exactly what the Estimator worksheet here trains.",
    when: "Before your first walkthrough; keep it open while you build your first scope of work.",
    url: "https://www.goodreads.com/book/show/19617837-the-book-on-estimating-rehab-costs?rating=3",
    urlLabel: "Book details and table of contents",
  },
  {
    id: "flipping-houses-jscott",
    kind: "Book",
    track: "rehab",
    title: "The Book on Flipping Houses",
    by: "J Scott · BiggerPockets Publishing",
    verdict:
      "The companion volume: finding, analyzing, financing, rehabbing, and selling, with the contractor-management and schedule discipline that pairs with the estimating method. Read it for the business system around the rehab — especially how scope, budget, and timeline are managed once work starts.",
    when: "Alongside Rehab Modules 1 and 15 — the deal math at both ends.",
  },
  {
    id: "brrrr-book",
    kind: "Book",
    track: "rehab",
    title: "Buy, Rehab, Rent, Refinance, Repeat",
    by: "David Greene · BiggerPockets Publishing",
    verdict:
      "Your strategy, written down: how the rehab budget you build here connects to ARV, the refinance appraisal, and pulling your capital back out. The rehab chapters reinforce why finish level must match the neighborhood and the appraiser, not your taste.",
    when: "Module 15, when the punch list turns into a refinance.",
  },
  {
    id: "guru-academies",
    kind: "Skip for now",
    title: "High-ticket 'GC academies' ($3k–$6k, unaccredited, no-refund)",
    by: "Various",
    verdict:
      "Several programs found in research charge thousands for unaccredited, no-refund courses promising to condense years of licensing experience. The books and courses above cover the same ground for a fraction, and no course substitutes for your state's licensing requirements or supervised experience. Revisit only with a specific, verifiable outcome in writing.",
    when: "Skip until you can name exactly what one provides that the S-tier list doesn't.",
  },
];

export interface ChecklistGroup {
  id: string;
  title: string;
  intro: string;
  items: { id: string; label: string; detail: string }[];
}

export const GC_CHECKLISTS: ChecklistGroup[] = [
  {
    id: "estimating",
    title: "Estimating a build",
    intro: "The worksheet discipline behind every profitable job.",
    items: [
      { id: "takeoff", label: "Quantity takeoff from plans", detail: "Concrete yards, lumber packages, roofing squares, fixture counts — measured, not guessed." },
      { id: "bids", label: "Sub bids on written scopes", detail: "Same scope to each bidder so prices compare apples to apples." },
      { id: "supplier", label: "Supplier quotes with dates", detail: "Lumber/concrete prices move; note quote expiry." },
      { id: "allowances", label: "Allowances named line by line", detail: "Cabinets, counters, flooring, fixtures, lighting — no mystery lump sums." },
      { id: "soft", label: "Soft costs included", detail: "Plans, permits, tap fees, survey, insurance, interest during construction." },
      { id: "contingency", label: "Contingency protected", detail: "For unknowns underground and in walls — not a slush fund for upgrades." },
      { id: "overhead-profit", label: "Overhead + profit as separate lines", detail: "If you're the GC, this is your pay. Price it explicitly." },
      { id: "jobcost", label: "Job-cost tracking set up", detail: "Budget vs. actual by phase, reviewed during the build." },
    ],
  },
  {
    id: "subs",
    title: "Hiring a subcontractor",
    intro: "Run this for every trade, every job. No exceptions for 'a guy I know.'",
    items: [
      { id: "license", label: "License verified with the board", detail: "State lookup, not a photocopy." },
      { id: "insurance", label: "Insurance verified with carrier", detail: "General liability + workers' comp certificates confirmed active." },
      { id: "references", label: "References called, recent work seen", detail: "Visit a current jobsite if you can." },
      { id: "scope", label: "Written scope with inclusions/exclusions", detail: "Who supplies what, who cleans up, what's not included." },
      { id: "schedule", label: "Start date + duration in writing", detail: "And what 'ready for you' means from your side." },
      { id: "payments", label: "Milestone payments + lien waivers", detail: "Pay for completed, inspected work; exchange waivers each draw." },
      { id: "warranty", label: "Warranty terms in writing", detail: "Duration, what's covered, response expectations." },
    ],
  },
  {
    id: "contracts",
    title: "Contracts & money",
    intro: "Paper that prevents disputes — or wins them.",
    items: [
      { id: "contract", label: "Written contract before work starts", detail: "Scope, price, schedule, payment terms, warranty, termination." },
      { id: "changeorders", label: "Change-order procedure agreed", detail: "No changed work without a signed, priced order first." },
      { id: "draws", label: "Draw schedule tied to inspections", detail: "Money follows verified milestones, matching lender draws if financed." },
      { id: "retainage", label: "Retainage / final payment after punch", detail: "Leverage lives in the last check; spend it on completion." },
      { id: "waivers", label: "Lien waivers collected each payment", detail: "From subs and major suppliers, conditional then final." },
      { id: "insurance-job", label: "Builder's risk + liability in force", detail: "Covering the structure and site during construction." },
    ],
  },
  {
    id: "licensing",
    title: "Road to licensed GC",
    intro: "State-specific — fill this in from your licensing board's official requirements.",
    items: [
      { id: "state-rules", label: "Target state's requirements researched", detail: "Experience, exams, insurance, bonding, fees — from the board, not a blog." },
      { id: "experience-log", label: "Qualifying experience log started", detail: "Dates, projects, roles, supervisors — documented as you earn it." },
      { id: "exam-prep", label: "Trade + business/law exam prep planned", detail: "Code books and business law are studyable, testable material." },
      { id: "entity", label: "Entity, EIN, and tax setup with a CPA", detail: "LLC/S-corp decisions before revenue, not after." },
      { id: "attorney", label: "Contract templates reviewed by attorney", detail: "Construction counsel in your state, one review up front." },
      { id: "insurance-quotes", label: "Insurance quotes in hand", detail: "GL, workers' comp, builder's risk, commercial auto." },
    ],
  },
];

export const BUDGET_SPLIT: { id: string; label: string; pct: number }[] = [
  { id: "pre", label: "Land prep, permits & site work", pct: 8 },
  { id: "foundation", label: "Foundation & concrete", pct: 10 },
  { id: "framing", label: "Framing & roof structure", pct: 16 },
  { id: "envelope", label: "Roofing, windows, siding (envelope)", pct: 12 },
  { id: "mep", label: "Plumbing, electrical, HVAC rough + trim", pct: 14 },
  { id: "insul-dry", label: "Insulation, drywall & paint", pct: 8 },
  { id: "finishes", label: "Kitchen, baths, flooring, trim & fixtures", pct: 24 },
  { id: "site-finish", label: "Driveway, landscape, punch & closeout", pct: 8 },
];
