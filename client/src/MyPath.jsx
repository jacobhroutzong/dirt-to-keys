import { Fragment, useEffect, useState } from "react";
import {
  BadgeCheck,
  TriangleAlert,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Hammer,
  HardHat,
  NotebookPen,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import { PHASES } from "./curriculum";
import guidePhoto from "./assets/gc.jpg";
const trades = [
    "Demo",
    "Concrete / Foundation",
    "Framing",
    "Roofing / Siding",
    "HVAC",
    "Plumbing",
    "Electrical",
    "Insulation / Drywall",
    "Flooring / Tile",
    "Cabinets / Countertops",
    "Interior Trim",
    "Painting",
  ],
  roles = ["Primary", "Backup", "Emergency"],
  tradeKey = (e) => e.toLowerCase().replace(/[^a-z]+/g, "-"),
  diagnostics = [
    {
      id: "roofing",
      label: "Roofing",
      why: "Age, layers, flashing failures — the first big-ticket verdict on any walkthrough.",
      jump: ["r-roof", "RH-04 Roof"],
    },
    {
      id: "structural",
      label: "Structural",
      why: "Foundation movement, notched joists, sagging load paths.",
      jump: ["r-structure", "RH-03 Foundation & Structure"],
    },
    {
      id: "electrical",
      label: "Electrical",
      why: "Panel brands, double-taps, knob-and-tube, ungrounded runs.",
      jump: ["r-electrical", "RH-08 Electrical"],
    },
    {
      id: "plumbing",
      label: "Plumbing",
      why: "Supply material, drain slope, sewer clues, water-heater age.",
      jump: ["r-plumbing", "RH-07 Plumbing"],
    },
    {
      id: "hvac",
      label: "HVAC",
      why: "Age from the data plate, duct condition, condensate sins.",
      jump: ["r-hvac", "RH-09 HVAC"],
    },
    {
      id: "moisture",
      label: "Moisture Intrusion",
      why: "Where water gets in, where it hides, what it rots.",
      jump: ["r-exterior", "RH-05 Siding & Windows"],
    },
    {
      id: "safe",
      label: "Safe Practices",
      why: "Ladders, attics, panels, crawlspaces — inspect without becoming the incident.",
      jump: ["r-scope", "RH-01 Walk It, Scope It"],
    },
  ],
  tradeResources = [
    {
      trade: "Bathrooms",
      source: "Home Repair Tutor",
      verdict:
        "Best free start-to-finish bathroom sequencing on YouTube; watch the whole series before demo, not mid-shower-pan.",
      jump: ["r-bath", "RH-12 Bath"],
    },
    {
      trade: "Framing & drywall",
      source: "Vancouver Carpenter",
      verdict: "Drywall finishing taught like a trade, not a hack. The mudding videos alone save a ceiling.",
      jump: ["r-walls", "RH-10 Walls & Sheetrock"],
    },
    {
      trade: "Waterproofing & tile",
      source: "TileCoach",
      verdict: "Shower waterproofing failures shown honestly. Learn the flood test before your first pan.",
      jump: ["r-bath", "RH-12 Bath"],
    },
    {
      trade: "Plumbing",
      source: "Got2Learn / Roger Wakefield",
      verdict: "Got2Learn for DIY-scale repairs; Wakefield for how pros think about code and rough-in.",
      jump: ["r-plumbing", "RH-07 Plumbing"],
    },
    {
      trade: "Electrical",
      source: "Electrician U",
      verdict: "Code-grounded explanations from a working electrician — know where your DIY boundary is.",
      jump: ["r-electrical", "RH-08 Electrical"],
    },
    {
      trade: "Carpentry & old houses",
      source: "This Old House / Fine Homebuilding",
      verdict: "The canon. Slow, correct, and honest about what old houses hide.",
      jump: ["r-exterior", "RH-05 Exterior"],
    },
  ],
  records = [
    {
      id: "permits",
      label: "Permits pulled in your name / entity",
    },
    {
      id: "inspections",
      label: "Passed inspection cards (photos + PDFs)",
    },
    {
      id: "scopes",
      label: "Itemized scopes of work",
    },
    {
      id: "contracts",
      label: "Signed sub contracts",
    },
    {
      id: "waivers",
      label: "Lien waivers from every paid sub & supplier",
    },
    {
      id: "co",
      label: "Closing / certificate-of-occupancy records",
    },
  ];
// Restored from the published three-track client. Keep mp: keys stable for existing browsers.
export function MyPath({
  items,
  set,
  toggle,
  onJump,
  anchor,
  onEstimator,
}) {
  useEffect(() => {
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [anchor]);
  let check = (d, v, R) => {
      let w = items[d] === "1";
      return (
        <li key={d}>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-[var(--surface2)]/60">
            <input
              type="checkbox"
              checked={w}
              onChange={(y) => toggle(d, y.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#f2620f]"
              aria-label={v}
            />
            <span>
              <span className={`block font-semibold leading-snug ${w ? "line-through opacity-60" : ""}`}>
                {v}
              </span>
              {R && <span className="block text-sm leading-relaxed text-[var(--dim)]">{R}</span>}
            </span>
          </label>
        </li>
      );
    },
    textField = (d, v, R, w = "text") => (
      <label className="block">
        <span className="text-xs font-semibold text-[var(--dim)]">{d}</span>
        <input
          key={`${v}:${items[v] ?? ""}`}
          type={w}
          aria-label={d}
          defaultValue={items[v] ?? ""}
          placeholder={R}
          maxLength={500}
          onBlur={(y) => set(v, y.target.value)}
          className="mt-1 w-full rounded-lg bg-[var(--bg)] px-2.5 py-2 text-sm ring-1 ring-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
      </label>
    ),
    filled = trades.reduce(
      (d, v) =>
        d + roles.filter((R) => (items[`mp:sub:${tradeKey(v)}:${R.toLowerCase()}:name`] ?? "").trim()).length,
      0,
    ),
    diagnosed = diagnostics.filter((d) => items[`mp:diag:${d.id}`] === "1").length,
    habits = [1, 2, 3, 4].filter((d) => (items[`mp:habitat:${d}:date`] ?? "").trim()).length,
    binders = [1, 2].filter((d) => records.every((v) => items[`mp:binder:${d}:${v.id}`] === "1")).length,
    scrollTo = (d) =>
      document.getElementById(d)?.scrollIntoView({
        behavior: "smooth",
      });
  return (
    <main className="mx-auto max-w-5xl pb-10">
      <section className="relative overflow-hidden">
        <img
          src={guidePhoto}
          alt="Builder reviewing plans on an active job site"
          className="h-[460px] w-full object-cover min-[720px]:h-[400px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061626]/95 via-[#061626]/70 to-[#061626]/20" />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-5 text-white min-[720px]:px-8">
          <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--lumber)]">
            {"MY PATH · PERSONAL GUIDE · DIAGNOSTICS → DEALS → NETWORK → LICENSE"}
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-[32px] font-black leading-[1.05] min-[720px]:text-5xl">
            {"How you become the GC."}
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-sky-100">
            {
              "Just-in-time learning paired with live deals: build defect “X-ray vision” before Deal #1, recruit a 3-deep sub bench during Deals #1–2, then formalize building science, code, and licensing — in that order, not the expensive way around."
            }
          </p>
          <div className="font-mono2 mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-sky-100">
            <span>
              {"Diagnostics "}
              {diagnosed}
              {"/7"}
            </span>
            <span>
              {"Habitat builds "}
              {habits}
              {"/4"}
            </span>
            <span>
              {"Sub roster "}
              {filled}
              {"/36"}
            </span>
            <span>
              {"Qualifying projects "}
              {binders}
              {"/2"}
            </span>
          </div>
        </div>
      </section>
      <section aria-label="Master timeline" className="px-4 pt-6 min-[720px]:px-8">
        <h2 className="font-display text-2xl font-extrabold">{"Master timeline at a glance"}</h2>
        <ol className="mt-4 grid gap-3 min-[720px]:grid-cols-2">
          {[
            [
              "mp-stage-1",
              "Stage 1 · Before Deal #1",
              "Diagnostics & sequencing",
              "InterNACHI modules, Essential Craftsman Spec House, Habitat builds. Milestone: defect X-ray vision + dirt-to-roof sequence in your bones.",
            ],
            [
              "mp-stage-2",
              "Stage 2 · Deals #1–2",
              "Hands-on rehab & recruiting",
              "Just-in-time trade stack, shadow licensed MEP subs, recruit the 3-deep roster. Milestone: 36-slot bench + Project #1–2 proofs logged.",
            ],
            [
              "mp-stage-3",
              "Stage 3 · Deal #3+",
              "Building science & ground-up",
              "The Build Show, Open Book Build, ICC B1 code fluency. Milestone: gut rehabs / ground-up builds with a clean qualifying-project binder.",
            ],
            [
              "mp-stage-4",
              "Stage 4 · Licensing",
              "State exam & entity scale",
              "Entity, insurance, exam prep in the final 4–6 weeks only, then bid platforms. Milestone: licensed GC entity pulling permits for clients and specs.",
            ],
          ].map(([d, v, R, w]) => (
            <li key={d}>
              <button
                type="button"
                onClick={() => scrollTo(d)}
                className="block h-full w-full rounded-2xl bg-[var(--surface)] p-4 text-left ring-1 ring-[var(--border)]"
                aria-label={`Jump to ${R}`}
              >
                <span className="font-mono2 text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">
                  {v.toUpperCase()}
                </span>
                <span className="font-display mt-1 block text-lg font-bold">{R}</span>
                <span className="mt-1 block text-sm leading-relaxed text-[var(--dim)]">{w}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
      <nav aria-label="Appendices" className="px-4 pt-6 min-[720px]:px-8">
        <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--accent)]">
          {"APPENDICES · FIELD TOOLS"}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[
            ["mp-app-a", "A · Draws & lien waivers"],
            ["mp-app-b", "B · Bid-leveling sheet"],
            ["mp-app-c", "C · Contingency & change orders"],
            ["mp-app-d", "D · Lender & insurance"],
            ["mp-app-e", "E · Permit soft game"],
          ].map(([d, v]) => (
            <button
              key={d}
              type="button"
              onClick={() => scrollTo(d)}
              className="rounded-lg bg-[var(--surface)] px-3 py-2 text-xs font-bold ring-1 ring-[var(--border)]"
              aria-label={`Jump to Appendix ${v}`}
            >
              {v}
            </button>
          ))}
        </div>
      </nav>
      <section id="mp-stage-1" className="scroll-mt-36 px-4 pt-10 min-[720px]:px-8">
        <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--accent)]">
          {"STAGE 1 · DAYS 1–60, BEFORE DEAL #1"}
        </p>
        <h2 className="font-display mt-1 text-3xl font-black">{"Diagnostic & sequencing foundation"}</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[var(--dim)]">
          {
            "Goal: spot foundation movement, notched joists, failing roofs, bad wiring, and drainage flaws before you make an offer or sign a sub — and internalize the dirt-to-roof sequence before spending a dollar on a property."
          }
        </p>
        <div className="mt-5 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="font-display flex flex-wrap items-center gap-2 text-xl font-extrabold">
            <ShieldCheck size={20} className="text-[var(--accent)]" aria-hidden />
            {" InterNACHI diagnostic modules"}
            <span className="font-mono2 text-sm font-medium text-[var(--dim)]">
              {diagnosed}
              {"/7"}
            </span>
          </h3>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--dim)]">
            {
              "Verdict: the cheapest X-ray vision available. All-Access membership is $49/mo or $499/yr (verified on InterNACHI's membership page, Dec 2026; cancel anytime) — buy 2–3 months, binge these seven, cancel. Skip $1,500+ retail inspector schools; you're buying defect recognition, not a credential."
            }
          </p>
          <ul className="mt-3 space-y-1">
            {diagnostics.map((d) => {
              let v = d.jump;
              return (
                <li
                  key={d.id}
                  className="flex flex-col items-start gap-1 min-[560px]:flex-row min-[560px]:items-center min-[560px]:gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <ul>{check(`mp:diag:${d.id}`, d.label, d.why)}</ul>
                  </div>
                  {v && (
                    <button
                      type="button"
                      onClick={() => onJump("rehab", v[0])}
                      className="ml-11 flex shrink-0 items-center gap-1 rounded-lg bg-[var(--surface2)] px-3 py-2 text-xs font-bold min-[560px]:ml-0"
                      aria-label={`Open matching rehab module ${v[1]}`}
                    >
                      {v[1]} <ArrowRight size={13} aria-hidden />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <a
            href="https://www.nachi.org/membership"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block rounded-xl bg-[var(--blueprint)] px-4 py-2.5 text-sm font-bold text-white"
          >
            {"InterNACHI membership ↗"}
          </a>
        </div>
        <div className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="font-display flex items-center gap-2 text-xl font-extrabold">
            <BookOpen size={20} className="text-[var(--accent)]" aria-hidden />
            {" Essential Craftsman — Spec House series"}
          </h3>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--dim)]">
            {
              "Free on YouTube. The playlist now runs well past the original ~141 episodes (180+ videos including extras) — watch in order, in the background, lot due diligence to final inspection. You're absorbing trade overlap and critical-path dependencies: how a veteran builder anticipates problems before they stall a schedule. Pair each stretch with the matching phase below."
            }
          </p>
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <a
              href="https://www.youtube.com/watch?v=d7e6IOdKfVw&list=PLRZePj70B4IwyNn1ABhJWmBPeX1hGhyLi"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-[var(--blueprint)] px-4 py-2.5 text-sm font-bold text-white"
            >
              {"Watch the Spec House playlist ↗"}
            </a>
            <div className="w-44">{textField("Episodes watched", "mp:spec:episodes", "e.g. 40")}</div>
          </div>
          <p className="mt-4 text-sm font-semibold">{"Sequence it against the 12 build phases:"}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {PHASES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onJump("new", d.id)}
                className="rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-bold"
                aria-label={`Open ${d.code} ${d.title}`}
              >
                {d.code} {d.title}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="font-display flex flex-wrap items-center gap-2 text-xl font-extrabold">
            <Hammer size={20} className="text-[var(--accent)]" aria-hidden />
            {" Habitat for Humanity build log"}
            <span className="font-mono2 text-sm font-medium text-[var(--dim)]">
              {habits}
              {"/4"}
            </span>
          </h3>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--dim)]">
            {
              "2–4 weekend builds: frame walls, hang siding/drywall, install trim under experienced site supervisors. Tool familiarity and job-site vocabulary with zero capital at risk."
            }
          </p>
          <div className="mt-4 grid gap-4 min-[720px]:grid-cols-2">
            {[1, 2, 3, 4].map((d) => (
              <div key={d} className="rounded-xl bg-[var(--bg)] p-3 ring-1 ring-[var(--border)]">
                <p className="font-display text-sm font-bold">
                  {"Build #"}
                  {d}
                </p>
                <div className="mt-2 grid gap-2">
                  {textField(`Build ${d} date`, `mp:habitat:${d}:date`, "", "date")}
                  {textField(
                    `Build ${d} tasks & supervisor`,
                    `mp:habitat:${d}:tasks`,
                    "e.g. Framed interior walls; supervisor Mike",
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="mp-stage-2" className="scroll-mt-36 px-4 pt-10 min-[720px]:px-8">
        <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--accent)]">
          {"STAGE 2 · DEALS #1–2"}
        </p>
        <h2 className="font-display mt-1 text-3xl font-black">
          {"Cosmetic-to-moderate rehabs & trade recruiting"}
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[var(--dim)]">
          {
            "First 1–2 owner-builder/BRRRR properties — no heavy structural or foundation work on Deal #1. You self-perform finish/carpentry, hire licensed MEP subs, and build the 3-deep bench while the deals run."
          }
        </p>
        <div className="mt-5 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="font-display flex items-center gap-2 text-xl font-extrabold">
            <BookOpen size={20} className="text-[var(--accent)]" aria-hidden />
            {" Just-in-time execution stack"}
          </h3>
          <p className="mt-1 text-sm text-[var(--dim)]">
            {"Study each trade right before its phase starts — not months ahead, not mid-install."}
          </p>
          <ul className="mt-4 divide-y divide-[var(--border)]">
            {tradeResources.map((d) => {
              let v = d.jump;
              return (
                <li key={d.trade} className="py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-bold">{d.trade}</span>
                    <span className="rounded-full bg-[var(--surface2)] px-2.5 py-1 text-xs font-bold">
                      {d.source}
                    </span>
                    {v && (
                      <button
                        type="button"
                        onClick={() => onJump("rehab", v[0])}
                        className="ml-auto flex items-center gap-1 rounded-lg bg-[var(--surface2)] px-3 py-2 text-xs font-bold"
                        aria-label={`Open matching rehab module ${v[1]}`}
                      >
                        {v[1]} <ArrowRight size={13} aria-hidden />
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">{d.verdict}</p>
                </li>
              );
            })}
          </ul>
          <ul className="mt-2 space-y-1">
            {check(
              "mp:jit:shadow",
              "Shadow your licensed MEP subs on rough-ins",
              "Ask why they route lines where they do — inspection compliance is the lesson. Photograph every rough-in before drywall.",
            )}
            {check(
              "mp:jit:nightlab",
              "Optional night lab: one semester at a local technical college",
              "Residential Electrical Wiring, Plumbing, or Carpentry — supervised reps on high-risk systems if you want them.",
            )}
          </ul>
          <div className="mt-4 grid gap-3 min-[720px]:grid-cols-2">
            {[1, 2].map((d) => (
              <div key={d}>
                {textField(
                  `Deal #${d} rough-in photo log (where photos live)`,
                  `mp:photos:${d}`,
                  "e.g. Drive folder / album name",
                )}
              </div>
            ))}
          </div>
        </div>
        <SubRoster items={items} set={set} filled={filled} textField={textField} />
        <div className="mt-4 grid gap-4 min-[720px]:grid-cols-2">
          <article className="blueprint-grid rounded-2xl p-5 text-white">
            <h3 className="font-display font-extrabold">
              {"Field card · Supply-house counter (6:30–7:30 AM)"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-sky-100">
              {
                "Ferguson/Hajoca, City Electric/Mayer, Johnstone/Baker, ABC Supply, local lumber yards. Ask the counter rep:"
              }
            </p>
            <blockquote className="mt-3 rounded-xl bg-white/10 p-3.5 text-sm leading-relaxed">
              {
                "“I'm renovating properties locally, paying on milestone completion with clean written scopes. Who are 2–3 smaller, licensed outfits who buy here every week, pay their account on time, and do clean work without bloated overhead?”"
              }
            </blockquote>
          </article>
          <article className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
            <h3 className="font-display font-extrabold">{"Field card · Reverse-engineer permit portals"}</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--dim)]">
              <li>
                {
                  "Search your county's online permit database for residential renovations/additions, last 6 months."
                }
              </li>
              <li>{"Pull licensed MEP and framing subs appearing on 5+ permits."}</li>
              <li>
                {"They already know local inspectors and pass rough-ins cleanly — that's your shortlist."}
              </li>
            </ol>
          </article>
          <article className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
            <h3 className="font-display font-extrabold">{"Field card · Walk active job sites"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
              {
                "Catch crew leads at their trucks at lunch or pack-up on neighborhood rehabs. Compliment specific clean rough-in/framing work — specificity proves you're not a tire-kicker — and grab a card for the backup roster."
              }
            </p>
          </article>
          <article className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
            <h3 className="font-display flex items-center gap-2 font-extrabold">
              <BadgeCheck size={18} className="text-[var(--good)]" aria-hidden />
              {" 5-point vetting & retention"}
            </h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--dim)]">
              <li>
                {
                  "Verify active state license (MEP) + COI (GL + workers' comp) sent directly from their insurer — never from the sub."
                }
              </li>
              <li>{"Small test scope first ($1,000–$2,500) before any full-house contract."}</li>
              <li>{"Sweep and prep the site before they arrive."}</li>
              <li>{"Lock finish fixture specs before rough-in — no mid-job changes."}</li>
              <li>
                {
                  "Pay within 24–48 hours of milestone inspection, in exchange for a signed lien waiver. Fast pay is your recruiting weapon."
                }
              </li>
            </ol>
          </article>
        </div>
      </section>
      <section id="mp-stage-3" className="scroll-mt-36 px-4 pt-10 min-[720px]:px-8">
        <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--accent)]">
          {"STAGE 3 · DEAL #3+"}
        </p>
        <h2 className="font-display mt-1 text-3xl font-black">
          {"Building science, ground-up & code mastery"}
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[var(--dim)]">
          {
            "Cosmetics sell houses; building science prevents the trapped-moisture, rot, and mold callbacks. This is where gut rehabs, additions, and ground-up builds start."
          }
        </p>
        <div className="mt-5 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <ul className="space-y-1">
            {check(
              "mp:s3:buildshow",
              "The Build Show Network (Matt Risinger) — control layers",
              "Water, air, vapor, thermal — study before you control a full envelope. Verdict: S-tier building science, sponsor-heavy; learn the principles, spec products skeptically.",
            )}
            {check(
              "mp:s3:openbook",
              "Open Book Build — right before your first ground-up lot or major addition",
              "Bid leveling, trade scheduling, permit management, budget control to CO. Listed at $249 on their site when checked (Dec 2026) — verify before buying. Verdict: real builder, real numbers; worth it at that price, not before you have a lot.",
            )}
            {check(
              "mp:s3:icc",
              "ICC B1 Residential Building Inspector prep — IRC fluency",
              "Only after you've seen real framing and MEP rough-ins. B1 is a 60-question, 2-hour open-book exam on the IRC (scaled 75 to pass) — you learn to speak the citations inspectors use. It's a credential, not a contractor license.",
            )}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href="https://openbookbuild.com/online-course"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
            >
              {"Open Book Build course ↗"}
            </a>
            <button
              type="button"
              onClick={() => onJump("new", "envelope")}
              className="flex items-center gap-1 rounded-xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
              aria-label="Open envelope phase"
            >
              {"PH-06 Envelope & control layers "}
              <ArrowRight size={14} aria-hidden />
            </button>
          </div>
        </div>
        <div className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="font-display flex flex-wrap items-center gap-2 text-xl font-extrabold">
            <ClipboardCheck size={20} className="text-[var(--accent)]" aria-hidden />
            {" Qualifying-project binder"}
            <span className="font-mono2 text-sm font-medium text-[var(--dim)]">
              {binders}
              {"/2 projects complete"}
            </span>
          </h3>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--dim)]">
            {
              "One clean binder (digital folder) per project you run as owner-builder or PM. Georgia's Residential-Basic path wants 2 qualifying projects in the 2 years before applying — other states differ, but this paper trail is what every board, lender, and insurer will ask for. Document as you go; reconstructing it later is misery."
            }
          </p>
          <div className="mt-4 grid gap-4 min-[720px]:grid-cols-2">
            {[1, 2].map((d) => {
              let v = records.filter((R) => items[`mp:binder:${d}:${R.id}`] === "1").length;
              return (
                <div key={d} className="rounded-xl bg-[var(--bg)] p-4 ring-1 ring-[var(--border)]">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display font-bold">
                      {"Project #"}
                      {d}
                    </p>
                    <span className="font-mono2 text-xs text-[var(--dim)]">
                      {v}
                      {"/"}
                      {records.length}
                    </span>
                  </div>
                  <div className="mt-2">
                    {textField(
                      `Project ${d} name / address`,
                      `mp:binder:${d}:name`,
                      "e.g. Deal #1 — street name",
                    )}
                  </div>
                  <ul className="mt-2 space-y-1">
                    {records.map((R) => check(`mp:binder:${d}:${R.id}`, R.label))}
                  </ul>
                  {v === records.length && (
                    <p className="mt-2 flex items-center gap-1.5 text-sm font-bold text-[var(--good)]">
                      <Trophy size={15} aria-hidden />
                      {" Binder complete — qualifying-project ready."}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section id="mp-stage-4" className="scroll-mt-36 px-4 pt-10 min-[720px]:px-8">
        <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--accent)]">
          {"STAGE 4 · LICENSING & SCALE"}
        </p>
        <h2 className="font-display mt-1 text-3xl font-black">{"License when the proofs are locked in"}</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[var(--dim)]">
          {
            "Sit for state exams only once field experience and project proofs exist. Your state isn't settled yet — it follows the job — so this stage is built state-flexible: Georgia below is the worked example, not a commitment. Once you know where you land, we tailor the exact requirements to that board."
          }
        </p>
        <div className="mt-4 max-w-md">
          {textField("Target state (when you know it)", "mp:state", "Undecided — follows the job")}
        </div>
        <div className="mt-5 grid gap-4 min-[720px]:grid-cols-2">
          <article className="blueprint-grid rounded-2xl p-5 text-white">
            <h3 className="font-display font-extrabold">{"Worked example · Georgia Residential-Basic"}</h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-sky-50">
              <li>
                {
                  "21+, 2 years proven residential experience, significant responsibility for 2 residential-basic projects in the prior 2 years."
                }
              </li>
              <li>
                {
                  "Financial responsibility: $25,000 net worth — or surety bond, line/letter of credit, or bank credit reference at the same level."
                }
              </li>
              <li>
                {
                  "General liability ≥ $300,000 per occurrence (Residential-Basic; $500,000 for higher tiers), workers' comp as Georgia law requires (3+ employees)."
                }
              </li>
              <li>
                {
                  "Two PSI exams, open book, 70% to pass: Business & Law (50 q) + Residential Basic trade (80 q). Application $210; PSI fees $60 + $72 when checked."
                }
              </li>
              <li>
                {
                  "NASCLA alternative: the commercial exam is accepted in place of the trade exam by 20 agencies across 17 states + USVI — exam reciprocity, not license reciprocity; each state still runs its own application and business-law exam."
                }
              </li>
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-sky-300">
              {
                "Figures verified Dec 2026 against board-derived sources; re-verify with the Georgia State Licensing Board before applying — rules and fees move."
              }
            </p>
          </article>
          <article className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
            <h3 className="font-display font-extrabold">{"If it's Alabama instead"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
              {
                "Alabama splits licensing: residential work over $10,000 goes through the Home Builders Licensure Board. The Unlimited license is exam-gated — Business & Law (70 to pass) + Skills (66 to pass) via Prov, no prior approval needed to test — with financial responsibility shown by credit report rather than a fixed net-worth figure. Different board, different proofs; same binder discipline pays off either way."
              }
            </p>
            <a
              href="https://hblb.alabama.gov/how-to-get-licensed/"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block rounded-xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
            >
              {"Alabama HBLB — how to get licensed ↗"}
            </a>
            <p className="mt-4 flex gap-2 text-sm leading-relaxed">
              <TriangleAlert size={17} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden />
              <span>
                {
                  "Exam-prep pricing trap: online prep courses run ~$295, but tabbed book/rental packages from the same vendors run $1,300–$2,700+. Rent or borrow the reference set; never buy the bundle early."
                }
              </span>
            </p>
          </article>
        </div>
        <div className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="font-display flex items-center gap-2 text-xl font-extrabold">
            <HardHat size={20} className="text-[var(--accent)]" aria-hidden />
            {" Licensing & scale checklist"}
          </h3>
          <ul className="mt-3 space-y-1">
            {check(
              "mp:s4:entity",
              "Form the entity",
              "LLC, EIN, business banking, business line of credit — before you need them for a bond or a draw.",
            )}
            {check(
              "mp:s4:financial",
              "Prove financial qualification",
              "Net worth / bond / LOC at your state's threshold (Georgia example: $25,000).",
            )}
            {check(
              "mp:s4:insurance",
              "Bind insurance",
              "General liability at your tier's minimum (Georgia Residential-Basic: $300,000/occurrence) + workers' comp when you have employees.",
            )}
            {check(
              "mp:s4:prep",
              "Exam prep — final 4–6 weeks ONLY",
              "1ExamPrep / Contractor Training Center style prep is for tabbing reference books and open-book speed. Buying it a year early is lighting money on fire.",
            )}
            {check(
              "mp:s4:exams",
              "Pass Business & Law + trade (or NASCLA) exams",
              "Liens, contracts, taxes, workers' comp on the business side; sequencing and code on the trade side.",
            )}
            {check(
              "mp:s4:scale",
              "Bid platforms — later, at scale",
              "PlanHub / BuildingConnected only once volume justifies it (4+ simultaneous projects). Deals #1–3 run fine on the bid-leveling sheet in Appendix B; bid from historical unit costs.",
            )}
          </ul>
          <p className="mt-3 flex items-center gap-2 text-sm text-[var(--dim)]">
            <NotebookPen size={16} aria-hidden />
            {" Keep the roster and binder current — they're the business, long before the license is."}
          </p>
        </div>
      </section>
      <Appendices
        items={items}
        check={check}
        textField={textField}
        onEstimator={onEstimator}
        scrollTo={scrollTo}
      />
    </main>
  );
}
const appendixData = [
  "Labor",
  "Rough materials — who supplies?",
  "Finish fixtures — who supplies?",
  "Permits — who pulls & pays?",
  "Haul-off / dumpster",
  "Cleanup",
  "Warranty",
  "Schedule (start / duration)",
  "Payment terms",
];
function Appendices({
  items,
  check,
  textField,
  onEstimator,
  scrollTo,
}) {
  let readNumber = (c) => {
      let d = Number(items[c]);
      return items[c] && Number.isFinite(d) ? d : 0;
    },
    draw = readNumber("mp:float:draw"),
    lag = readNumber("mp:float:lag"),
    carry = readNumber("mp:float:carry"),
    cashNeeded = draw + (carry * lag) / 30,
    money = (c) =>
      c.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }),
    section = (c, d, v, R, w) => (
      <section id={c} className="scroll-mt-36 px-4 pt-10 min-[720px]:px-8">
        <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--accent)]">{d}</p>
        <h2 className="font-display mt-1 text-2xl font-black min-[720px]:text-3xl">{v}</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[var(--dim)]">{R}</p>
        <div className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">{w}</div>
      </section>
    );
  return (
    <Fragment>
      {section(
        "mp-app-a",
        "APPENDIX A · CASH-FLOW DEFENSE",
        "Draw management & lien waiver mechanics",
        "Paying in full does not protect you: if your sub or GC fails to pay their supply house, the supplier can lien your property for materials you already paid for once. The waiver chain is how you avoid buying the same lumber twice. Lien law, waiver forms, and deadlines vary by state — verify your state's forms and notice deadlines before the first draw.",
        <ul className="space-y-1">
          {check(
            "mp:app-a:deposit",
            "No large upfront deposits",
            "Small deposit to schedule if customary locally; never fund a sub's working capital.",
          )}
          {check(
            "mp:app-a:materials",
            "Buy materials directly, or pay on verified delivery",
            "Your account, your receipts, delivered to your site. If the sub supplies, pay against delivery tickets you have seen.",
          )}
          {check(
            "mp:app-a:milestones",
            "Labor draws tied to completed, inspected milestones",
            "Define milestones in the scope before work starts; a draw is earned, not requested.",
          )}
          {check(
            "mp:app-a:conditional",
            "Signed conditional lien waiver before releasing each check",
            "Conditional = effective when the check clears. No waiver, no check — every draw, every sub, every supplier.",
          )}
          {check(
            "mp:app-a:unconditional",
            "Unconditional waiver once the check clears",
            "Swap the conditional for an unconditional waiver after funds clear; file both in the project binder (Stage 3).",
          )}
          {check(
            "mp:app-a:final",
            "Final payment only against final unconditional waivers",
            "From the sub and their material suppliers, plus passed final inspection.",
          )}
        </ul>,
      )}
      {section(
        "mp-app-b",
        "APPENDIX B · APPLES TO APPLES",
        "Standardized bid-leveling sheet",
        "Send every bidder the same rows; fill one column per bid. Most “I thought you were buying that” change orders die here, before signature. A sheet like this handles Deals #1–3 — heavy platforms (Procore, Buildertrend, JobTread) are overkill until 4+ simultaneous projects.",
        <div>
          <div className="max-w-md">
            {textField("Scope being bid", "mp:bid:scope", "e.g. Deal #1 — electrical rough + trim")}
          </div>
          <div className="mt-4 space-y-4">
            {[1, 2, 3].map((c) => (
              <div key={c} className="rounded-xl bg-[var(--bg)] p-3 ring-1 ring-[var(--border)]">
                <div className="max-w-md">
                  {textField(`Bidder ${c} name`, `mp:bid:${c}:name`, `Bidder ${c}`)}
                </div>
                <div className="mt-3 grid gap-2 min-[720px]:grid-cols-3">
                  {appendixData.map((d) => (
                    <div key={d}>
                      {textField(
                        `Bidder ${c} — ${d}`,
                        `mp:bid:${c}:${d.toLowerCase().replace(/[^a-z]+/g, "-")}`,
                        "—",
                      )}
                    </div>
                  ))}
                  <div>{textField(`Bidder ${c} — total bid $`, `mp:bid:${c}:total`, "e.g. 18500")}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-[var(--dim)]">
            {
              "Level the totals only after the rows match — the cheapest bid is often just the one missing haul-off, permits, and fixtures."
            }
          </p>
        </div>,
      )}
      {section(
        "mp-app-c",
        "APPENDIX C · GOVERNANCE",
        "Contingency & change-order governance",
        "Planning heuristics, not promises: carry 15–20% contingency on rehabs (hidden conditions are the norm) and 10–15% on ground-up. The Rehab Estimator already builds contingency into your budget — set it there, deliberately.",
        <div>
          <button
            type="button"
            onClick={onEstimator}
            className="flex items-center gap-1.5 rounded-xl bg-[var(--blueprint)] px-4 py-2.5 text-sm font-bold text-white"
            aria-label="Open the Rehab Estimator contingency"
          >
            {"Open Estimator contingency "}
            <ArrowRight size={15} aria-hidden />
          </button>
          <p className="mt-4 flex gap-2 text-sm leading-relaxed">
            <TriangleAlert size={17} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden />
            <span>
              <strong>{"The rule: no verbal field tweaks."}</strong>
              {
                " Every change gets a written cost and schedule impact, signed before the changed work starts — or it doesn't happen."
              }
            </span>
          </p>
          <div className="mt-4 grid gap-4 min-[720px]:grid-cols-2">
            {[1, 2, 3, 4].map((c) => (
              <div key={c} className="rounded-xl bg-[var(--bg)] p-3 ring-1 ring-[var(--border)]">
                <p className="font-display text-sm font-bold">
                  {"Change order #"}
                  {c}
                </p>
                <div className="mt-2 grid gap-2">
                  {textField(`Change order ${c} description`, `mp:co:${c}:desc`, "What changed")}
                  {textField(`Change order ${c} exact cost $`, `mp:co:${c}:cost`, "e.g. 2400")}
                  {textField(`Change order ${c} schedule impact`, `mp:co:${c}:schedule`, "e.g. +3 days")}
                  {textField(
                    `Change order ${c} reason`,
                    `mp:co:${c}:reason`,
                    "Hidden condition / owner choice / code",
                  )}
                </div>
                <ul className="mt-1">{check(`mp:co:${c}:signed`, "Signed before work started")}</ul>
              </div>
            ))}
          </div>
        </div>,
      )}
      {section(
        "mp-app-d",
        "APPENDIX D · MONEY & COVERAGE",
        "Lender & insurance alignment during active rehab",
        "A standard homeowner or landlord policy may deny claims during major renovation or vacancy. And hard-money/bridge rehab money is reimbursement in arrears: you float the work, pass inspection, then get paid back — minus inspection fees, weeks later.",
        <div>
          <ul className="space-y-1">
            {check(
              "mp:app-d:builders-risk",
              "Builder's Risk / vacant-rehab endorsement bound before demo",
              "Tell the insurer exactly what the project is; a denied fire/theft claim mid-rehab ends the deal.",
            )}
            {check(
              "mp:app-d:lender-terms",
              "Draw schedule, inspection fees, and lag confirmed in writing",
              "How many draws, who inspects, fee per inspection, days from inspection to wire.",
            )}
            {check(
              "mp:app-d:float",
              "Float reserved outside the rehab budget",
              "You carry labor and materials between spending and reimbursement — size it below.",
            )}
          </ul>
          <h3 className="font-display mt-5 font-extrabold">{"Float estimator"}</h3>
          <div className="mt-3 grid gap-3 min-[720px]:grid-cols-3">
            {textField("Typical draw amount $", "mp:float:draw", "e.g. 20000")}
            {textField("Reimbursement lag (days)", "mp:float:lag", "e.g. 21")}
            {textField("Monthly carrying cost $", "mp:float:carry", "e.g. 1800")}
          </div>
          <p className="mt-3 rounded-xl bg-[var(--surface2)] p-3.5 text-sm leading-relaxed">
            {draw > 0 ? (
              <Fragment>
                {"Keep roughly "}
                <strong>{money(cashNeeded)}</strong>
                {" liquid per draw cycle: the "}
                {money(draw)}
                {" draw itself plus ~"}
                {money((carry * lag) / 30)}
                {" of carrying cost across a "}
                {lag}
                {"-day lag."}
              </Fragment>
            ) : (
              "Enter a draw amount to size your float."
            )}
          </p>
        </div>,
      )}
      {section(
        "mp-app-e",
        "APPENDIX E · THE SOFT GAME",
        "Municipal permits & inspections",
        "Inspectors are not obstacles; they're the cheapest quality control you will ever hire — if the relationship starts before the application. The job-site inspection binder is the same binder as Stage 3, kept on site.",
        <div>
          <blockquote className="rounded-xl bg-[var(--bg)] p-4 text-sm leading-relaxed ring-1 ring-[var(--border)]">
            {
              "Pre-application call: “Hi, I'm planning a [scope] at [address]. Before I submit — which permits and plan reviews does this trigger, what are the current review times, and is there anything applicants for this scope usually get wrong?”"
            }
          </blockquote>
          <ul className="mt-3 space-y-1">
            {check(
              "mp:app-e:call",
              "Pre-application call made before submitting",
              "Use the script above; write down names, answers, and review timelines.",
            )}
            {check(
              "mp:app-e:zoning",
              "Zoning, setbacks & lot coverage verified before closing",
              "Especially for additions, ADUs, and ground-up lots — after closing it's your problem.",
            )}
            {check(
              "mp:app-e:taps",
              "Utility tap / impact fees quoted before closing",
              "Water/sewer taps and impact fees can be five figures; get the number in writing.",
            )}
            {check(
              "mp:app-e:binder",
              "Inspection binder on site, permits posted",
              "Permits, approved plans, and passed inspection cards where the inspector can see them — same binder as Stage 3.",
            )}
          </ul>
          <button
            type="button"
            onClick={() => scrollTo("mp-stage-3")}
            className="mt-3 flex items-center gap-1.5 rounded-xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
            aria-label="Jump to qualifying-project binder in Stage 3"
          >
            {"Open the Stage 3 binder "}
            <ArrowRight size={15} aria-hidden />
          </button>
        </div>,
      )}
    </Fragment>
  );
}
function SubRoster({ items, set, filled, textField }) {
  let [openTrade, setOpenTrade] = useState(null);
  return (
    <div
      id="mp-roster"
      className="mt-4 scroll-mt-36 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]"
    >
      <h3 className="font-display flex flex-wrap items-center gap-2 text-xl font-extrabold">
        <Users size={20} className="text-[var(--accent)]" aria-hidden />
        {" 3-Deep Sub Roster"}
        <span className="font-mono2 text-sm font-medium text-[var(--dim)]">
          {filled}
          {"/36 slots filled"}
        </span>
      </h3>
      <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--dim)]">
        {
          "Primary + Backup + Emergency across 12 trades. One sub going dark should never stall a schedule. Tap a trade to edit its bench — everything saves as you go."
        }
      </p>
      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface2)]"
        role="progressbar"
        aria-valuenow={filled}
        aria-valuemin={0}
        aria-valuemax={36}
        aria-label="Roster slots filled"
      >
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all"
          style={{
            width: `${(filled / 36) * 100}%`,
          }}
        />
      </div>
      <div className="mt-4 space-y-2">
        {trades.map((n) => {
          let o = tradeKey(n),
            l = roles.map((I) => (items[`mp:sub:${o}:${I.toLowerCase()}:name`] ?? "").trim()),
            p = l.filter(Boolean).length,
            h = openTrade === o;
          return (
            <section key={n} className="overflow-hidden rounded-xl ring-1 ring-[var(--border)]">
              <button
                type="button"
                aria-expanded={h}
                onClick={() => setOpenTrade(h ? null : o)}
                className="flex w-full flex-wrap items-center gap-2 bg-[var(--bg)] px-4 py-3 text-left"
                aria-label={`Edit ${n} subcontractor bench, ${p} of 3 filled`}
              >
                <span className="font-display font-bold">{n}</span>
                <span className="flex gap-1" aria-hidden>
                  {l.map((I, c) => (
                    <span
                      key={c}
                      className={`h-2.5 w-2.5 rounded-full ${I ? "bg-[var(--good)]" : "bg-[var(--border)]"}`}
                    />
                  ))}
                </span>
                <span className="hidden min-w-0 flex-1 truncate text-sm text-[var(--dim)] min-[560px]:block">
                  {l.filter(Boolean).join(" · ") || "No subs yet"}
                </span>
                <span className="font-mono2 ml-auto text-xs font-semibold text-[var(--dim)] min-[560px]:ml-0">
                  {p}
                  {"/3"}
                </span>
              </button>
              {h && (
                <div className="grid gap-4 p-4 min-[720px]:grid-cols-3">
                  {roles.map((I) => {
                    let c = `mp:sub:${o}:${I.toLowerCase()}`;
                    return (
                      <div key={I} className="rounded-xl bg-[var(--bg)] p-3 ring-1 ring-[var(--border)]">
                        <p className="font-mono2 text-xs font-semibold tracking-[0.18em] text-[var(--accent)]">
                          {I.toUpperCase()}
                        </p>
                        <div className="mt-2 grid gap-2">
                          {textField(`${n} ${I} name / company`, `${c}:name`, "Name or company")}
                          {textField(`${n} ${I} phone`, `${c}:phone`, "Phone")}
                          {textField(`${n} ${I} license #`, `${c}:license`, "License # (MEP)")}
                          {textField(`${n} ${I} COI expiry`, `${c}:coi`, "", "date")}
                          {textField(
                            `${n} ${I} test-scope result`,
                            `${c}:test`,
                            "e.g. $1.8k bath rough — passed, clean",
                          )}
                          {textField(`${n} ${I} pay terms`, `${c}:pay`, "e.g. Net 48h on milestone")}
                          <label className="block">
                            <span className="text-xs font-semibold text-[var(--dim)]">
                              {n} {I}
                              {" rating"}
                            </span>
                            <select
                              aria-label={`${n} ${I} rating`}
                              value={items[`${c}:rating`] ?? ""}
                              onChange={(d) => set(`${c}:rating`, d.target.value)}
                              className="mt-1 w-full rounded-lg bg-[var(--surface)] px-2.5 py-2 text-sm ring-1 ring-[var(--border)]"
                            >
                              <option value="">{"Unrated"}</option>
                              {[5, 4, 3, 2, 1].map((d) => (
                                <option key={d} value={String(d)}>
                                  {d}
                                  {" / 5"}
                                </option>
                              ))}
                            </select>
                          </label>
                          {textField(`${n} ${I} notes`, `${c}:notes`, "Source, strengths, watch-outs")}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
