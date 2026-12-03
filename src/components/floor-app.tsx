import { useEffect, useMemo, useRef, useState } from "react";
import { LANGS, type Claim, type Lang, type Verdict } from "@/data/session";
import type { Sitting } from "@/data/sittings";
import { Languages, Radio, RotateCcw } from "lucide-react";

const VERDICT_LABEL: Record<Verdict, string> = {
  true: "Supported",
  misleading: "Misleading",
  false: "Contradicted",
  unverifiable: "Unverifiable",
};

const VERDICT_TONE: Record<Verdict, string> = {
  true: "bg-true/15 text-true border-true/40",
  misleading: "bg-warn/15 text-warn border-warn/40",
  false: "bg-false/15 text-false border-false/40",
  unverifiable: "bg-surface-2 text-muted border-border",
};

type Vote = "accurate" | "misleading" | "unclear";

const SEED: Record<string, Record<Vote, number>> = {
  c1: { accurate: 64, misleading: 9, unclear: 11 },
  c2: { accurate: 18, misleading: 41, unclear: 14 },
  c3: { accurate: 29, misleading: 33, unclear: 16 },
  c4: { accurate: 12, misleading: 22, unclear: 38 },
  "t-c1": { accurate: 48, misleading: 7, unclear: 9 },
  "t-c2": { accurate: 21, misleading: 36, unclear: 12 },
  "h-c1": { accurate: 14, misleading: 19, unclear: 41 },
};

const VOTE_KEY = "floor-votes";
const LANG_KEY = "floor-lang";

function readVotes(): Record<string, Vote> {
  try {
    const raw = localStorage.getItem(VOTE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Vote>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function FloorApp({ sitting }: { sitting: Sitting }) {
  const lines = sitting.utterances;
  const [index, setIndex] = useState(sitting.status === "recorded" ? lines.length - 1 : 0);
  const [playing, setPlaying] = useState(sitting.status === "live");
  const [lang, setLang] = useState<Lang>("en");
  const [votes, setVotes] = useState<Record<string, Vote>>({});
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLang((localStorage.getItem(LANG_KEY) as Lang) || "en");
    setVotes(readVotes());
  }, []);

  useEffect(() => {
    setIndex(sitting.status === "recorded" ? lines.length - 1 : 0);
    setPlaying(sitting.status === "live");
  }, [sitting.id, sitting.status, lines.length]);

  useEffect(() => {
    if (!playing) return;
    if (index >= lines.length - 1) return;
    const t = window.setTimeout(() => setIndex((i) => i + 1), 4200);
    return () => window.clearTimeout(t);
  }, [playing, index, lines.length]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [index, lang]);

  const shown = lines.slice(0, index + 1);
  const current = lines[index];
  const claims = useMemo(
    () =>
      shown
        .map((u) => u.claim)
        .filter((c): c is Claim => Boolean(c))
        .slice()
        .reverse(),
    [shown],
  );
  const done = index >= lines.length - 1;

  function cast(id: string, vote: Vote) {
    setVotes((prev) => {
      const next = { ...prev, [id]: vote };
      localStorage.setItem(VOTE_KEY, JSON.stringify(next));
      return next;
    });
  }

  function setLanguage(next: Lang) {
    setLang(next);
    localStorage.setItem(LANG_KEY, next);
  }

  function restart() {
    setIndex(0);
    setPlaying(true);
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-4 px-4 py-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
      <section className="flex min-h-0 flex-col gap-4">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <Chamber speaker={current.speaker} role={current.role} party={current.party} />
          <div className="flex flex-wrap items-center gap-2 border-t border-border px-4 py-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-false/15 px-2.5 py-1 text-xs font-semibold tracking-wide text-false uppercase">
              <Radio className="size-3" aria-hidden />
              {sitting.status === "live" && !done ? "Live" : "Recorded"}
            </span>
            <span className="min-w-0 truncate text-xs text-muted">{sitting.item}</span>
            <label className="ml-auto flex items-center gap-2 text-sm">
              <Languages className="size-4 text-muted" aria-hidden />
              <span className="sr-only">Subtitle language</span>
              <select
                value={lang}
                onChange={(e) => setLanguage(e.target.value as Lang)}
                className="h-11 rounded-lg border border-border bg-bg px-3 text-sm text-fg"
              >
                {LANGS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              disabled={done && !playing}
              className="h-11 rounded-lg bg-brass px-4 text-sm font-semibold text-brass-ink disabled:opacity-40"
            >
              {playing && !done ? "Pause" : done ? "Ended" : "Resume"}
            </button>
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-border px-3 text-sm"
            >
              <RotateCcw className="size-4" aria-hidden />
              Replay
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface">
          <div className="flex items-baseline justify-between px-4 pt-4">
            <h2 className="font-display text-lg">Transcript</h2>
            <p className="text-xs text-muted">{LANGS.find((l) => l.id === lang)?.label}</p>
          </div>
          <div ref={scroller} className="max-h-[46dvh] space-y-4 overflow-y-auto px-4 py-4">
            {shown.map((u, i) => {
              const active = i === index;
              return (
                <article key={u.id} className="line-in">
                  <header className="mb-1 flex flex-wrap items-baseline gap-x-2">
                    <h3 className={`text-sm font-semibold ${active ? "text-brass" : "text-fg"}`}>{u.speaker}</h3>
                    <p className="text-xs text-muted">
                      {u.role} · {u.party}
                    </p>
                  </header>
                  <p className={`text-[1.05rem] leading-relaxed ${active ? "text-fg" : "text-fg/80"}`}>{u.text[lang]}</p>
                  {u.claim && (
                    <p className="mt-2 text-xs tracking-wide text-brass uppercase">
                      Claim flagged · {VERDICT_LABEL[u.claim.verdict]}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <aside className="flex flex-col gap-3">
        <div className="rounded-2xl border border-border bg-surface px-4 py-3">
          <h2 className="font-display text-lg">Checks</h2>
          <p className="text-sm text-muted">Your rating stays in this browser.</p>
        </div>
        {claims.length === 0 && (
          <p className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
            Claims appear as speakers make them.
          </p>
        )}
        {claims.map((c) => (
          <ClaimCard key={c.id} claim={c} lang={lang} vote={votes[c.id]} onVote={cast} />
        ))}
        <p className="px-1 text-xs leading-relaxed text-muted">
          Fictional assembly. Scripted transcript, translations, and checks — not a live government feed.
        </p>
      </aside>
    </main>
  );
}

function Chamber({ speaker, role, party }: { speaker: string; role: string; party: string }) {
  return (
    <div className="relative h-44 overflow-hidden bg-[#101614] sm:h-52">
      <div className="absolute inset-x-6 top-6 flex justify-center gap-1.5">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="h-7 w-4 rounded-t-full border border-border bg-surface-2"
            style={{ opacity: 0.35 + (i % 5) * 0.1 }}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-5">
        <div className="mb-2 h-10 w-24 rounded-t-md border border-brass/50 bg-surface-2" />
        <p className="font-display text-2xl leading-none">{speaker}</p>
        <p className="mt-1 text-sm text-muted">
          {role}
          <span className="px-1.5 text-border">/</span>
          {party}
        </p>
      </div>
    </div>
  );
}

function ClaimCard({
  claim,
  lang,
  vote,
  onVote,
}: {
  claim: Claim;
  lang: Lang;
  vote?: Vote;
  onVote: (id: string, vote: Vote) => void;
}) {
  const seed = SEED[claim.id] ?? { accurate: 10, misleading: 10, unclear: 10 };
  const counts = { ...seed };
  if (vote) counts[vote] += 1;
  const total = counts.accurate + counts.misleading + counts.unclear;

  return (
    <article className="line-in rounded-2xl border border-border bg-surface p-4">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold leading-snug">{claim.summary[lang]}</h3>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${VERDICT_TONE[claim.verdict]}`}
        >
          {VERDICT_LABEL[claim.verdict]}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-fg/90">{claim.note[lang]}</p>
      <p className="mt-2 text-xs text-muted">{claim.source}</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {(
          [
            ["accurate", "Accurate"],
            ["misleading", "Misleading"],
            ["unclear", "Unclear"],
          ] as const
        ).map(([id, label]) => {
          const pct = Math.round((counts[id] / total) * 100);
          const on = vote === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onVote(claim.id, id)}
              className={`flex min-h-11 flex-col items-start justify-center rounded-lg border px-2 py-1.5 text-left ${
                on ? "border-brass bg-brass/15" : "border-border bg-bg"
              }`}
            >
              <span className="text-xs font-semibold">{label}</span>
              <span className="text-[11px] text-muted">{pct}%</span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
