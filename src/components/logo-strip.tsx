const COMPANIES = ["Northwind", "Globex", "Initech", "Umbra", "Hooli", "Stark & Co"];

export function LogoStrip() {
  return (
    <section className="border-y border-line">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="text-center text-sm text-muted">
          Trusted by teams at over 4,000 companies
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {COMPANIES.map((name) => (
            <li key={name} className="text-lg font-bold tracking-tight text-muted">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
