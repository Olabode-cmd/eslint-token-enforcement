const LINKS = ["Product", "Pricing", "Customers", "Docs"];

export function SiteHeader() {
  return (
    <>
      <div className="bg-ink px-6 py-2 text-center text-xs text-paper">
        New: timeline view is here.{" "}
        <a href="/" className="font-medium underline underline-offset-2">
          See what's new
        </a>
      </div>
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight"
          >
            <span className="grid size-7 place-items-center rounded-md bg-brand text-sm text-paper">
              A
            </span>
            Acme
          </a>
          <nav className="hidden gap-8 text-sm text-muted md:flex">
            {LINKS.map((label) => (
              <a key={label} href="/" className="hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="/" className="hidden text-sm font-medium sm:block">
              Sign in
            </a>
            <a
              href="/"
              className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-brand"
            >
              Get started
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
