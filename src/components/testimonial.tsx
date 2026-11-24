export function Testimonial() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <blockquote className="text-2xl font-medium leading-snug tracking-tight md:text-3xl">
          “We replaced three tools and a weekly status meeting. Acme is the
          first thing our whole team opens in the morning.”
        </blockquote>
        <p className="mt-6 text-sm text-paper/70">
          Priya Raman, VP of Operations at Northwind
        </p>
        <a
          href="/"
          className="mt-8 inline-block rounded-md bg-brand px-5 py-3 text-sm font-medium text-paper hover:bg-paper hover:text-ink"
        >
          Start your free trial
        </a>
      </div>
    </section>
  );
}
