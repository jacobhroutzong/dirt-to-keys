import { BUDGET_SPLIT, GC_CHECKLISTS, PHASES } from "./curriculum";
import { REHAB_CHECKLISTS, REHAB_COMPONENTS, REHAB_PHASES } from "./rehab";

type Items = Record<string, string>;
type Track = "new" | "rehab";
const trades: Record<string, string[]> = {
  foundation: ["concrete-foundation"],
  framing: ["framing"],
  roof: ["roofing-siding"],
  envelope: ["roofing-siding"],
  mep: ["plumbing", "electrical", "hvac"],
  insulation: ["insulation-drywall"],
  drywall: ["insulation-drywall"],
  finishes: ["painting", "flooring-tile", "interior-trim", "cabinets-countertops"],
  "r-demo": ["demo"],
  "r-structure": ["concrete-foundation", "framing"],
  "r-roof": ["roofing-siding"],
  "r-exterior": ["roofing-siding"],
  "r-plumbing": ["plumbing"],
  "r-electrical": ["electrical"],
  "r-hvac": ["hvac"],
  "r-walls": ["insulation-drywall"],
  "r-kitchen": ["cabinets-countertops"],
  "r-bath": ["plumbing", "flooring-tile"],
  "r-flooring": ["flooring-tile"],
  "r-finish": ["painting", "interior-trim"],
};
const records = ["permits", "inspections", "scopes", "contracts", "waivers", "co"];
const sequenceFocus: Record<string, string> = {
  "r-demo": "hazards",
  "r-structure": "dryin",
  "r-roof": "dryin",
  "r-exterior": "dryin",
  "r-site": "dryin",
  "r-plumbing": "rough",
  "r-electrical": "rough",
  "r-hvac": "rough",
  "r-walls": "rough",
  "r-kitchen": "leadtimes",
  "r-bath": "rough",
  "r-flooring": "dryin",
  "r-finish": "punch",
  "r-exit": "punch",
};
const interior = ["r-walls", "r-kitchen", "r-bath", "r-flooring", "r-finish"];

export function copilotContext(track: Track, id: string, items: Items) {
  const rehab = track === "rehab";
  const phases = rehab ? REHAB_PHASES : PHASES;
  const phase = phases.find((p) => p.id === id);
  if (!phase) throw Error("Unknown phase");
  const checked = (key: string) => items[key] === "1";
  const number = (key: string) => {
    const raw = items[key]?.trim();
    return raw && Number.isFinite(Number(raw)) ? Number(raw) : undefined;
  };
  const target = items["mp:state"]?.trim() || "";
  const state = /^(ga|georgia)$/i.test(target)
    ? "Georgia"
    : /^(al|alabama)$/i.test(target)
      ? "Alabama"
      : !target || /^(undecided|unset|unsure|tbd|unknown)/i.test(target)
        ? null
        : "Other";
  const call = items[`decision:${id}`];
  const decision = call === "diy" || call === "hybrid" || call === "sub" ? call : null;
  const groups = rehab
    ? [id === "r-scope" ? "r-walk" : "r-sequence", "r-bids"]
    : id === "gc"
      ? ["licensing", "contracts", "subs"]
      : [decision === "sub" ? "subs" : "estimating"];
  if (rehab && decision === "sub") groups.reverse();
  const checklist = (rehab ? REHAB_CHECKLISTS : GC_CHECKLISTS)
    .filter((g) => groups.includes(g.id))
    .sort((a, b) => groups.indexOf(a.id) - groups.indexOf(b.id))
    .flatMap((g) =>
      g.items
        .filter((i) => g.id !== "r-sequence" || i.id === sequenceFocus[id])
        .map((i) => ({
          label: i.label,
          done: checked(`gc:${g.id}:${i.id}`),
          key: g.id + ":" + i.id,
        })),
    );
  const roster = (trades[id] ?? []).map((trade) => ({
    trade,
    filled: ["primary", "backup", "emergency"].filter((role) => items[`mp:sub:${trade}:${role}:name`]?.trim())
      .length,
  }));
  const missed = items[`quiz-misses:${id}`]?.split(",");
  const gates = (phaseId: string) =>
    phases
      .find((p) => p.id === phaseId)!
      .inspection.map((label, i) => ({ label, done: checked(`gate:${phaseId}:${i}`) }));
  const previous = phases[phases.indexOf(phase) - 1];
  const prefix = rehab ? "est:" : "budget:";
  const numbers: Record<string, number> = {};
  const fields = rehab ? ["arv", "arv-pct", "closing-holding", "asking"] : ["sqft", "rate", "land", "soft"];
  for (const field of [...fields, "contingency"]) {
    const value = number(prefix + field);
    if (value !== undefined) numbers[field] = value;
  }
  const lines = rehab
    ? REHAB_COMPONENTS.map((c) => {
        const v = items[`est:verdict:${c.id}`];
        return {
          label: c.label,
          module: c.moduleId,
          verdict: v === "repair" || v === "replace" || v === "leave" ? v : null,
          range: c.range,
          qty: number("est:qty:" + c.id),
          price: number("est:unit:" + c.id),
        };
      })
    : [];
  const split = rehab ? [] : BUDGET_SPLIT.map((s) => ({ ...s, entered: number("budget:pct:" + s.id) }));
  return {
    track,
    id,
    title: phase.title,
    state,
    decision,
    roster,
    checklist,
    binders: [1, 2].map((n) => records.filter((r) => checked(`mp:binder:${n}:${r}`)).length),
    lessons: phase.lessons.map((l) => ({
      id: l.id,
      title: l.title,
      points: l.takeaways,
      done: checked("lesson:" + l.id),
    })),
    weak: phase.quiz.filter((_, i) => missed?.includes(String(i))).map((q) => q.q),
    sequence: phase.sequence.map((s) => s.step),
    mistakes: phase.mistakes,
    gates: gates(id),
    prerequisite:
      !rehab && previous && id !== "gc" && gates(previous.id).some((g) => !g.done) ? previous.title : null,
    dryInOpen: rehab ? !checked("gc:r-sequence:dryin") : gates("envelope").some((g) => !g.done),
    numbers,
    lines,
    split,
  };
}
export type Pack = ReturnType<typeof copilotContext>;

// Rehab teaches local quotes. Only compare against a range when supplied by curriculum data.
export function priceFlag(line: { label: string; price?: number; range?: readonly [number, number] }) {
  if (!line.price || line.price < 0) return line.label + " needs a positive unit price.";
  if (line.range && (line.price < line.range[0] || line.price > line.range[1]))
    return line.label + " is outside the lesson’s unit range. Check the quote and units.";
}

export function flags(p: Pack) {
  const result: string[] = [];
  const open = p.gates.filter((g) => !g.done);
  if (open.length) result.push(`${open.length} inspection checks open · ${open[0]!.label}`);
  if (p.prerequisite)
    result.push(`Earlier checks still open in ${p.prerequisite}. Confirm before moving on.`);
  const gap = p.checklist.find((c) => !c.done);
  if (gap) result.push("Playbook unchecked · " + gap.label);
  if (p.decision === "sub" || p.decision === "hybrid") {
    for (const r of p.roster.filter((r) => r.filled < 3))
      result.push(`My Path · ${r.trade.replaceAll("-", " ")} roster ${r.filled}/3 filled.`);
  }
  if (["gc", "handover", "r-exit"].includes(p.id) && p.binders.some((n) => n < records.length))
    result.push(`My Path · binder records checked ${p.binders.join("/6 and ")}/6.`);
  if (!p.state)
    result.push("Target state unset in My Path. Permit and licensing requirements vary by state.");
  else if (p.state === "Other")
    result.push("Verify permits and licensing with your local authority and state board.");
  else
    result.push(
      p.state === "Georgia"
        ? "My Path · verify licensing with the Georgia State Licensing Board."
        : "My Path · verify residential licensing with the Alabama Home Builders Licensure Board.",
    );
  for (const q of p.weak) result.push("Quiz review · " + q);
  const { numbers: n, lines, split } = p;
  const entered =
    Object.keys(n).length ||
    split.some((s) => s.entered !== undefined) ||
    lines.some((l) => l.qty !== undefined || l.price !== undefined);
  const active = lines
    .filter((l) => l.verdict === "repair" || l.verdict === "replace")
    .sort((a, b) => Number(b.module === p.id) - Number(a.module === p.id));
  const pricing =
    active.some((l) => interior.includes(l.module) && l.price !== undefined) ||
    split.some((s) => s.id === "finishes" && s.entered !== undefined);
  if (p.dryInOpen && (pricing || interior.includes(p.id) || p.id === "finishes"))
    result.push("Dry-in is unchecked. Verify the envelope before interior work.");
  if (!entered && !active.length) return result;
  if (n.contingency === undefined) result.push("Confirm contingency. The worksheet defaults to 10%.");
  else if (n.contingency <= 0) result.push("No positive contingency in the worksheet.");
  if (p.track === "new") {
    if ((n.sqft ?? 0) <= 0 || (n.rate ?? 0) <= 0)
      result.push("Check square footage and cost per square foot.");
    if ((n.soft ?? 0) <= 0) result.push("Review missing or zero soft costs.");
    for (const s of split)
      if (s.entered !== undefined && s.entered < s.pct)
        result.push(`${s.label} · ${s.entered}% is below the sample ${s.pct}%. Verify against bids.`);
    const total = split.reduce((sum, s) => sum + (s.entered ?? s.pct), 0);
    if (Math.abs(total - 100) > 0.001)
      result.push(`Budget split totals ${+total.toFixed(2)}%. Reconcile to 100%.`);
  } else {
    const pending = lines.filter((l) => !l.verdict);
    if (pending.length)
      result.push(
        `${pending.length} components without an explicit verdict, including ${pending[0]!.label}.`,
      );
    for (const l of active) {
      if ((l.qty ?? 0) <= 0) result.push(l.label + " needs a positive quantity.");
      const issue = priceFlag(l);
      if (issue) result.push(issue);
    }
  }
  return result;
}

function terms(text: string) {
  const stop = new Set(
    "check checking during under over more about after before being from have here into just that them then they this what when where which will with your should would could does need".split(
      " ",
    ),
  );
  return new Set(
    (text.toLowerCase().match(/[a-z]{4,}/g) ?? [])
      .filter((w) => !stop.has(w))
      .map((w) => w.replace(/(ing|s)$/, "")),
  );
}
function overlap(text: string, keywords: Set<string>) {
  return [...terms(text)].filter((t) => keywords.has(t)).length;
}

export function briefing(p: Pack, input = "") {
  const query = terms(input);
  const gates = p.gates.filter((g) => !g.done);
  const risks = terms(p.mistakes.join(" "));
  const checks = terms(gates.map((g) => g.label).join(" "));
  const first = terms(gates[0]?.label ?? "");
  const weak = terms(p.weak.join(" "));
  const closed = terms(
    p.gates
      .filter((g) => g.done)
      .map((g) => g.label)
      .join(" "),
  );
  const lessons = p.lessons.some((l) => !l.done) ? p.lessons.filter((l) => !l.done) : p.lessons;
  const candidates = lessons
    .flatMap((l) =>
      l.points.map((text) => ({
        lesson: l.id,
        title: l.title,
        text,
        score:
          20 * overlap(text, query) +
          8 * overlap(text, weak) +
          3 * overlap(text, checks) +
          4 * overlap(text, first) +
          overlap(text, risks) -
          6 * overlap(text, closed),
      })),
    )
    .sort((a, b) => b.score - a.score);
  const closest = p.lessons
    .map((l) => ({ id: l.id, title: l.title, score: overlap([l.title, ...l.points].join(" "), query) }))
    .sort((a, b) => b.score - a.score)[0]!;
  // No free-form Q&A. A keyword match can locate reading, never verify an answer.
  const unsupported =
    input.trim() &&
    (!closest.score ||
      /\?|^\s*(what|when|where|why|who|which|how|is|are|can|do|should|does|will|must|may)\b/i.test(input));
  const gap = p.checklist.find((c) => !c.done);
  const next = p.lessons.find((l) => l.id === candidates[0]?.lesson && !l.done);
  const action = p.weak.length
    ? "Revisit the missed quiz topics and retake this phase check."
    : gates.length && (input.trim() || !next)
      ? "Verify the first unchecked inspection gate with your inspector."
      : next
        ? `Open “${next.title}” and check its takeaways against your site.`
        : gap
          ? `Review “${gap.label}” in the Playbook.`
          : "Record your fieldwork findings in the phase notes.";
  return {
    candidates,
    flags: flags(p),
    action,
    closest: unsupported ? closest : null,
    review: p.lessons.every((l) => l.done),
  };
}
