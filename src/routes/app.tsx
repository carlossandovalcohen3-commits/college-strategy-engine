import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  INTERESTS,
  REGIONS,
  CLIMATES,
  SETTINGS,
  SIZES,
  type Region,
  type Climate,
  type Setting,
  type Size,
} from "@/lib/universities";
import { rankMatches, type Profile } from "@/lib/engine";
import { DEMO_PROFILE, loadProfile, saveProfile } from "@/lib/profile-store";
import { getCanvasStudent } from "@/lib/mock-canvas";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Find your matches — College Strategy Engine" },
      { name: "description", content: "Build your profile and see ranked university matches." },
    ],
  }),
  component: AppPage,
});

function AppPage() {
  const [profile, setProfile] = useState<Profile>({
    name: "",
    gpa: 0,
    sat: null,
    interests: [],
    regions: [],
    climate: "Any",
    setting: "Any",
    size: "Any",
    major: "",
    maxCost: undefined,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if Canvas student was selected
    const canvasStudentId = localStorage.getItem("canvasStudentId");
    if (canvasStudentId) {
      const canvasStudent = getCanvasStudent(canvasStudentId);
      if (canvasStudent) {
        // Load Canvas data into profile
        setProfile({
          name: canvasStudent.name,
          gpa: canvasStudent.gpa,
          sat: canvasStudent.sat,
          interests: [],
          regions: [],
          climate: "Any",
          setting: "Any",
          size: "Any",
          major: "",
          maxCost: undefined,
        });
        // Clear the Canvas student ID so it doesn't auto-load again
        localStorage.removeItem("canvasStudentId");
        return;
      }
    }
    
    // Otherwise load saved profile
    const saved = loadProfile();
    if (saved) {
      setProfile(saved);
      setSubmitted(true);
    }
  }, []);

  const matches = useMemo(() => (submitted ? rankMatches(profile, 8) : []), [submitted, profile]);

  function toggle<T>(arr: T[], v: T): T[] {
    return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
  }

  function submit() {
    setError(null);
    if (!profile.gpa || profile.gpa < 0 || profile.gpa > 4.0) {
      setError("Enter a valid GPA between 0.0 and 4.0");
      return;
    }
    if (profile.interests.length === 0) {
      setError("Pick at least one interest");
      return;
    }
    saveProfile(profile);
    setSubmitted(true);
    setTimeout(() => {
      document.getElementById("matches")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  function loadDemo() {
    setProfile(DEMO_PROFILE);
    setSubmitted(true);
    saveProfile(DEMO_PROFILE);
    setTimeout(() => document.getElementById("matches")?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">// 01 · Student profile</p>
          <h1 className="serif mt-2 text-4xl text-foreground sm:text-5xl">
            Tell us about yourself.
          </h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            We'll match you against our school dataset and rank by fit.
          </p>
        </div>
        <button
          onClick={loadDemo}
          className="hidden shrink-0 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent sm:inline-flex"
        >
          ⚡ Load demo
        </button>
      </div>

      {/* FORM */}
      <div className="mt-8 rounded-lg border border-border bg-card p-6 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Name (optional)">
            <input
              value={profile.name ?? ""}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              placeholder="Your name"
              className="form-input"
            />
          </Field>
          <Field label="Unweighted GPA (0.0 – 4.0)">
            <input
              type="number"
              min={0}
              max={4}
              step={0.01}
              value={profile.gpa || ""}
              onChange={(e) => setProfile({ ...profile, gpa: parseFloat(e.target.value) || 0 })}
              placeholder="e.g. 3.72"
              className="form-input"
            />
          </Field>
          <Field label="SAT score (optional)">
            <input
              type="number"
              min={400}
              max={1600}
              step={10}
              value={profile.sat ?? ""}
              onChange={(e) => setProfile({ ...profile, sat: e.target.value ? parseInt(e.target.value) : null })}
              placeholder="e.g. 1380"
              className="form-input"
            />
          </Field>
          <div />
        </div>

        <div className="mt-8">
          <Label>What do you want to study? (type freely)</Label>
          <input
            type="text"
            value={profile.major ?? ""}
            onChange={(e) => setProfile({ ...profile, major: e.target.value })}
            placeholder="e.g. Computer Science, Biology, Business Administration, etc."
            className="form-input mt-3"
          />
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <Field label="Max annual cost (optional)">
            <input
              type="number"
              min={0}
              step={1000}
              value={profile.maxCost ?? ""}
              onChange={(e) => setProfile({ ...profile, maxCost: e.target.value ? parseInt(e.target.value) : undefined })}
              placeholder="e.g. 60000"
              className="form-input"
            />
          </Field>
          <div />
        </div>

        <div className="mt-8">
          <Label>Interests & activities</Label>
          <div className="mt-3 flex flex-wrap gap-2">
            {INTERESTS.map((i) => {
              const on = profile.interests.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => setProfile({ ...profile, interests: toggle(profile.interests, i) })}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-all ${
                    on
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/40"
                  }`}
                >
                  {i}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          <Label>Region preference (pick any)</Label>
          <div className="mt-3 flex flex-wrap gap-2">
            {REGIONS.map((r) => {
              const on = profile.regions.includes(r as Region);
              return (
                <button
                  key={r}
                  onClick={() => setProfile({ ...profile, regions: toggle(profile.regions, r) })}
                  className={`rounded-md border px-3 py-1.5 text-sm transition-all ${
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/40"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <Field label="Climate">
            <Select
              value={profile.climate}
              onChange={(v) => setProfile({ ...profile, climate: v as Climate | "Any" })}
              options={["Any", ...CLIMATES]}
            />
          </Field>
          <Field label="Setting">
            <Select
              value={profile.setting}
              onChange={(v) => setProfile({ ...profile, setting: v as Setting | "Any" })}
              options={["Any", ...SETTINGS]}
            />
          </Field>
          <Field label="Size">
            <Select
              value={profile.size}
              onChange={(v) => setProfile({ ...profile, size: v as Size | "Any" })}
              options={["Any", ...SIZES]}
            />
          </Field>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
          <button
            onClick={submit}
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {submitted ? "Recalculate matches" : "Calculate matches →"}
          </button>
          <button
            onClick={loadDemo}
            className="rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent sm:hidden"
          >
            ⚡ Demo
          </button>
          {error && <span className="text-sm text-destructive">{error}</span>}
        </div>
      </div>

      {/* CANVAS DATA DISPLAY */}
      {profile.name && localStorage.getItem("canvasStudentId") === null && profile.gpa >= 2.5 && (
        <div className="mt-12 rounded-lg border border-border bg-paper/50 p-6 sm:p-8">
          <p className="eyebrow">// 02 · Canvas Integration</p>
          <h2 className="serif mt-2 text-3xl text-foreground sm:text-4xl">Loaded from Canvas</h2>
          <p className="mt-2 text-muted-foreground">This student's Canvas data was used to populate the profile above.</p>
          <div className="mt-6 space-y-4">
            <div className="rounded-md border border-border bg-card p-4">
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Profile Data</div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div>
                  <div className="text-xs text-muted-foreground">Student Name</div>
                  <div className="serif mt-1 text-lg text-foreground">{profile.name}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">GPA</div>
                  <div className="serif mt-1 text-lg text-foreground">{profile.gpa.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">SAT Score</div>
                  <div className="serif mt-1 text-lg text-foreground">{profile.sat || "Not available"}</div>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">👆 Now complete the form above by selecting your interests, preferred regions, campus setting, and what you want to study. Then calculate your matches!</p>
          </div>
        </div>
      )}

      {/* MATCHES */}
      {submitted && (
        <section id="matches" className="mt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">// 02 · Match dashboard</p>
              <h2 className="serif mt-2 text-3xl text-foreground sm:text-4xl">Your top matches</h2>
            </div>
            <p className="hidden font-mono text-[11px] uppercase tracking-widest text-muted-foreground sm:block">
              GPA {profile.gpa.toFixed(2)} {profile.sat ? ` · SAT ${profile.sat}` : ""} · {profile.interests.length} interests
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {matches.map((m, i) => (
              <MatchCard key={m.uni.id} match={m} rank={i + 1} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{children}</div>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="form-input cursor-pointer appearance-none bg-card pr-8"
    >
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}

import type { Match } from "@/lib/engine";

function MatchCard({ match, rank }: { match: Match; rank: number }) {
  const tierColor =
    match.tier === "Likely" ? "text-success" : match.tier === "Target" ? "text-primary" : "text-gold";
  const fillBg =
    match.tier === "Likely" ? "bg-success" : match.tier === "Target" ? "bg-primary" : "bg-gold";

  return (
    <Link
      to="/school/$schoolId"
      params={{ schoolId: match.uni.id }}
      className="group block rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            #{rank} · <span className={tierColor}>{match.tier}</span>
          </div>
          <h3 className="serif mt-1 text-2xl text-foreground group-hover:text-primary">
            {match.uni.name}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">{match.uni.city} · {match.uni.region}</p>
        </div>
        <div className="text-right">
          <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Match</div>
          <div className={`serif text-3xl ${tierColor}`}>{match.score.toFixed(0)}%</div>
        </div>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full ${fillBg} transition-all duration-700`}
          style={{ width: `${match.score}%` }}
        />
      </div>

      <p className="mt-4 text-sm text-foreground/80">{match.uni.vibe}</p>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
        <Stat label="Req. GPA" value={match.uni.reqGpa.toFixed(2)} />
        <Stat
          label="GPA gap"
          value={match.gpaGap > 0 ? `−${match.gpaGap.toFixed(2)}` : `+${Math.abs(match.gpaGap).toFixed(2)}`}
          tone={match.gpaGap > 0 ? "warn" : "good"}
        />
      </div>

      {match.matchedInterests.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {match.matchedInterests.map((t) => (
            <span key={t} className="rounded-sm bg-secondary px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary-foreground">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 inline-flex items-center text-sm font-medium text-primary">
        View strategy →
      </div>
    </Link>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "good" | "warn" }) {
  const c = tone === "good" ? "text-success" : tone === "warn" ? "text-gold" : "text-foreground";
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className={`mt-0.5 font-medium ${c}`}>{value}</div>
    </div>
  );
}
