import { useState } from "react";
import { HardHat } from "lucide-react";
import { briefing, copilotContext } from "./copilotContext";

const enabled = import.meta.env.VITE_GC_COPILOT === "1";
type Ranking = { order: number[]; visible: boolean };
const cache = new Map<string, Ranking>();

async function thumbnail(file: File) {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 640 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.75);
  } finally {
    bitmap.close();
  }
}

async function rank(
  context: ReturnType<typeof briefing> & { input: string; pack: ReturnType<typeof copilotContext> },
  file: File | null,
) {
  const payload = JSON.stringify({ context, photo: file ? await thumbnail(file) : null });
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(payload));
  const key = Array.from(new Uint8Array(hash)).join("-");
  const hit = cache.get(key);
  if (hit) return hit;
  const response = await fetch("/api/copilot", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    signal: AbortSignal.timeout(13000),
  });
  if (response.status !== 200) return null;
  const { order, visible } = await response.json();
  if (
    !Array.isArray(order) ||
    order.length !== 3 ||
    new Set(order).size !== 3 ||
    !order.every((i) => Number.isInteger(i) && context.candidates[i]) ||
    typeof visible !== "boolean"
  )
    return null;
  const result = { order, visible };
  if (cache.size >= 32) cache.delete(cache.keys().next().value!);
  cache.set(key, result);
  return result;
}

type Props = {
  id: string;
  track: "new" | "rehab";
  items: Record<string, string>;
  open: (id: string) => void;
};

export function Copilot({ id, track, items, open }: Props) {
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [online, setOnline] = useState(false);
  const [busy, setBusy] = useState(false);
  const [shown, show] = useState(false);
  const [ranked, setRanked] = useState<{ key: string; result: Ranking } | null>(null);
  const pack = copilotContext(track, id, items);
  const brief = briefing(pack, input);
  const key = JSON.stringify([pack, input]);
  const ranking = ranked?.key === key ? ranked.result : null;
  function reset() {
    show(false);
    setRanked(null);
  }
  async function run() {
    show(true);
    if (!enabled || !online) return;
    setBusy(true);
    try {
      const result = await rank({ ...brief, pack, input }, file);
      setRanked(result ? { key, result } : null);
    } catch {
      setRanked(null);
    } finally {
      setBusy(false);
    }
  }
  function link(id: string, title: string) {
    return (
      <a
        className="block py-1 font-semibold text-[var(--accent)] underline underline-offset-4"
        href={"#lesson-" + id}
        onClick={(e) => {
          e.preventDefault();
          open(id);
          requestAnimationFrame(() => {
            const target = document.getElementById("lesson-" + id);
            target?.scrollIntoView({ block: "start" });
            target?.querySelector("button")?.focus({ preventScroll: true });
          });
        }}
      >
        {title} →
      </a>
    );
  }

  return (
    <section
      aria-label="GC Copilot"
      className="mt-5 rounded-2xl bg-[var(--surface)] p-4 text-sm leading-relaxed ring-1 ring-[var(--border)] min-[720px]:p-6"
    >
      <h2 className="font-display flex items-center gap-2 text-lg font-extrabold">
        <HardHat aria-hidden className="text-[var(--accent)]" /> GC Copilot
      </h2>
      <fieldset disabled={busy} className="mt-3 min-w-0 space-y-3">
        <label className="block">
          Where are you in the work? (optional)
          <input
            value={input}
            maxLength={400}
            placeholder="Describe today’s work or a concern"
            className="mt-1 block w-full rounded-xl bg-[var(--surface2)] p-3 text-base"
            onChange={(e) => {
              reset();
              setInput(e.target.value);
            }}
          />
        </label>
        {enabled && (
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-1"
              checked={online}
              onChange={(e) => {
                reset();
                setOnline(e.target.checked);
                setFile(null);
              }}
            />
            Use AI to prioritize. Sends this description, phase progress, worksheet figures and optional photo
            to OpenAI. Leave out personal details.
          </label>
        )}
        {online && (
          <label className="block">
            Site photo (optional)
            <input
              className="mt-1 block w-full"
              type="file"
              accept="image/*"
              onChange={(e) => {
                reset();
                setFile(e.target.files?.[0] ?? null);
              }}
            />
          </label>
        )}
        <button
          type="button"
          className="blueprint-grid w-full rounded-xl px-4 py-3 font-bold text-white min-[720px]:w-auto"
          onClick={run}
        >
          {busy ? "Prioritizing…" : "What am I about to miss?"}
        </button>
      </fieldset>
      <div aria-live="polite">
        {shown && (
          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <p className="font-mono2 text-xs font-semibold uppercase tracking-wider text-[var(--dim)]">
              {ranking ? "AI-ranked" : "Local briefing"} ·{" "}
              {brief.review ? "Field review · lessons complete" : "Three things to check"}
            </p>
            {file && !busy && (
              <p>
                {!ranking
                  ? "Photo not assessed."
                  : ranking.visible
                    ? "The photo looks relevant to these topics. I can’t verify details or hidden work from this angle."
                    : "I can’t identify relevant work from this angle."}
              </p>
            )}
            {brief.closest && (
              <div className="mt-3">
                An exact answer isn’t covered by this briefing. Closest lesson in this phase:
                {link(brief.closest.id, brief.closest.title)}
              </div>
            )}
            <ol className="mt-3 list-decimal space-y-2 pl-5 marker:font-bold">
              {(ranking?.order ?? [0, 1, 2]).map((i) => {
                const c = brief.candidates[i]!;
                return (
                  <li key={i}>
                    {c.text}
                    {link(c.lesson, c.title)}
                  </li>
                );
              })}
            </ol>
            <h3 className="font-display mt-3 font-bold">Saved progress & worksheet checks</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {brief.flags.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl bg-[var(--surface2)] p-3">
              <strong>Next action · </strong>
              {brief.action}
            </p>
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-[var(--dim)]">
        Learning aid — verify against local code and your inspector. Get licensed professional review for
        structural, load-bearing, electrical or gas work.
      </p>
    </section>
  );
}
