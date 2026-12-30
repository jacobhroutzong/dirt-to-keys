import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
Compass,
ArrowLeft,
ArrowRight,
BookOpen,
Calculator,
Check,
ChevronDown,
ClipboardCheck,
Hammer,
HardHat,
Library,
Map as MapIcon,
NotebookPen,
RotateCcw,
ShieldCheck,
TriangleAlert,
Trophy,
Wrench,
} from "lucide-react";
import { Copilot } from "./Copilot";
import { api } from "./api";
import { MyPath } from "./MyPath";
import {
BUDGET_SPLIT,
GC_CHECKLISTS,
PHASES,
RESOURCES,
type Phase,
} from "./curriculum";
import heroImg from "./assets/hero.jpg";
import demoHeroImg from "./assets/rehab-demo.jpg";
import { REHAB_CHECKLISTS, REHAB_COMPONENTS, REHAB_PHASES } from "./rehab";

// The Space bundle emits image paths relative to the JS module in assets/.
function assetUrl(src: string) {
  return new URL(src, import.meta.url).href;
}

type Tab = "roadmap" | "playbook" | "library";
type Track = "new" | "rehab" | "path";
type Items = Record<string, string>;

function lessonDone(items: Items, id: string) {
  return items[`lesson:${id}`] === "1";
}
function phaseLessonsDone(items: Items, phase: Phase) {
  return phase.lessons.filter((l) => lessonDone(items, l.id)).length;
}
function quizBest(items: Items, phaseId: string): { score: number; total: number } | null {
  const raw = items[`quiz:${phaseId}`];
  if (!raw) return null;
  const [s = "0", t = "0"] = raw.split("/");
  return { score: Number(s) || 0, total: Number(t) || 0 };
}
function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function App() {
  const queryClient = useQueryClient();
  const state = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const items: Items = state.data?.items ?? {};

  const [tab, setTab] = useState<Tab>("roadmap");
  const [trackChoice, setTrackChoice] = useState<Track | null>(null);
  const track: Track = trackChoice ?? (items["ui:track"] === "rehab" ? "rehab" : items["ui:track"] === "path" ? "path" : "new");
  const phases = track === "rehab" ? REHAB_PHASES : PHASES;
  const [openPhaseId, setOpenPhaseId] = useState<string | null>(null);
  const [openLessonId, setOpenLessonId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });
  const setItem = useMutation({
    mutationFn: (args: { key: string; value: string }) => api.setItem(args),
    onError: () => setNotice("Couldn't save that change — check your connection and try again."),
    onSettled: invalidate,
  });
  const deleteItem = useMutation({
    mutationFn: (key: string) => api.deleteItem({ key }),
    onError: () => setNotice("Couldn't save that change — check your connection and try again."),
    onSettled: invalidate,
  });
  const set = (key: string, value: string) => {
    setNotice("");
    // Optimistic local update so taps feel instant.
    queryClient.setQueryData<{ items: Items }>(["state"], (old) => ({
      items: { ...(old?.items ?? {}), [key]: value },
    }));
    setItem.mutate({ key, value });
  };
  const clear = (key: string) => {
    setNotice("");
    queryClient.setQueryData<{ items: Items }>(["state"], (old) => {
      const next = { ...(old?.items ?? {}) };
      delete next[key];
      return { items: next };
    });
    deleteItem.mutate(key);
  };
  const toggle = (key: string, on: boolean) => (on ? set(key, "1") : clear(key));

  const totalLessons = phases.reduce((n, p) => n + p.lessons.length, 0);
  const lessonsDone = phases.reduce((n, p) => n + phaseLessonsDone(items, p), 0);
  const quizzesPassed = phases.filter((p) => {
    const b = quizBest(items, p.id);
    return b !== null && b.total > 0 && b.score / b.total >= 2 / 3;
  }).length;
  const pct = Math.round((lessonsDone / totalLessons) * 70 + (quizzesPassed / phases.length) * 30);

  const nextUp = (() => {
    for (const phase of phases) {
      const lesson = phase.lessons.find((l) => !lessonDone(items, l.id));
      if (lesson) return { phase, lesson };
    }
    return null;
  })();

  const openPhase = phases.find((p) => p.id === openPhaseId) ?? null;

  const switchTrack = (t: Track) => {
    setTrackChoice(t);
    setOpenPhaseId(null);
    setOpenLessonId(null);
    setTab("roadmap");
    set("ui:track", t);
    window.scrollTo({ top: 0 });
  };

  const goPhase = (phaseId: string, lessonId?: string) => {
    setOpenPhaseId(phaseId);
    setOpenLessonId(lessonId ?? null);
    setTab("roadmap");
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="blueprint-grid sticky top-0 z-40 pt-safe text-white shadow-md">
        <div className="mx-auto max-w-5xl px-3 pt-3">
          <div
            className="flex rounded-2xl bg-white/10 p-1 ring-1 ring-white/20"
            role="group"
            aria-label="Choose track: new construction, rehab, or my path"
          >
            {(
              [
                { id: "new", label: "New Build", icon: HardHat },
                { id: "rehab", label: "Rehab", icon: Hammer },
                { id: "path", label: "My Path", icon: Compass },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={track === t.id}
                onClick={() => switchTrack(t.id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 font-display whitespace-nowrap text-sm font-extrabold min-[420px]:text-[15px] transition-colors ${
                  track === t.id ? "bg-[var(--accent)] text-white shadow" : "text-sky-100 hover:bg-white/10"
                }`}
              >
                <t.icon size={17} aria-hidden /> {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
          <div className="font-mono2 text-sm font-semibold tracking-widest">
            <img src="/icons/icon.svg" width="28" height="28" alt="" className="inline-block rounded-md" /> Build
            <span className="ml-2 hidden text-xs font-medium tracking-normal text-sky-300 min-[560px]:inline">
              {track === "rehab" ? "rehab track" : track === "path" ? "personal guide" : "new-build track"}
            </span>
          </div>
          <div className="font-mono2 text-xs text-sky-200">
            {track === "path" ? "guide" : `${pct}% · ${lessonsDone}/${totalLessons} lessons`}
          </div>
        </div>
        <nav aria-label="Main" className="mx-auto flex max-w-5xl gap-1 px-3 pb-2">
          {(
            [
              { id: "roadmap", label: track === "rehab" ? "Rehab Roadmap" : track === "path" ? "Personal Guide" : "Build Roadmap", icon: MapIcon },
              { id: "playbook", label: track === "rehab" ? "Estimator" : track === "path" ? "Sub Roster" : "GC Playbook", icon: track === "rehab" ? Calculator : HardHat },
              { id: "library", label: "S-Tier Library", icon: Library },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => {
                setTab(id);
                if (id !== "roadmap") setOpenPhaseId(null);
                window.scrollTo({ top: 0 });
              }}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold transition-colors ${
                tab === id ? "bg-[var(--accent)] text-white" : "bg-white/10 text-sky-100 hover:bg-white/20"
              }`}
            >
              <Icon size={17} aria-hidden /> <span className="hidden min-[420px]:inline">{label}</span>
              <span className="min-[420px]:hidden">{label.split(" ")[0]}</span>
            </button>
          ))}
        </nav>
      </header>

      {notice && (
        <p role="status" className="mx-auto mt-3 max-w-5xl px-4 text-sm font-medium text-[var(--bad)]">
          {notice}
        </p>
      )}

      {state.isPending ? (
        <p className="px-4 py-16 text-center text-[var(--dim)]">Loading your build…</p>
      ) : state.isError ? (
        <div className="mx-auto max-w-xl px-4 py-16 text-center">
          <p className="font-semibold">Couldn't load your saved progress.</p>
          <button
            type="button"
            onClick={() => state.refetch()}
            className="mt-4 rounded-lg bg-[var(--accent)] px-5 py-2.5 font-semibold text-white"
          >
            Try again
          </button>
        </div>
      ) : openPhase ? (
        <PhaseDetail
          key={openPhase.id}
          phases={phases}
          phase={openPhase}
          items={items}
          initialLessonId={openLessonId}
          onBack={() => setOpenPhaseId(null)}
          onOpenPhase={goPhase}
          set={set}
          clear={clear}
          toggle={toggle}
        />
      ) : track === "path" && tab !== "library" ? (
        <MyPath
          key={tab}
          items={items}
          set={set}
          toggle={toggle}
          anchor={tab === "playbook" ? "mp-roster" : undefined}
          onJump={(course: "new" | "rehab", phaseId: string) => {
            switchTrack(course);
            goPhase(phaseId);
          }}
          onEstimator={() => {
            switchTrack("rehab");
            setTab("playbook");
          }}
        />
      ) : tab === "roadmap" ? (
        <Roadmap
          track={track}
          phases={phases}
          items={items}
          pct={pct}
          lessonsDone={lessonsDone}
          totalLessons={totalLessons}
          quizzesPassed={quizzesPassed}
          nextUp={nextUp}
          onOpenPhase={goPhase}
        />
      ) : tab === "playbook" ? (
        track === "rehab" ? (
          <RehabPlaybook items={items} set={set} toggle={toggle} onOpenPhase={goPhase} />
        ) : (
          <Playbook items={items} set={set} toggle={toggle} onOpenPhase={goPhase} />
        )
      ) : (
        <LibraryView track={track} items={items} set={set} clear={clear} />
      )}

      <footer className="mx-auto max-w-5xl px-4 pb-10 pt-2 text-center text-xs text-[var(--dim)]">
        Codes, permits, and licensing are jurisdiction-specific — always verify with your local
        building department and licensing board before building.
      </footer>
    </div>
  );
}

/* ---------------- Roadmap ---------------- */

function Roadmap({
  track,
  phases,
  items,
  pct,
  lessonsDone,
  totalLessons,
  quizzesPassed,
  nextUp,
  onOpenPhase,
}: {
  track: Track;
  phases: Phase[];
  items: Items;
  pct: number;
  lessonsDone: number;
  totalLessons: number;
  quizzesPassed: number;
  nextUp: { phase: Phase; lesson: Phase["lessons"][number] } | null;
  onOpenPhase: (phaseId: string, lessonId?: string) => void;
}) {
  const rehab = track === "rehab";
  return (
    <main className="mx-auto max-w-5xl pb-8">
      <section className="relative overflow-hidden">
        <img
          src={assetUrl(rehab ? demoHeroImg : heroImg)}
          alt={
            rehab
              ? "Worker gutting a room down to the studs during a renovation"
              : "Aerial view of a house mid-framing, roof structure taking shape"
          }
          className="h-[580px] w-full object-cover min-[720px]:h-[440px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061626]/95 via-[#061626]/70 to-[#061626]/20" />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-5 text-white min-[720px]:px-8">
          <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--lumber)]">
            {rehab
              ? "25 COMPONENTS → SCOPE → ESTIMATE → REHAB → REFINANCE"
              : "FOUNDATION POUR → FINAL WALKTHROUGH → YOUR OWN GC LICENSE"}
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-[34px] font-black leading-[1.05] min-[720px]:text-5xl">
            {rehab ? "Learn to rehab a house, component by component." : "Learn to build a house from the ground up."}
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-sky-100">
            {rehab
              ? "Fifteen modules covering all 25 renovation components from The Book on Estimating Rehab Costs — how to scope and price each part of the house with your own local numbers, then how to rehab it yourself or subcontract it knowingly. Built for BRRRR: estimate tight, rehab right, refinance boring."
              : "Twelve phases in true construction order — what happens, why it matters, what the inspector checks, and what to DIY vs. subcontract. Built for the long game: past BRRRR, to running the whole build yourself."}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {nextUp ? (
              <button
                type="button"
                onClick={() => onOpenPhase(nextUp.phase.id, nextUp.lesson.id)}
                className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 font-display text-base font-bold text-white shadow-lg"
              >
                {lessonsDone === 0 ? (rehab ? "Start Module 1" : "Start Phase 1") : "Continue where you left off"}
                <ArrowRight size={19} aria-hidden />
              </button>
            ) : (
              <p className="flex items-center gap-2 rounded-xl bg-[var(--good)] px-5 py-3 font-display font-bold text-white">
                <Trophy size={19} aria-hidden /> Every lesson complete. Time to build.
              </p>
            )}
            <div className="font-mono2 text-sm text-sky-100">
              {pct}% · {lessonsDone}/{totalLessons} lessons · {quizzesPassed}/{phases.length}{" "}
              {rehab ? "module" : "phase"} quizzes passed
            </div>
          </div>
          <div
            className="mt-4 h-2 max-w-xl overflow-hidden rounded-full bg-white/25"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Course progress"
          >
            <div className="h-full rounded-full bg-[var(--accent)] transition-all" style={{ width: `${pct}%` }} />
          </div>
          {nextUp && lessonsDone > 0 && (
            <p className="mt-2 text-sm text-sky-200">
              Up next: {nextUp.phase.code} {nextUp.phase.title} — “{nextUp.lesson.title}”
            </p>
          )}
        </div>
      </section>

      <section
        aria-label={rehab ? "The fifteen rehab modules" : "The twelve build phases"}
        className="px-4 pt-6 min-[720px]:px-8"
      >
        <h2 className="font-display text-2xl font-extrabold">{rehab ? "The rehab, in order" : "The build, in order"}</h2>
        <p className="mt-1 max-w-2xl text-sm text-[var(--dim)]">
          {rehab
            ? "Scope and estimate first, dry-in and rough systems next, finishes last — the order work actually happens on a rehab. Each module teaches how to price its components and how to do or sub the work."
            : "Each phase gates the next — you can't frame before the foundation cures, or drywall before rough inspections pass. Study them in sequence; revisit any phase anytime."}
        </p>
        <ol className="mt-5 grid gap-4 min-[720px]:grid-cols-2">
          {phases.map((phase, i) => {
            const done = phaseLessonsDone(items, phase);
            const best = quizBest(items, phase.id);
            const passed = best !== null && best.total > 0 && best.score / best.total >= 2 / 3;
            const decision = items[`decision:${phase.id}`];
            return (
              <li key={phase.id} className="rise" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                <button
                  type="button"
                  onClick={() => onOpenPhase(phase.id)}
                  className="group block w-full overflow-hidden rounded-2xl bg-[var(--surface)] text-left shadow-sm ring-1 ring-[var(--border)] transition-shadow hover:shadow-md"
                  aria-label={`Open ${phase.code} ${phase.title}`}
                >
                  <span className="relative block">
                    <img src={assetUrl(phase.img)} alt={phase.alt} className="h-40 w-full object-cover" loading="lazy" />
                    <span className="font-mono2 absolute left-3 top-3 rounded-md bg-[#061626]/85 px-2 py-1 text-xs font-semibold tracking-widest text-white">
                      {phase.code}
                    </span>
                    {passed && (
                      <span className="absolute right-3 top-3 flex items-center gap-1 rounded-md bg-[var(--good)] px-2 py-1 text-xs font-bold text-white">
                        <Check size={13} aria-hidden /> Quiz {best.score}/{best.total}
                      </span>
                    )}
                  </span>
                  <span className="block p-4">
                    <span className="font-display block text-lg font-bold leading-snug">{phase.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[var(--dim)]">{phase.tagline}</span>
                    {phase.components && (
                      <span className="font-mono2 mt-1.5 block text-xs text-[var(--dim)]">{phase.components}</span>
                    )}
                    <span className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="rounded-full bg-[var(--surface2)] px-2.5 py-1">{phase.diy.verdict}</span>
                      {decision && (
                        <span className="rounded-full bg-[var(--lumber)]/30 px-2.5 py-1">
                          Your call: {decision === "diy" ? "DIY" : decision === "hybrid" ? "Hybrid" : "Sub it"}
                        </span>
                      )}
                      <span className="font-mono2 ml-auto text-[var(--dim)]">
                        {done}/{phase.lessons.length} lessons
                      </span>
                    </span>
                    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[var(--surface2)]">
                      <span
                        className="block h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${(done / phase.lessons.length) * 100}%` }}
                      />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}

/* ---------------- Phase detail ---------------- */

function PhaseDetail({
  phases,
  phase,
  items,
  initialLessonId,
  onBack,
  onOpenPhase,
  set,
  clear,
  toggle,
}: {
  phases: Phase[];
  phase: Phase;
  items: Items;
  initialLessonId: string | null;
  onBack: () => void;
  onOpenPhase: (phaseId: string, lessonId?: string) => void;
  set: (key: string, value: string) => void;
  clear: (key: string) => void;
  toggle: (key: string, on: boolean) => void;
}) {
  const idx = phases.findIndex((p) => p.id === phase.id);
  const nextPhase = phases[idx + 1];
  const done = phaseLessonsDone(items, phase);
  const [expanded, setExpanded] = useState<string | null>(
    initialLessonId ?? phase.lessons.find((l) => !lessonDone(items, l.id))?.id ?? null,
  );
  const decision = items[`decision:${phase.id}`] ?? "";

  return (
    <main className="mx-auto max-w-5xl pb-10">
      <div className="relative">
        <img src={assetUrl(phase.img)} alt={phase.alt} className="h-64 w-full object-cover min-[720px]:h-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061626]/95 via-[#061626]/55 to-[#061626]/25" />
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 top-4 flex items-center gap-1.5 rounded-lg bg-[#061626]/80 px-3 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} aria-hidden /> Roadmap
        </button>
        <div className="absolute inset-x-0 bottom-0 px-4 pb-4 text-white min-[720px]:px-8">
          <p className="font-mono2 text-xs font-semibold tracking-[0.25em] text-[var(--lumber)]">
            {phase.code} · {phase.window.toUpperCase()}
            {phase.components ? ` · ${phase.components.toUpperCase()}` : ""}
          </p>
          <h1 className="font-display mt-1 text-3xl font-black leading-tight min-[720px]:text-4xl">{phase.title}</h1>
          <p className="mt-1 max-w-2xl text-[15px] text-sky-100">{phase.tagline}</p>
        </div>
      </div>

      <div className="px-4 min-[720px]:px-8">
        <p className="mt-5 max-w-3xl leading-relaxed">{phase.overview}</p>

        <Copilot id={phase.id} track={phase.code.startsWith("RH") ? "rehab" : "new"} items={items} open={setExpanded} />

        {phase.estimate && (
          <section className="blueprint-grid mt-5 rounded-2xl p-5 text-white" aria-label="How to estimate this">
            <h2 className="font-display flex items-center gap-2 text-lg font-extrabold">
              <Calculator size={19} className="text-[var(--lumber)]" aria-hidden /> How to estimate this
            </h2>
            <dl className="mt-3 grid gap-3 text-sm leading-relaxed min-[720px]:grid-cols-2">
              <div>
                <dt className="font-mono2 text-xs font-semibold tracking-[0.18em] text-[var(--lumber)]">PRICE IT BY</dt>
                <dd className="mt-1 text-sky-50">{phase.estimate.unit}</dd>
              </div>
              <div>
                <dt className="font-mono2 text-xs font-semibold tracking-[0.18em] text-[var(--lumber)]">MEASURE / INSPECT</dt>
                <dd className="mt-1 text-sky-50">{phase.estimate.measure}</dd>
              </div>
            </dl>
            <p className="font-mono2 mt-4 text-xs font-semibold tracking-[0.18em] text-[var(--lumber)]">
              WHAT DRIVES THE NUMBER
            </p>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-sky-50">
              {phase.estimate.drivers.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl bg-white/10 p-3.5 text-sm leading-relaxed">
              <strong>Build your number:</strong> {phase.estimate.buildYourNumber}
            </p>
          </section>
        )}

        <h2 className="font-display mt-8 flex items-center gap-2 text-xl font-extrabold">
          <Hammer size={20} className="text-[var(--accent)]" aria-hidden /> How this phase unfolds
        </h2>
        <ol className="mt-4 space-y-0">
          {phase.sequence.map((s, i) => (
            <li key={s.step} className="relative flex gap-4 pb-5 last:pb-0">
              {i < phase.sequence.length - 1 && (
                <span className="absolute left-[15px] top-9 h-[calc(100%-28px)] w-0.5 bg-[var(--border)]" aria-hidden />
              )}
              <span className="font-mono2 z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--blueprint)] text-sm font-semibold text-white">
                {i + 1}
              </span>
              <span>
                <span className="font-display block font-bold">{s.step}</span>
                <span className="mt-0.5 block max-w-3xl text-sm leading-relaxed text-[var(--dim)]">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>

        <h2 className="font-display mt-10 flex items-center gap-2 text-xl font-extrabold">
          <BookOpen size={20} className="text-[var(--accent)]" aria-hidden /> Lessons
          <span className="font-mono2 text-sm font-medium text-[var(--dim)]">
            {done}/{phase.lessons.length} done
          </span>
        </h2>
        <div className="mt-4 space-y-3">
          {phase.lessons.map((lesson) => {
            const isDone = lessonDone(items, lesson.id);
            const isOpen = expanded === lesson.id;
            return (
              <section
                key={lesson.id}
                id={`lesson-${lesson.id}`}
                style={{ scrollMarginTop: "9rem" }}
                className="overflow-hidden rounded-2xl bg-[var(--surface)] ring-1 ring-[var(--border)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : lesson.id)}
                  className="flex w-full items-center gap-3 p-4 text-left"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      isDone ? "bg-[var(--good)] text-white" : "bg-[var(--surface2)] text-[var(--dim)]"
                    }`}
                  >
                    {isDone ? <Check size={16} aria-hidden /> : <BookOpen size={15} aria-hidden />}
                  </span>
                  <span className="flex-1">
                    <span className="font-display block font-bold leading-snug">{lesson.title}</span>
                    <span className="text-xs text-[var(--dim)]">{lesson.mins} min read</span>
                  </span>
                  <ChevronDown
                    size={19}
                    aria-hidden
                    className={`shrink-0 text-[var(--dim)] transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--border)] px-4 py-4">
                    {lesson.body.map((para, i) => (
                      <p key={i} className="mb-3 max-w-3xl leading-relaxed last:mb-0">
                        {para}
                      </p>
                    ))}
                    <div className="blueprint-grid mt-4 rounded-xl p-4 text-white">
                      <p className="font-mono2 text-xs font-semibold tracking-[0.2em] text-[var(--lumber)]">
                        FIELD TAKEAWAYS
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
                        {lesson.takeaways.map((t) => (
                          <li key={t} className="flex gap-2">
                            <Check size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      aria-pressed={isDone}
                      onClick={() => toggle(`lesson:${lesson.id}`, !isDone)}
                      className={`mt-4 flex items-center gap-2 rounded-xl px-5 py-3 font-display font-bold ${
                        isDone
                          ? "bg-[var(--surface2)] text-[var(--text)]"
                          : "bg-[var(--accent)] text-white"
                      }`}
                    >
                      <Check size={18} aria-hidden />
                      {isDone ? "Completed — tap to undo" : "Mark lesson complete"}
                    </button>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 min-[720px]:grid-cols-2">
          <section className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
            <h3 className="font-display flex items-center gap-2 font-extrabold">
              <ShieldCheck size={19} className="text-[var(--good)]" aria-hidden /> Inspection gates
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed">
              {phase.inspection.map((g, i) => {
                const key = `gate:${phase.id}:${i}`;
                return <li key={g}>
                  <label className="flex cursor-pointer gap-2 py-1">
                    <input type="checkbox" className="mt-1 size-4 shrink-0" checked={items[key] === "1"}
                      onChange={e => toggle(key, e.target.checked)} />
                    {g}
                  </label>
                </li>;
              })}
            </ul>
          </section>
          <section className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
            <h3 className="font-display flex items-center gap-2 font-extrabold">
              <TriangleAlert size={19} className="text-[var(--accent)]" aria-hidden /> Classic mistakes
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed">
              {phase.mistakes.map((m) => (
                <li key={m} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                  {m}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="font-display flex items-center gap-2 font-extrabold">
            <Wrench size={19} className="text-[var(--accent)]" aria-hidden /> DIY or subcontract?
          </h3>
          <p className="mt-2 text-sm leading-relaxed">
            <span className="font-display mr-2 rounded-md bg-[var(--blueprint)] px-2 py-0.5 font-bold text-white">
              {phase.diy.verdict}
            </span>
            {phase.diy.rationale}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
            <strong className="text-[var(--text)]">Learn first:</strong> {phase.diy.learnFirst}
          </p>
          <p className="mt-4 text-sm font-semibold">Your call for your build:</p>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Your DIY or subcontract decision">
            {(
              [
                { id: "diy", label: "I'll DIY this" },
                { id: "hybrid", label: "Hybrid" },
                { id: "sub", label: "Sub it out" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={decision === opt.id}
                onClick={() =>
                  decision === opt.id ? clear(`decision:${phase.id}`) : set(`decision:${phase.id}`, opt.id)
                }
                className={`rounded-xl px-4 py-2.5 text-sm font-bold ring-1 ${
                  decision === opt.id
                    ? "bg-[var(--accent)] text-white ring-[var(--accent)]"
                    : "bg-[var(--surface)] ring-[var(--border)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <h3 className="font-display font-extrabold">Trade vocabulary</h3>
          <dl className="mt-3 grid gap-x-6 gap-y-3 min-[720px]:grid-cols-2">
            {phase.terms.map((t) => (
              <div key={t.term}>
                <dt className="font-mono2 text-sm font-semibold text-[var(--blueprint)] dark:text-sky-300">{t.term}</dt>
                <dd className="text-sm leading-relaxed text-[var(--dim)]">{t.def}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="blueprint-grid mt-4 rounded-2xl p-5 text-white">
          <h3 className="font-display flex items-center gap-2 font-extrabold">
            <NotebookPen size={19} className="text-[var(--lumber)]" aria-hidden /> Fieldwork
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-sky-100">{phase.fieldwork}</p>
        </section>

        <Quiz phase={phase} items={items} set={set} />

        <NotesBox phase={phase} items={items} set={set} />

        {nextPhase && (
          <button
            type="button"
            onClick={() => onOpenPhase(nextPhase.id)}
            className="mt-8 flex w-full items-center justify-between rounded-2xl bg-[var(--blueprint)] p-5 text-left text-white"
          >
            <span>
              <span className="font-mono2 block text-xs tracking-[0.2em] text-sky-300">
                {phase.code.startsWith("RH") ? "NEXT MODULE" : "NEXT PHASE"}
              </span>
              <span className="font-display mt-1 block text-lg font-bold">
                {nextPhase.code} · {nextPhase.title}
              </span>
            </span>
            <ArrowRight size={22} aria-hidden />
          </button>
        )}
      </div>
    </main>
  );
}

function Quiz({ phase, items, set }: { phase: Phase; items: Items; set: (k: string, v: string) => void }) {
  const [answers, setAnswers] = useState<(number | null)[]>(phase.quiz.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const best = quizBest(items, phase.id);
  const attempts = Number(items[`quiz-attempts:${phase.id}`] ?? 0) || 0;
  const score = answers.filter((a, i) => a === phase.quiz[i]?.answer).length;
  const allAnswered = answers.every((a) => a !== null);

  const submit = () => {
    setSubmitted(true);
    set(`quiz-misses:${phase.id}`, phase.quiz.flatMap((q,i) => answers[i] === q.answer ? [] : [i]).join(","));
    set(`quiz-attempts:${phase.id}`, String(attempts + 1));
    if (!best || score > best.score) set(`quiz:${phase.id}`, `${score}/${phase.quiz.length}`);
  };
  const retake = () => {
    setAnswers(phase.quiz.map(() => null));
    setSubmitted(false);
  };

  return (
    <section className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]" aria-label={`${phase.title} quiz`}>
      <h3 className="font-display flex flex-wrap items-center gap-2 font-extrabold">
        <ClipboardCheck size={19} className="text-[var(--accent)]" aria-hidden /> Phase check
        {best && (
          <span className="font-mono2 text-sm font-medium text-[var(--dim)]">
            best {best.score}/{best.total} · {attempts} attempt{attempts === 1 ? "" : "s"}
          </span>
        )}
      </h3>
      <div className="mt-4 space-y-6">
        {phase.quiz.map((q, qi) => (
          <fieldset key={q.q}>
            <legend className="font-semibold leading-snug">
              {qi + 1}. {q.q}
            </legend>
            <div className="mt-2.5 space-y-2">
              {q.options.map((opt, oi) => {
                const chosen = answers[qi] === oi;
                const isCorrect = q.answer === oi;
                let cls = "ring-[var(--border)] bg-[var(--surface)]";
                if (submitted && isCorrect) cls = "ring-[var(--good)] bg-[var(--good)]/10";
                else if (submitted && chosen && !isCorrect) cls = "ring-[var(--bad)] bg-[var(--bad)]/10";
                else if (chosen) cls = "ring-[var(--accent)] bg-[var(--accent)]/10";
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={chosen}
                    disabled={submitted}
                    onClick={() =>
                      setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)))
                    }
                    className={`block w-full rounded-xl px-4 py-3 text-left text-sm font-medium ring-1 ${cls}`}
                  >
                    {opt}
                    {submitted && isCorrect && <Check size={16} className="ml-2 inline text-[var(--good)]" aria-hidden />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                <strong className={answers[qi] === q.answer ? "text-[var(--good)]" : "text-[var(--bad)]"}>
                  {answers[qi] === q.answer ? "Correct. " : "Not quite. "}
                </strong>
                {q.why}
              </p>
            )}
          </fieldset>
        ))}
      </div>
      {!submitted ? (
        <button
          type="button"
          disabled={!allAnswered}
          onClick={submit}
          className="mt-6 rounded-xl bg-[var(--accent)] px-6 py-3 font-display font-bold text-white disabled:opacity-40"
        >
          {allAnswered ? "Check my answers" : "Answer all three to check"}
        </button>
      ) : (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <p className="font-display text-lg font-extrabold">
            {score}/{phase.quiz.length}
            {score === phase.quiz.length
              ? " — inspector would sign that."
              : score >= 2
                ? " — solid. Review the miss above."
                : " — worth a re-read of the lessons."}
          </p>
          <button
            type="button"
            onClick={retake}
            className="flex items-center gap-1.5 rounded-xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
          >
            <RotateCcw size={15} aria-hidden /> Retake
          </button>
        </div>
      )}
    </section>
  );
}

function NotesBox({ phase, items, set }: { phase: Phase; items: Items; set: (k: string, v: string) => void }) {
  const saved = items[`note:${phase.id}`] ?? "";
  const [draft, setDraft] = useState(saved);
  const [savedFlag, setSavedFlag] = useState(false);
  return (
    <section className="mt-4 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
      <label htmlFor={`note-${phase.id}`} className="font-display flex items-center gap-2 font-extrabold">
        <NotebookPen size={19} className="text-[var(--accent)]" aria-hidden /> Your field notes — {phase.title}
      </label>
      <textarea
        id={`note-${phase.id}`}
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value);
          setSavedFlag(false);
        }}
        rows={4}
        maxLength={6000}
        placeholder="Questions to ask, local rules you verified, costs you heard, fieldwork results…"
        className="mt-3 w-full rounded-xl bg-[var(--bg)] p-3 text-sm leading-relaxed ring-1 ring-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
      />
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          disabled={draft === saved}
          onClick={() => {
            set(`note:${phase.id}`, draft);
            setSavedFlag(true);
          }}
          className="rounded-xl bg-[var(--blueprint)] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-40"
        >
          Save notes
        </button>
        {savedFlag && draft === saved && <span className="text-sm font-medium text-[var(--good)]">Saved.</span>}
      </div>
    </section>
  );
}

/* ---------------- GC Playbook ---------------- */

function Playbook({
  items,
  set,
  toggle,
  onOpenPhase,
}: {
  items: Items;
  set: (k: string, v: string) => void;
  toggle: (k: string, on: boolean) => void;
  onOpenPhase: (phaseId: string) => void;
}) {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-10 pt-6 min-[720px]:px-8">
      <h1 className="font-display text-3xl font-black">The GC Playbook</h1>
      <p className="mt-2 max-w-3xl leading-relaxed text-[var(--dim)]">
        The business layer on top of the build: a budget worksheet driven by your numbers, the
        checklists that keep subs and contracts clean, and your DIY-vs-sub map across all twelve
        phases.
      </p>

      <BudgetWorksheet items={items} set={set} />

      <section className="mt-8 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
        <h2 className="font-display flex items-center gap-2 text-xl font-extrabold">
          <Wrench size={20} className="text-[var(--accent)]" aria-hidden /> Your DIY vs. sub map
        </h2>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Set your call inside each phase; it collects here as your self-performance plan.
        </p>
        <ul className="mt-4 divide-y divide-[var(--border)]">
          {PHASES.map((phase) => {
            const d = items[`decision:${phase.id}`];
            return (
              <li key={phase.id}>
                <button
                  type="button"
                  onClick={() => onOpenPhase(phase.id)}
                  className="flex w-full items-center gap-3 py-3 text-left"
                  aria-label={`Open ${phase.title} to set your DIY or subcontract decision`}
                >
                  <span className="font-mono2 w-14 shrink-0 text-xs font-semibold text-[var(--dim)]">{phase.code}</span>
                  <span className="flex-1 font-medium">{phase.title}</span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      d
                        ? "bg-[var(--accent)] text-white"
                        : "bg-[var(--surface2)] text-[var(--dim)]"
                    }`}
                  >
                    {d === "diy" ? "DIY" : d === "hybrid" ? "Hybrid" : d === "sub" ? "Sub it" : `Suggested: ${phase.diy.verdict}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {GC_CHECKLISTS.map((group) => {
        const doneCount = group.items.filter((i) => items[`gc:${group.id}:${i.id}`] === "1").length;
        return (
          <section key={group.id} className="mt-6 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
            <h2 className="font-display flex flex-wrap items-center gap-2 text-xl font-extrabold">
              <ClipboardCheck size={20} className="text-[var(--accent)]" aria-hidden /> {group.title}
              <span className="font-mono2 text-sm font-medium text-[var(--dim)]">
                {doneCount}/{group.items.length}
              </span>
            </h2>
            <p className="mt-1 text-sm text-[var(--dim)]">{group.intro}</p>
            <ul className="mt-4 space-y-1">
              {group.items.map((item) => {
                const key = `gc:${group.id}:${item.id}`;
                const on = items[key] === "1";
                return (
                  <li key={item.id}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-[var(--surface2)]/60">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={(e) => toggle(key, e.target.checked)}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[#f2620f]"
                        aria-label={item.label}
                      />
                      <span>
                        <span className={`block font-semibold leading-snug ${on ? "line-through opacity-60" : ""}`}>
                          {item.label}
                        </span>
                        <span className="block text-sm leading-relaxed text-[var(--dim)]">{item.detail}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </main>
  );
}

function BudgetWorksheet({ items, set }: { items: Items; set: (k: string, v: string) => void }) {
  const num = (key: string, fallback: number) => {
    const v = Number(items[key]);
    return Number.isFinite(v) && items[key] !== undefined && items[key] !== "" ? v : fallback;
  };
  const sqft = num("budget:sqft", 0);
  const rate = num("budget:rate", 0);
  const land = num("budget:land", 0);
  const soft = num("budget:soft", 0);
  const contingencyPct = num("budget:contingency", 10);
  const construction = sqft * rate;
  const contingency = (construction * contingencyPct) / 100;
  const total = construction + contingency + land + soft;
  const splitTotal = BUDGET_SPLIT.reduce((n, s) => n + num(`budget:pct:${s.id}`, s.pct), 0);

  const field = (
    label: string,
    key: string,
    value: number,
    placeholder: string,
    suffix?: string,
  ) => (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <span className="mt-1 flex items-center gap-2">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          aria-label={label}
          defaultValue={value || ""}
          key={`${key}:${value}`}
          placeholder={placeholder}
          onBlur={(e) => set(key, e.target.value)}
          className="w-full rounded-xl bg-[var(--bg)] px-3 py-2.5 font-mono2 ring-1 ring-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
        {suffix && <span className="shrink-0 text-sm text-[var(--dim)]">{suffix}</span>}
      </span>
    </label>
  );

  return (
    <section className="blueprint-grid mt-6 rounded-2xl p-5 text-white min-[720px]:p-6">
      <h2 className="font-display flex items-center gap-2 text-xl font-extrabold">
        <Calculator size={20} className="text-[var(--lumber)]" aria-hidden /> Budget worksheet
      </h2>
      <p className="mt-1 max-w-3xl text-sm leading-relaxed text-sky-200">
        Your numbers, not a quote. Enter a size and a per-square-foot rate from real local bids or
        builders, then pressure-test the split below against actual quotes phase by phase.
      </p>
      <div className="mt-5 grid gap-4 rounded-2xl bg-white p-4 text-[var(--text)] min-[720px]:grid-cols-3">
        {field("Living area", "budget:sqft", sqft, "e.g. 1800", "sq ft")}
        {field("Construction cost", "budget:rate", rate, "e.g. 225", "$ / sq ft")}
        {field("Contingency", "budget:contingency", contingencyPct, "10", "%")}
        {field("Land", "budget:land", land, "e.g. 60000", "$")}
        {field("Soft costs (plans, permits, taps, fees)", "budget:soft", soft, "e.g. 25000", "$")}
        <div className="rounded-xl bg-[var(--surface2)] p-3">
          <p className="text-sm font-semibold">All-in estimate</p>
          <p className="font-display mt-1 text-2xl font-black">
            {total > 0 ? money(total) : "—"}
          </p>
          {construction > 0 && (
            <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">
              Construction {money(construction)} + contingency {money(contingency)}
              {land > 0 && ` + land ${money(land)}`}
              {soft > 0 && ` + soft ${money(soft)}`}
            </p>
          )}
        </div>
      </div>

      <h3 className="font-display mt-6 font-extrabold">Where construction money goes</h3>
      <p className="text-sm text-sky-200">
        A starting split to replace with real bids — edit any percentage.{" "}
        <span className={splitTotal === 100 ? "text-emerald-300" : "font-semibold text-[var(--lumber)]"}>
          Currently totals {splitTotal}%{splitTotal === 100 ? "." : " — adjust to 100%."}
        </span>
      </p>
      <ul className="mt-3 space-y-2">
        {BUDGET_SPLIT.map((s) => {
          const pctVal = num(`budget:pct:${s.id}`, s.pct);
          return (
            <li key={s.id} className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5">
              <span className="flex-1 text-sm font-medium">{s.label}</span>
              <span className="hidden h-2 w-28 overflow-hidden rounded-full bg-white/20 min-[560px]:block">
                <span className="block h-full bg-[var(--accent)]" style={{ width: `${Math.min(pctVal * 3, 100)}%` }} />
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                aria-label={`${s.label} percentage`}
                defaultValue={pctVal}
                key={`budget:pct:${s.id}:${pctVal}`}
                onBlur={(e) => set(`budget:pct:${s.id}`, e.target.value)}
                className="w-16 rounded-lg bg-white px-2 py-1.5 text-center font-mono2 text-sm text-[var(--text)]"
              />
              <span className="text-sm text-sky-200">%</span>
              <span className="font-mono2 w-24 text-right text-sm">
                {construction > 0 ? money((construction * pctVal) / 100) : "—"}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}


/* ---------------- Rehab Estimator ---------------- */

function RehabPlaybook({
  items,
  set,
  toggle,
  onOpenPhase,
}: {
  items: Items;
  set: (k: string, v: string) => void;
  toggle: (k: string, on: boolean) => void;
  onOpenPhase: (phaseId: string) => void;
}) {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-10 pt-6 min-[720px]:px-8">
      <h1 className="font-display text-3xl font-black">The Rehab Estimator</h1>
      <p className="mt-2 max-w-3xl leading-relaxed text-[var(--dim)]">
        Scope a house through all 25 components: give each a verdict, enter your quantity and your
        local unit price, and the worksheet builds the rehab budget and the maximum allowable
        offer. Your numbers, your market — update them from real bids and finished jobs until this
        is your price book.
      </p>

      <EstimatorWorksheet items={items} set={set} onOpenPhase={onOpenPhase} />

      <section className="mt-8 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
        <h2 className="font-display flex items-center gap-2 text-xl font-extrabold">
          <Wrench size={20} className="text-[var(--accent)]" aria-hidden /> Your DIY vs. sub map
        </h2>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Set your call inside each module; it collects here as your self-performance plan.
        </p>
        <ul className="mt-4 divide-y divide-[var(--border)]">
          {REHAB_PHASES.map((phase) => {
            const d = items[`decision:${phase.id}`];
            return (
              <li key={phase.id}>
                <button
                  type="button"
                  onClick={() => onOpenPhase(phase.id)}
                  className="flex w-full items-center gap-3 py-3 text-left"
                  aria-label={`Open ${phase.title} to set your DIY or subcontract decision`}
                >
                  <span className="font-mono2 w-14 shrink-0 text-xs font-semibold text-[var(--dim)]">{phase.code}</span>
                  <span className="flex-1 font-medium">{phase.title}</span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      d ? "bg-[var(--accent)] text-white" : "bg-[var(--surface2)] text-[var(--dim)]"
                    }`}
                  >
                    {d === "diy" ? "DIY" : d === "hybrid" ? "Hybrid" : d === "sub" ? "Sub it" : `Suggested: ${phase.diy.verdict}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {REHAB_CHECKLISTS.map((group) => {
        const doneCount = group.items.filter((i) => items[`gc:${group.id}:${i.id}`] === "1").length;
        return (
          <section key={group.id} className="mt-6 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
            <h2 className="font-display flex flex-wrap items-center gap-2 text-xl font-extrabold">
              <ClipboardCheck size={20} className="text-[var(--accent)]" aria-hidden /> {group.title}
              <span className="font-mono2 text-sm font-medium text-[var(--dim)]">
                {doneCount}/{group.items.length}
              </span>
            </h2>
            <p className="mt-1 text-sm text-[var(--dim)]">{group.intro}</p>
            <ul className="mt-4 space-y-1">
              {group.items.map((item) => {
                const key = `gc:${group.id}:${item.id}`;
                const on = items[key] === "1";
                return (
                  <li key={item.id}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-[var(--surface2)]/60">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={(e) => toggle(key, e.target.checked)}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[#f2620f]"
                        aria-label={item.label}
                      />
                      <span>
                        <span className={`block font-semibold leading-snug ${on ? "line-through opacity-60" : ""}`}>
                          {item.label}
                        </span>
                        <span className="block text-sm leading-relaxed text-[var(--dim)]">{item.detail}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </main>
  );
}

function EstimatorWorksheet({
  items,
  set,
  onOpenPhase,
}: {
  items: Items;
  set: (k: string, v: string) => void;
  onOpenPhase: (phaseId: string) => void;
}) {
  const num = (key: string, fallback = 0) => {
    const v = Number(items[key]);
    return items[key] !== undefined && items[key] !== "" && Number.isFinite(v) ? v : fallback;
  };
  const lineTotal = (id: string) => {
    if ((items[`est:verdict:${id}`] ?? "leave") === "leave") return 0;
    return num(`est:qty:${id}`) * num(`est:unit:${id}`);
  };
  const subtotal = REHAB_COMPONENTS.reduce((n, c) => n + lineTotal(c.id), 0);
  const contingencyPct = num("est:contingency", 10);
  const contingency = (subtotal * contingencyPct) / 100;
  const rehabTotal = subtotal + contingency;
  const scoped = REHAB_COMPONENTS.filter((c) => (items[`est:verdict:${c.id}`] ?? "leave") !== "leave").length;

  const arv = num("est:arv");
  const arvPct = num("est:arv-pct", 70);
  const closingHolding = num("est:closing-holding");
  const asking = num("est:asking");
  const mao = arv > 0 ? (arv * arvPct) / 100 - rehabTotal - closingHolding : 0;

  const numField = (label: string, key: string, value: number, placeholder: string, suffix?: string) => (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <span className="mt-1 flex items-center gap-2">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          aria-label={label}
          defaultValue={value || ""}
          key={`${key}:${value}`}
          placeholder={placeholder}
          onBlur={(e) => set(key, e.target.value)}
          className="w-full rounded-xl bg-[var(--bg)] px-3 py-2.5 font-mono2 ring-1 ring-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
        {suffix && <span className="shrink-0 text-sm text-[var(--dim)]">{suffix}</span>}
      </span>
    </label>
  );

  return (
    <section className="blueprint-grid mt-6 rounded-2xl p-5 text-white min-[720px]:p-6">
      <h2 className="font-display flex items-center gap-2 text-xl font-extrabold">
        <Calculator size={20} className="text-[var(--lumber)]" aria-hidden /> 25-component scope &amp; estimate
      </h2>
      <p className="mt-1 max-w-3xl text-sm leading-relaxed text-sky-200">
        For each component: verdict (leave / repair / replace), quantity in its natural unit, and
        your local all-in unit price (material + labor, or material-only where you'll DIY). Tap a
        component name to open its module. {scoped}/25 components scoped.
      </p>

      <div className="mt-5 space-y-2">
        {REHAB_COMPONENTS.map((c) => {
          const verdict = items[`est:verdict:${c.id}`] ?? "leave";
          const total = lineTotal(c.id);
          return (
            <div key={c.id} className="rounded-xl bg-white p-3 text-[var(--text)]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenPhase(c.moduleId)}
                  className="min-w-0 flex-1 text-left"
                  aria-label={`Open module for ${c.label}`}
                >
                  <span className="font-mono2 mr-2 text-xs font-semibold text-[var(--dim)]">#{c.n}</span>
                  <span className="font-display font-bold">{c.label}</span>
                  <span className="ml-2 text-xs text-[var(--dim)]">per {c.unit}</span>
                </button>
                <span className="font-mono2 font-semibold">{total > 0 ? money(total) : "—"}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <div className="flex gap-1" role="group" aria-label={`Verdict for ${c.label}`}>
                  {(
                    [
                      { id: "leave", label: "Leave" },
                      { id: "repair", label: "Repair" },
                      { id: "replace", label: "Replace" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={verdict === opt.id}
                      onClick={() => set(`est:verdict:${c.id}`, opt.id)}
                      className={`rounded-lg px-3 py-2 text-xs font-bold ring-1 ${
                        verdict === opt.id
                          ? opt.id === "leave"
                            ? "bg-[var(--surface2)] ring-[var(--border)]"
                            : "bg-[var(--accent)] text-white ring-[var(--accent)]"
                          : "ring-[var(--border)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {verdict !== "leave" && (
                  <>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--dim)]">
                      Qty
                      <input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        aria-label={`${c.label} quantity in ${c.unit}`}
                        defaultValue={num(`est:qty:${c.id}`) || ""}
                        key={`est:qty:${c.id}:${num(`est:qty:${c.id}`)}`}
                        placeholder="0"
                        onBlur={(e) => set(`est:qty:${c.id}`, e.target.value)}
                        className="w-20 rounded-lg bg-[var(--bg)] px-2 py-2 text-center font-mono2 text-sm text-[var(--text)] ring-1 ring-[var(--border)]"
                      />
                    </label>
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[var(--dim)]">
                      $ / {c.unit}
                      <input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        aria-label={`${c.label} unit price per ${c.unit}`}
                        defaultValue={num(`est:unit:${c.id}`) || ""}
                        key={`est:unit:${c.id}:${num(`est:unit:${c.id}`)}`}
                        placeholder="0"
                        onBlur={(e) => set(`est:unit:${c.id}`, e.target.value)}
                        className="w-24 rounded-lg bg-[var(--bg)] px-2 py-2 text-center font-mono2 text-sm text-[var(--text)] ring-1 ring-[var(--border)]"
                      />
                    </label>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 rounded-2xl bg-white p-4 text-[var(--text)] min-[720px]:grid-cols-3">
        {numField("Contingency", "est:contingency", contingencyPct, "10", "%")}
        <div className="rounded-xl bg-[var(--surface2)] p-3">
          <p className="text-sm font-semibold">Scope subtotal</p>
          <p className="font-display mt-1 text-2xl font-black">{subtotal > 0 ? money(subtotal) : "—"}</p>
          <p className="mt-1 text-xs text-[var(--dim)]">+ contingency {money(contingency)}</p>
        </div>
        <div className="rounded-xl bg-[var(--blueprint)] p-3 text-white">
          <p className="text-sm font-semibold">Total rehab budget</p>
          <p className="font-display mt-1 text-2xl font-black">{rehabTotal > 0 ? money(rehabTotal) : "—"}</p>
          <p className="mt-1 text-xs text-sky-200">{scoped} of 25 components in scope</p>
        </div>
      </div>

      <h3 className="font-display mt-6 font-extrabold">Deal check — maximum allowable offer</h3>
      <p className="text-sm text-sky-200">
        ARV × your percentage, minus rehab, minus closing/holding = the most you can pay and still
        hit your margin. The percentage is your rule (70% is the classic flip starting point;
        BRRRR refi math may justify different) — set it deliberately.
      </p>
      <div className="mt-4 grid gap-4 rounded-2xl bg-white p-4 text-[var(--text)] min-[720px]:grid-cols-3">
        {numField("After-repair value (ARV)", "est:arv", arv, "e.g. 250000", "$")}
        {numField("Your % of ARV", "est:arv-pct", arvPct, "70", "%")}
        {numField("Closing + holding costs", "est:closing-holding", closingHolding, "e.g. 12000", "$")}
        {numField("Asking / offer price", "est:asking", asking, "e.g. 140000", "$")}
        <div className="rounded-xl bg-[var(--surface2)] p-3 min-[720px]:col-span-2">
          <p className="text-sm font-semibold">Maximum allowable offer</p>
          <p className="font-display mt-1 text-2xl font-black">{arv > 0 ? money(mao) : "—"}</p>
          {arv > 0 && asking > 0 && (
            <p className={`mt-1 text-sm font-semibold ${asking <= mao ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
              {asking <= mao
                ? `Asking is ${money(mao - asking)} under your max — the numbers work at this scope.`
                : `Asking is ${money(asking - mao)} over your max — negotiate, rescope, or walk.`}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Library ---------------- */

function LibraryView({
  track,
  items,
  set,
  clear,
}: {
  track: Track;
  items: Items;
  set: (k: string, v: string) => void;
  clear: (k: string) => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const queryClient = useQueryClient();
  const reset = useMutation({
    mutationFn: () => api.resetAll({}),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  return (
    <main className="mx-auto max-w-5xl px-4 pb-10 pt-6 min-[720px]:px-8">
      <h1 className="font-display text-3xl font-black">The S-Tier Library</h1>
      <p className="mt-2 max-w-3xl leading-relaxed text-[var(--dim)]">
        {track === "rehab"
          ? "The rehab shelf: J Scott's estimating and flipping system, the BRRRR playbook, and the building references that back them up — plus the expensive academies to skip, named plainly."
          : "Only resources that earn their shelf space: the Taunton/Fine Homebuilding canon, climate building science, and owner-builder courses with real curricula — plus the expensive academies to skip, named plainly."}{" "}
        Track what you want, are reading, and have finished.
      </p>

      <div className="mt-6 space-y-4">
        {RESOURCES.filter((r) => track === "path" || !r.track || r.track === track).map((r) => {
          const status = items[`resource:${r.id}`] ?? "";
          const isSkip = r.kind === "Skip for now";
          return (
            <article
              key={r.id}
              className={`rounded-2xl bg-[var(--surface)] p-5 ring-1 ${
                isSkip ? "ring-[var(--bad)]/50" : "ring-[var(--border)]"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`font-mono2 rounded-md px-2 py-1 text-xs font-semibold tracking-widest ${
                    isSkip ? "bg-[var(--bad)] text-white" : "bg-[var(--blueprint)] text-white"
                  }`}
                >
                  {r.kind.toUpperCase()}
                </span>
                <span className="text-sm text-[var(--dim)]">{r.by}</span>
              </div>
              <h2 className="font-display mt-2.5 text-xl font-extrabold leading-snug">{r.title}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed">{r.verdict}</p>
              <p className="mt-2 text-sm text-[var(--dim)]">
                <strong className="text-[var(--text)]">When:</strong> {r.when}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {r.url && (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
                  >
                    {r.urlLabel ?? "Open"} ↗
                  </a>
                )}
                {!isSkip && (
                  <div className="flex gap-1.5" role="group" aria-label={`Track ${r.title}`}>
                    {(
                      [
                        { id: "want", label: "Want it" },
                        { id: "reading", label: "Reading" },
                        { id: "done", label: "Finished" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={status === opt.id}
                        onClick={() =>
                          status === opt.id ? clear(`resource:${r.id}`) : set(`resource:${r.id}`, opt.id)
                        }
                        className={`rounded-xl px-3.5 py-2.5 text-sm font-bold ring-1 ${
                          status === opt.id
                            ? "bg-[var(--accent)] text-white ring-[var(--accent)]"
                            : "ring-[var(--border)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-10 rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
        <h2 className="font-display font-extrabold">Start over</h2>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Erase all lesson progress, quiz scores, decisions, notes, checklists, and budget inputs.
        </p>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="mt-3 flex items-center gap-2 rounded-xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
          >
            <RotateCcw size={15} aria-hidden /> Reset all progress
          </button>
        ) : (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold">Really erase everything?</span>
            <button
              type="button"
              disabled={reset.isPending}
              onClick={() => {
                reset.mutate();
                setConfirmReset(false);
              }}
              className="rounded-xl bg-[var(--bad)] px-4 py-2.5 text-sm font-bold text-white"
            >
              Yes, erase it
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-xl bg-[var(--surface2)] px-4 py-2.5 text-sm font-bold"
            >
              Keep my progress
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
