import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/method")({ component: Method });

function Method() {
  return (
    <Shell>
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="font-display text-4xl">How a check is made</h1>
        <ol className="mt-6 space-y-5 text-[1.05rem] leading-relaxed">
          <li>
            <span className="font-semibold text-brass">1. Transcript.</span> Speech is written down as it is spoken and
            kept next to the speaker’s name.
          </li>
          <li>
            <span className="font-semibold text-brass">2. Subtitles.</span> The same line is shown in the language you
            pick. The original meaning is what the check uses.
          </li>
          <li>
            <span className="font-semibold text-brass">3. Claim.</span> Only a checkable statement is pulled out.
            Opinions and insults are left alone.
          </li>
          <li>
            <span className="font-semibold text-brass">4. Verdict.</span> Supported, misleading, contradicted, or
            unverifiable — each with the table or the missing table behind it.
          </li>
          <li>
            <span className="font-semibold text-brass">5. Your rating.</span> Accurate, misleading, or unclear. That
            vote is stored in this browser, not sent to a server.
          </li>
        </ol>
        <p className="mt-8 text-sm text-muted">
          Floor is a working demo of that desk. The Rivermark sittings are fictional, so you can use every control
          without treating the numbers as news.
        </p>
      </main>
    </Shell>
  );
}
