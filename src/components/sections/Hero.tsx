// src/components/sections/Hero.tsx
import Image from "next/image";
import { experience, profile } from "@/data/portfolio";
import { Icon } from "@/components/ui/Icon";

const latest = experience[0];

const facts = [
  { term: "Looking for", detail: profile.openTo },
  {
    term: "Latest role",
    detail: latest ? `${latest.role} (${latest.employmentType.split(" /")[0]}), ${latest.organization} · ${latest.period}` : "",
  },
  { term: "Education", detail: "BSIT, The National Teachers College · 2023–2027" },
  { term: "Based in", detail: profile.location },
];

/** Keeps the date after the last " · " on one line, so "2023–2027" or "August 2026" is never split. */
function KeepDateTogether({ text }: { text: string }) {
  const at = text.lastIndexOf(" · ");
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}&nbsp;·{" "}
      <span className="whitespace-nowrap">{text.slice(at + 3)}</span>
    </>
  );
}

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="pb-16 pt-10 sm:pb-20 sm:pt-16">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="label animate-rise-in">BSIT student · Portfolio</p>

            <h1
              id="hero-heading"
              className="mt-4 animate-rise-in text-5xl font-semibold leading-[1.02] tracking-tight text-ink [animation-delay:60ms] sm:text-6xl xl:text-7xl"
            >
              Kurt Russel
              <br />
              B. Zarate
            </h1>

            <p className="mt-5 animate-rise-in font-mono text-sm text-ink-2 [animation-delay:120ms] sm:text-base">
              {profile.focusRoles.join("  /  ")}
            </p>

            <p className="mt-8 max-w-xl animate-rise-in text-2xl font-medium leading-snug tracking-tight text-ink [animation-delay:180ms] sm:text-3xl">
              {profile.headline}
            </p>

            <p className="mt-4 max-w-xl animate-rise-in text-base leading-relaxed text-ink-3 [animation-delay:240ms] sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-8 flex animate-rise-in flex-col gap-3 [animation-delay:300ms] sm:flex-row sm:flex-wrap">
              <a href="#projects" className="btn-primary">
                View my projects
                <Icon name="arrow-right" size={16} />
              </a>
              <a href={profile.cvPath} download={profile.cvFileName} className="btn-secondary">
                <Icon name="download" size={16} />
                Download CV
                <span className="font-mono text-xs font-normal opacity-70">PDF</span>
              </a>
            </div>

            <div className="mt-6 flex animate-rise-in flex-wrap items-center gap-x-5 gap-y-2 text-sm [animation-delay:360ms]">
              <span className="inline-flex items-center gap-2 font-medium text-ok">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok" />
                Open to {profile.openTo}
              </span>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-ink-3 hover:text-ink">
                <Icon name="mail" size={16} />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-3 hover:text-ink"
              >
                <Icon name="github" size={16} />
                GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative max-w-[22rem] animate-rise-in [animation-delay:150ms] lg:ml-auto lg:mr-0 lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-ink">
                <Image
                  src={profile.photo.src}
                  alt={profile.photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 352px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-xs text-ink-3">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="map-pin" size={14} />
                  {profile.location}
                </span>
                <span>Class of 2027</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-1 border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.term} className="border-b border-line py-4 sm:pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
              <dt className="label">{fact.term}</dt>
              <dd className="mt-1.5 text-base font-medium text-ink">
                <KeepDateTogether text={fact.detail} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
