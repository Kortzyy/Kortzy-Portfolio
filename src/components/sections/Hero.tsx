// src/components/sections/Hero.tsx
import { Fragment } from "react";
import Image from "next/image";
import { profile } from "@/data/portfolio";
import { Icon } from "@/components/ui/Icon";

const contactLink = "inline-flex min-h-[44px] items-center gap-2 text-ink-3 transition-colors hover:text-ink";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="pb-20 pt-10 sm:pb-24 sm:pt-16">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              className="animate-rise-in text-5xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl xl:text-7xl"
            >
              Kurt Russel
              <br />
              Zarate
            </h1>

            {/* Each role stays whole with its dot, so a narrow screen wraps after a dot, never inside a role. */}
            <p className="mt-5 animate-rise-in text-lg font-medium text-ink-2 [animation-delay:60ms]">
              {profile.focusRoles.map((role, index) => (
                <Fragment key={role}>
                  <span className="whitespace-nowrap">
                    {role}
                    {index < profile.focusRoles.length - 1 ? " ·" : ""}
                  </span>
                  {index < profile.focusRoles.length - 1 ? " " : ""}
                </Fragment>
              ))}
            </p>

            <p className="mt-8 max-w-xl animate-rise-in text-xl leading-snug text-ink [animation-delay:120ms] sm:text-2xl">
              {profile.headline}
            </p>

            <p className="mt-4 max-w-xl animate-rise-in text-base leading-relaxed text-ink-3 [animation-delay:180ms] sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-8 flex animate-rise-in flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:flex-wrap">
              <a href="#projects" className="btn-primary">
                View my projects
                <Icon name="arrow-right" size={16} />
              </a>
              <a href={profile.cvPath} download={profile.cvFileName} className="btn-secondary">
                <Icon name="download" size={16} />
                Download CV
                <span className="text-xs font-normal opacity-70">PDF</span>
              </a>
            </div>

            <ul className="mt-4 flex animate-rise-in flex-wrap gap-x-6 text-sm [animation-delay:300ms]">
              <li>
                <a href={`mailto:${profile.email}`} className={contactLink}>
                  <Icon name="mail" size={16} />
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className={contactLink}>
                  <Icon name="github" size={16} />
                  GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            {/* Under the text (phones, tablets) the photo lines up with the text's left edge. */}
            <div className="relative aspect-[4/5] max-w-[22rem] animate-rise-in overflow-hidden rounded-md bg-ink [animation-delay:150ms] lg:max-w-none">
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 352px"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
