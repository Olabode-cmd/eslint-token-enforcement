import { SiteHeader } from "./components/site-header.tsx";
import { SignupForm } from "./components/signup-form.tsx";
import { LogoStrip } from "./components/logo-strip.tsx";
import { BoardPreview } from "./components/board-preview.tsx";
import { FeatureGrid } from "./components/feature-grid.tsx";
import { Testimonial } from "./components/testimonial.tsx";
import { SiteFooter } from "./components/site-footer.tsx";

const HIGHLIGHTS = [
  "Set up your first board in under five minutes",
  "Unlimited projects and teammates on every plan",
  "Cancel any time, keep your data",
];

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0 text-ok"
      aria-hidden="true"
    >
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <SiteHeader />

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-block rounded-sm bg-blue-700 px-3 py-1 text-xs font-medium text-brand">
              Acme Header
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Run your projects without the <span className="text-brand">busywork</span>.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted">
              Plan, track and ship in one place. Invite your team and get your
              first board running in minutes.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {HIGHLIGHTS.map((text) => (
                <li key={text} className="flex gap-3">
                  <CheckIcon />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center lg:justify-end">
            <SignupForm />
          </div>
        </section>

        <LogoStrip />
        <BoardPreview />
        <FeatureGrid />
        <Testimonial />
      </main>

      <SiteFooter />
    </div>
  );
}
