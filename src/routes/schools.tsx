import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { UNIVERSITIES, REGIONS } from "@/lib/universities";

export const Route = createFileRoute("/schools")({
  head: () => ({
    meta: [
      { title: "Browse schools — College Strategy Engine" },
      { name: "description", content: "Browse and filter universities in our database." },
    ],
  }),
  component: SchoolsPage,
});

function SchoolsPage() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<string>("All");

  const filtered = useMemo(() => {
    return UNIVERSITIES.filter((u) => {
      if (region !== "All" && u.region !== region) return false;
      if (q && !`${u.name} ${u.city} ${u.vibe}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, region]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <p className="eyebrow">// Database</p>
      <h1 className="serif mt-2 text-4xl text-foreground sm:text-5xl">Browse schools</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        {UNIVERSITIES.length} universities profiled. Filter by region or search by name.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, city, or vibe…"
          className="form-input flex-1 min-w-[240px]"
        />
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="form-input cursor-pointer bg-card"
        >
          <option value="All">All regions</option>
          {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((u) => (
          <Link
            key={u.id}
            to="/school/$schoolId"
            params={{ schoolId: u.id }}
            className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="serif text-xl text-foreground group-hover:text-primary">{u.name}</h3>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{u.region}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{u.city}</p>
            <p className="mt-3 text-sm text-foreground/80">{u.vibe}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
              <Mini label="GPA" value={u.reqGpa.toFixed(2)} />
              <Mini label="SAT" value={u.reqSat.toString()} />
              <Mini label="Accept" value={`${(u.acceptance * 100).toFixed(0)}%`} />
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-muted-foreground">No schools match those filters.</p>
        )}
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-paper/60 px-2 py-1.5">
      <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="text-sm font-medium text-foreground">{value}</div>
    </div>
  );
}
