import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { UNIVERSITIES } from "@/lib/universities";
import { generateRoadmap, score, tierFor, type Profile } from "@/lib/engine";
import { loadProfile } from "@/lib/profile-store";

export const Route = createFileRoute("/school/$schoolId")({
  loader: ({ params }) => {
    const uni = UNIVERSITIES.find((u) => u.id === params.schoolId);
    if (!uni) throw notFound();
    return { uni };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.uni.name} — Strategy roadmap` },
      { name: "description", content: `Personalized application strategy for ${loaderData?.uni.name}.` },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="serif text-4xl">School not found</h1>
      <Link to="/schools" className="mt-4 inline-block text-primary hover:underline">Browse all schools</Link>
    </div>
  ),
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="serif text-3xl">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-4 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
        >
          Retry
        </button>
      </div>
    );
  },
  component: SchoolPage,
});

function SchoolPage() {
  const { uni } = Route.useLoaderData();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => { setProfile(loadProfile()); }, []);

  const result = useMemo(() => (profile ? score(uni, profile) : null), [profile, uni]);
  const roadmap = useMemo(() => (profile ? generateRoadmap(uni, profile) : null), [profile, uni]);
  const tier = result ? tierFor(result.score) : null;
  const tierColor = tier === "Likely" ? "text-success" : tier === "Target" ? "text-primary" : "text-gold";

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <Link to="/app" className="text-sm text-muted-foreground hover:text-foreground">← Back to matches</Link>

      <header className="mt-6 border-b border-border pb-8">
        <p className="eyebrow">{uni.region} · {uni.city}</p>
        <h1 className="serif mt-2 text-5xl text-foreground sm:text-6xl">{uni.name}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{uni.blurb}</p>

        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          <Stat label="Acceptance" value={`${(uni.acceptance * 100).toFixed(0)}%`} />
          <Stat label="Median GPA" value={uni.reqGpa.toFixed(2)} />
          <Stat label="SAT 25th" value={uni.reqSat.toString()} />
          <Stat label="Setting" value={`${uni.setting} · ${uni.size}`} />
        </div>
      </header>

      {/* Match block */}
      {profile && result ? (
        <section className="mt-12 rounded-lg border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">// Your match</p>
              <h2 className="serif mt-2 text-3xl text-foreground">
                {profile.name ? `${profile.name}, you're a ` : "You're a "}
                <span className={tierColor}>{tier}</span>
                <span className="text-foreground"> at {uni.name}.</span>
              </h2>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Match score</div>
              <div className={`serif text-5xl ${tierColor}`}>{result.score.toFixed(0)}%</div>
            </div>
          </div>

          <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full ${tier === "Likely" ? "bg-success" : tier === "Target" ? "bg-primary" : "bg-gold"} transition-all duration-1000`}
              style={{ width: `${result.score}%` }}
            />
          </div>

          {result.reasons.length > 0 && (
            <ul className="mt-6 space-y-1.5 text-sm text-foreground/80">
              {result.reasons.map((r) => (
                <li key={r} className="flex gap-2"><span className="text-success">✓</span>{r}</li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <section className="mt-12 rounded-lg border border-dashed border-border bg-card p-8 text-center">
          <p className="text-muted-foreground">Build your profile to see your personalized match and roadmap.</p>
          <Link to="/app" className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            Build profile →
          </Link>
        </section>
      )}

      {/* Roadmap */}
      {roadmap && (
        <section className="mt-12">
          <p className="eyebrow">// Strategy roadmap</p>
          <h2 className="serif mt-2 text-3xl text-foreground sm:text-4xl">Your path to {uni.name}.</h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <RoadmapBlock title="Academic move" body={roadmap.academic} />
            <RoadmapBlock title="Essay angle" body={roadmap.essay} />
            <RoadmapBlock title="Activities" body={roadmap.ec} />
          </div>

          <div className="mt-10 rounded-lg border border-border bg-card p-6 sm:p-8">
            <p className="eyebrow">// Application timeline</p>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {roadmap.timeline.map((t, i) => (
                <li key={t.phase} className="border-l-2 border-primary/30 pl-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
                    Step {i + 1} · {t.phase}
                  </div>
                  <p className="mt-2 text-sm text-foreground/90">{t.task}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Strengths */}
      <section className="mt-12 rounded-lg border border-border bg-paper/50 p-6 sm:p-8">
        <p className="eyebrow">// Known for</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {uni.strengths.map((s: string) => (
            <span key={s} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm text-foreground">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {uni.topInterests.map((i: string) => (
            <span key={i} className="rounded-sm bg-secondary px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary-foreground">
              {i}
            </span>
          ))}
        </div>
      </section>

      {/* Financial Breakdown */}
      <section className="mt-12 rounded-lg border border-border bg-card p-6 sm:p-8">
        <p className="eyebrow">// Financial</p>
        <h3 className="serif mt-2 text-2xl text-foreground">Cost of Attendance</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-border bg-paper/60 p-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Annual Cost</div>
            <div className="serif mt-3 text-3xl text-foreground">${(uni.costOfAttendance / 1000).toFixed(1)}k</div>
            <p className="mt-1 text-xs text-muted-foreground">Tuition, fees, room & board (approximate)</p>
          </div>
          <div className="rounded-md border border-border bg-paper/60 p-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">4-Year Total</div>
            <div className="serif mt-3 text-3xl text-foreground">${(uni.costOfAttendance * 4 / 1000).toFixed(1)}k</div>
            <p className="mt-1 text-xs text-muted-foreground">Before aid and scholarships</p>
          </div>
        </div>
      </section>

      {/* Major Offerings */}
      <section className="mt-12 rounded-lg border border-border bg-card p-6 sm:p-8">
        <p className="eyebrow">// Academic Programs</p>
        <h3 className="serif mt-2 text-2xl text-foreground">Popular Majors</h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {uni.majorOfferings.map((major) => (
            <div key={major} className="flex items-center gap-2 text-sm">
              <span className="text-primary">→</span>
              <span className="text-foreground">{major}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Campus Tour & Visit */}
      <section className="mt-12 rounded-lg border border-border bg-primary/5 p-6 sm:p-8">
        <p className="eyebrow">// Campus Visit</p>
        <h3 className="serif mt-2 text-2xl text-foreground">Virtual Tour & Information</h3>
        <p className="mt-4 text-sm text-muted-foreground">
          Get an inside look at {uni.name}'s campus and learn more about student life.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={uni.virtualTourUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            🎥 Virtual Tour
          </a>
          <a
            href={`https://www.google.com/maps/search/${encodeURIComponent(uni.name + " " + uni.city)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            📍 Location on Map
          </a>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="serif mt-1 text-2xl text-foreground">{value}</div>
    </div>
  );
}

function RoadmapBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="font-mono text-[10px] uppercase tracking-widest text-primary">// {title}</div>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90">{body}</p>
    </div>
  );
}
