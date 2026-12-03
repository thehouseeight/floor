import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { FloorApp } from "@/components/floor-app";
import { getSitting } from "@/data/sittings";

export const Route = createFileRoute("/sitting/$id")({
  component: SittingPage,
  notFoundComponent: Missing,
});

function SittingPage() {
  const { id } = Route.useParams();
  const sitting = getSitting(id);
  if (!sitting) throw notFound();
  return (
    <Shell>
      <FloorApp sitting={sitting} />
    </Shell>
  );
}

function Missing() {
  return (
    <Shell>
      <main className="mx-auto max-w-lg px-4 py-16">
        <h1 className="font-display text-3xl">Sitting not found</h1>
        <Link to="/" className="mt-4 inline-block text-brass">
          Back to sittings
        </Link>
      </main>
    </Shell>
  );
}
