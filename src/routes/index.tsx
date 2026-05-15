import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { UNIVERSITIES } from "@/lib/universities";
import { MOCK_CANVAS_STUDENTS } from "@/lib/mock-canvas";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "College Strategy Engine — Find your best-fit schools" },
      { name: "description", content: "Match your profile to universities and get a personalized application roadmap in minutes." },
      { property: "og:title", content: "College Strategy Engine" },
      { property: "og:description", content: "Match your profile to universities and get a personalized application roadmap in minutes." },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showCanvasSelector, setShowCanvasSelector] = useState(false);
  const navigate = useNavigate();

  const VALID_USERNAME = import.meta.env.VITE_AUTH_USERNAME || "";
  const VALID_PASSWORD = import.meta.env.VITE_AUTH_PASSWORD || "";

  const handleLogin = () => {
    if (!VALID_USERNAME || !VALID_PASSWORD) {
      alert("Authentication not configured. Please set environment variables.");
      return;
    }
    if (usernameInput === VALID_USERNAME && passwordInput === VALID_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert("Invalid username or password");
    }
  };

  const handleCanvasConnect = (studentId: string) => {
    // Store the selected Canvas student in localStorage
    localStorage.setItem("canvasStudentId", studentId);
    // Navigate to the app with pre-filled Canvas data
    navigate({ to: "/app" });
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 bg-background">
        <div className="w-full max-w-md rounded-lg border border-border bg-card p-8 shadow-sm">
          <h1 className="serif text-3xl text-foreground text-center">Private Demo Access</h1>
          <div className="mt-8 space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-foreground mb-2">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                placeholder="Enter username"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                placeholder="Enter password"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <button
            onClick={handleLogin}
            className="mt-6 w-full rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  if (showCanvasSelector) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 bg-background">
        <div className="w-full max-w-2xl rounded-lg border border-border bg-card p-8 shadow-sm">
          <h1 className="serif text-3xl text-foreground">Connect to Canvas</h1>
          <p className="mt-2 text-muted-foreground">Select a student to load their Canvas data (mock demo)</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_CANVAS_STUDENTS.map((student) => (
              <div key={student.id} className="rounded-lg border border-border bg-paper/50 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="serif text-lg text-foreground">{student.name}</h3>
                    <p className="text-xs text-muted-foreground">{student.email}</p>
                    <div className="mt-3 space-y-1 text-sm">
                      <div className="font-mono text-primary">
                        GPA: <span className="text-foreground font-semibold">{student.gpa}</span>
                      </div>
                      <div className="font-mono text-primary">
                        SAT: <span className="text-foreground font-semibold">{student.sat}</span>
                      </div>
                      <div className="mt-2 inline-block rounded-full bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground capitalize">
                        {student.tier === "excellent" && "🌟 Excellent"}
                        {student.tier === "average" && "📊 Average"}
                        {student.tier === "struggling" && "⚠️ Needs Help"}
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleCanvasConnect(student.id)}
                  className="mt-4 w-full rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Select & Continue →
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowCanvasSelector(false)}
            className="mt-6 text-sm text-muted-foreground hover:text-foreground"
          >
            ← Back to intro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <p className="eyebrow">// AI-powered admissions intelligence</p>
        <h1 className="serif mt-4 max-w-3xl text-5xl leading-[1.05] text-foreground sm:text-7xl">
          Find your <em className="text-primary">best-fit</em> schools — with a plan to get in.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Tell us your GPA, scores, interests, and what you actually want out of college.
          We rank the schools where you fit — and give you a personalized roadmap for each.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/app"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            Start your match →
          </Link>
          <button
            onClick={() => setShowCanvasSelector(true)}
            className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            🔗 Connect to Canvas
          </button>
          <Link
            to="/schools"
            className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Browse schools
          </Link>
        </div>

        {/* Stat row */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-4">
          {[
            { k: "20+", v: "Universities profiled" },
            { k: "8", v: "Match factors" },
            { k: "3", v: "Tiers: reach · target · likely" },
            { k: "<60s", v: "From profile to plan" },
          ].map((s) => (
            <div key={s.v}>
              <div className="serif text-3xl text-foreground">{s.k}</div>
              <div className="eyebrow mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-paper/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="eyebrow">// 01 · How it works</p>
          <h2 className="serif mt-3 text-4xl text-foreground sm:text-5xl">Three steps.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Build your profile", d: "GPA, test scores, interests, and what kind of campus you actually want." },
              { n: "02", t: "See your matches", d: "Schools ranked by fit, sorted into reach, target, and likely tiers." },
              { n: "03", t: "Get your roadmap", d: "Per-school strategy: academic moves, essay angle, timeline." },
            ].map((s) => (
              <div key={s.n} className="rounded-lg border border-border bg-card p-6">
                <div className="font-mono text-xs tracking-widest text-primary">{s.n}</div>
                <h3 className="serif mt-3 text-2xl text-foreground">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured schools */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">// 02 · In our database</p>
            <h2 className="serif mt-3 text-4xl text-foreground sm:text-5xl">A curated set of schools.</h2>
          </div>
          <Link to="/schools" className="hidden text-sm font-medium text-primary hover:underline sm:inline">
            See all →
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {UNIVERSITIES.slice(0, 6).map((u) => (
            <Link
              key={u.id}
              to="/school/$schoolId"
              params={{ schoolId: u.id }}
              className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="serif text-xl text-foreground">{u.name}</h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {u.region}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{u.city}</p>
              <p className="mt-3 text-sm text-foreground/80">{u.vibe}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {u.topInterests.slice(0, 3).map((i) => (
                  <span key={i} className="rounded-sm bg-secondary px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary-foreground">
                    {i}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="serif text-3xl sm:text-4xl">Ready to see your matches?</h2>
            <p className="mt-2 text-primary-foreground/80">Takes about a minute. No account required.</p>
          </div>
          <Link
            to="/app"
            className="inline-flex items-center justify-center rounded-md bg-background px-5 py-3 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent"
          >
            Start your match →
          </Link>
        </div>
      </section>
    </div>
  );
}
