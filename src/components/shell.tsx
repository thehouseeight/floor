import { Link } from "@tanstack/react-router";
import { Scale } from "lucide-react";
import type { ReactNode } from "react";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="sticky top-0 z-20 border-b border-border bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <Scale className="size-5 text-brass" aria-hidden />
            <span className="font-display text-xl tracking-tight">Floor</span>
          </Link>
          <nav className="flex gap-1 text-sm">
            <Link
              to="/"
              className="rounded-lg px-3 py-2 text-muted hover:text-fg"
              activeOptions={{ exact: true }}
              activeProps={{ className: "rounded-lg bg-surface px-3 py-2 text-fg" }}
            >
              Sittings
            </Link>
            <Link
              to="/method"
              className="rounded-lg px-3 py-2 text-muted hover:text-fg"
              activeProps={{ className: "rounded-lg bg-surface px-3 py-2 text-fg" }}
            >
              Method
            </Link>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
