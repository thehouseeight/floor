import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { SITTINGS } from "@/data/sittings";
import { Radio } from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-xs font-semibold tracking-widest text-brass uppercase">Rivermark Assembly</p>
        <h1 className="mt-2 max-w-xl font-display text-4xl leading-tight">Sittings, transcribed and checked.</h1>
        <p className="mt-3 max-w-lg text-muted">
          Open a floor session. Follow the transcript in five languages, read the claim checks, and rate what you
          heard. Ratings stay on this device.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {SITTINGS.map((s) => (
            <li key={s.id}>
              <Link
                to="/sitting/$id"
                params={{ id: s.id }}
                className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 hover:border-brass/60"
              >
                <span className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
                  {s.status === "live" ? (
                    <span className="inline-flex items-center gap-1 text-false">
                      <Radio className="size-3" aria-hidden /> Live
                    </span>
                  ) : (
                    <span className="text-muted">Recorded · {s.when}</span>
                  )}
                </span>
                <span className="mt-3 font-display text-2xl leading-tight">{s.title}</span>
                <span className="mt-2 text-sm text-muted">{s.item}</span>
                <span className="mt-4 text-sm text-brass">Open sitting</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Shell>
  );
}
