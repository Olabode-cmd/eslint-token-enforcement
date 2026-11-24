import type { ReactNode } from "react";

type Feature = { title: string; body: string; icon: ReactNode };

const ICON_PROPS = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const FEATURES: Feature[] = [
  {
    title: "Plan together",
    body: "Break goals into tasks, assign owners and set due dates in a shared workspace.",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M8 2v4M16 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    title: "Automate the routine",
    body: "Move cards, ping owners and close out work automatically when conditions are met.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
      </svg>
    ),
  },
  {
    title: "Stay in the loop",
    body: "Comments, mentions and digests keep everyone informed without extra meetings.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: "Report with confidence",
    body: "Live dashboards show progress, workload and risks before they become problems.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M3 3v18h18M7 15l4-4 3 3 5-6" />
      </svg>
    ),
  },
  {
    title: "Connect your tools",
    body: "Sync with Slack, GitHub, Google Calendar and more than 80 other integrations.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
      </svg>
    ),
  },
  {
    title: "Secure by default",
    body: "Single sign-on, audit logs and granular permissions come with every plan.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
      </svg>
    ),
  },
];

export function FeatureGrid() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight">
          Built for how teams actually work
        </h2>
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li key={feature.title}>
              <span className="grid size-10 place-items-center rounded-md bg-tint text-brand">
                {feature.icon}
              </span>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
