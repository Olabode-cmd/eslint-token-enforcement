import { useState, type FormEvent } from "react";

// Demo file: each marked line below bypasses the design tokens in a
// different way. `bun run lint` flags all of them.

export function SignupForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const invalid = submitted && !email.includes("@");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-sm rounded-md border border-line bg-paper p-6"
    >
      <h2 className="text-xl font-bold tracking-tight">Create your account</h2>
      <p className="mt-1 text-sm text-muted">Free for 14 days. No card needed.</p>

      <label className="mt-6 block text-sm font-medium" htmlFor="name">
        Full name
      </label>
      <input
        id="name"
        type="text"
        autoComplete="name"
        className="mt-1 w-full rounded-md border border-line px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" // palette class
      />

      <label className="mt-4 block text-sm font-medium" htmlFor="email">
        Work email
      </label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className={`mt-1 w-full rounded-md border px-3 py-2 text-sm ${
          invalid ? "border-[#dc2626]" : "border-line" // hex inside a template literal
        }`}
      />
      {invalid && (
        <p className="mt-1 text-xs" style={{ color: "rgb(220, 38, 38)" }}>
          Enter a valid email address.
        </p>
      )}

      <button
        type="submit"
        className="mt-6 w-full rounded-md bg-[#2563eb] px-4 py-2 text-sm font-medium text-paper" // raw hex
      >
        Create account
      </button>

      <p className="mt-4 text-center text-xs text-muted">
        By signing up you agree to our Terms and Privacy Policy.
      </p>
    </form>
  );
}
