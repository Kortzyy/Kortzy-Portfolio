// src/components/sections/Contact.tsx
"use client";
import { useState, type FormEvent } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { Icon } from "@/components/ui/Icon";

type FieldErrors = Partial<Record<"name" | "message", string>>;

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the email stays visible to copy by hand.
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/25 px-4 text-sm font-medium text-night-fg transition-colors hover:border-night-fg"
    >
      <Icon name={copied ? "check" : "copy"} size={16} />
      {copied ? "Copied" : "Copy email"}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}

export function Contact() {
  const [errors, setErrors] = useState<FieldErrors>({});

  // There is no backend: the form composes an email in the visitor's own mail app.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const organization = String(data.get("organization") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!message) nextErrors.message = "Please write a short message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = event.currentTarget.querySelector<HTMLElement>(
        nextErrors.name ? "#contact-name" : "#contact-message",
      );
      firstInvalid?.focus();
      return;
    }

    const subject = organization ? `OJT / internship inquiry from ${organization}` : `Message from ${name}`;
    const body = `${message}\n\n— ${name}${organization ? `, ${organization}` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const fieldClass =
    "w-full rounded border border-white/20 bg-white/[0.04] px-3.5 py-3 text-[15px] text-night-fg placeholder:text-white/60 transition-colors focus:border-accent-onDark focus:outline-none";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-dark border-t border-white/10 bg-night py-20 text-night-fg sm:py-24">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6" data-reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-white/70">
            <span className="text-accent-onDark">06</span>
            <span aria-hidden="true"> / </span>
            Contact
          </p>
          <h2 id="contact-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Hiring an OJT trainee or intern?
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            I’m open to {profile.openTo} in data analysis, quality assurance, or software development. Email is the
            fastest way to reach me.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-3 break-all text-xl font-semibold text-night-fg underline decoration-white/30 underline-offset-8 transition-colors hover:decoration-accent-onDark sm:text-2xl"
          >
            {profile.email}
            <Icon name="arrow-up-right" size={22} className="shrink-0" />
          </a>

          <div className="mt-6 flex flex-wrap gap-3">
            <CopyEmailButton />
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/25 px-4 text-sm font-medium text-night-fg transition-colors hover:border-night-fg"
            >
              <Icon name="github" size={16} />
              github.com/Kortzyy
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/25 px-4 text-sm font-medium text-night-fg transition-colors hover:border-night-fg"
              >
                <Icon name="linkedin" size={16} />
                LinkedIn
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-white/15 pt-6 text-sm">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.08em] text-white/60">Location</dt>
              <dd className="mt-1 text-night-fg">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.08em] text-white/60">Available for</dt>
              <dd className="mt-1 text-night-fg">{profile.openTo}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6" data-reveal>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-md border border-white/15 p-6 sm:p-8"
            aria-describedby="contact-form-note"
          >
            <h3 className="text-lg font-semibold">Send a message</h3>
            <p id="contact-form-note" className="mt-1 text-sm text-white/70">
              This opens your email app with the message filled in, addressed to {profile.email}.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium">
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={`${fieldClass} mt-2`}
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-1.5 text-sm text-[#FCA5A5]">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-organization" className="block text-sm font-medium">
                  Company or organization <span className="font-normal text-white/60">(optional)</span>
                </label>
                <input
                  id="contact-organization"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  className={`${fieldClass} mt-2`}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${fieldClass} mt-2 resize-y`}
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-1.5 text-sm text-[#FCA5A5]">
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>

            <button type="submit" className="btn mt-6 w-full bg-night-fg text-night hover:bg-white sm:w-auto">
              <Icon name="mail" size={16} />
              Open in email app
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark border-t border-white/10 bg-night text-night-fg">
      <div className="container-page flex flex-col gap-6 py-10 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded bg-night-fg font-mono text-[13px] font-medium tracking-wider text-night"
          >
            {profile.initials}
          </span>
          <div>
            <p className="text-sm font-semibold">Kurt Russel B. Zarate</p>
            <p className="text-xs text-white/60">
              © {year} · {profile.focusRoles.join(" · ")}
            </p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 text-sm text-white/75 xl:gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-flex min-h-[44px] items-center hover:text-night-fg xl:min-h-0">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/20 text-night-fg hover:border-night-fg"
          >
            <Icon name="mail" size={18} />
            <span className="sr-only">Email {profile.email}</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/20 text-night-fg hover:border-night-fg"
          >
            <Icon name="github" size={18} />
            <span className="sr-only">GitHub profile (opens in a new tab)</span>
          </a>
          {profile.linkedin ? (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/20 text-night-fg hover:border-night-fg"
            >
              <Icon name="linkedin" size={18} />
              <span className="sr-only">LinkedIn profile (opens in a new tab)</span>
            </a>
          ) : null}
          <a
            href="#top"
            className="ml-2 inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-sm text-white/75 hover:text-night-fg"
          >
            Back to top
            <Icon name="arrow-up-right" size={14} className="-rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}
