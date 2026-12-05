// src/components/sections/Certificates.tsx
"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { certificateCategories, certificates } from "@/data/portfolio";
import type { Certificate } from "@/types";
import { Section, TagList } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type Filter = (typeof certificateCategories)[number]["value"];

const INITIAL_COUNT = 6;

const sorted = [...certificates].sort((a, b) => b.sortDate.localeCompare(a.sortDate));

const categoryLabel: Record<Certificate["category"], string> = {
  course: "Online course",
  training: "Bootcamp / event",
  award: "Award",
};

function issuerLine(cert: Certificate) {
  return cert.platform && cert.platform !== cert.issuer ? `${cert.issuer} · via ${cert.platform}` : cert.issuer;
}

export default function Certificates() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = useMemo(
    () => (filter === "all" ? sorted : sorted.filter((cert) => cert.category === filter)),
    [filter],
  );
  const shown = expanded ? visible : visible.slice(0, INITIAL_COUNT);
  const viewable = useMemo(() => visible.filter((cert) => cert.image), [visible]);
  const openIndex = viewable.findIndex((cert) => cert.id === openId);
  const current = openIndex >= 0 ? viewable[openIndex] : null;

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: certificates.length };
    certificates.forEach((cert) => {
      result[cert.category] = (result[cert.category] ?? 0) + 1;
    });
    return result;
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (viewable.length === 0 || openIndex < 0) return;
      const next = (openIndex + direction + viewable.length) % viewable.length;
      setOpenId(viewable[next].id);
    },
    [openIndex, viewable],
  );

  // Open/close the native dialog (it traps focus and closes on Escape by itself).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
  }, [current]);

  useEffect(() => {
    if (!current) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [current, step]);

  return (
    <Section
      id="certificates"
      index="05"
      label="Certificates"
      title="Certificates & awards"
      intro={
        <>
          {certificates.length} certificates and awards, newest first. Online course certificates link to Coursera’s
          own verification page.
        </>
      }
      stacked
    >
      <div role="group" aria-label="Filter certificates" className="flex flex-wrap gap-2">
        {certificateCategories.map((category) => {
          const active = filter === category.value;
          return (
            <button
              key={category.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category.value)}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-2 rounded border px-3.5 text-sm font-medium transition-colors",
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-line-strong bg-surface text-ink-2 hover:border-ink hover:text-ink",
              )}
            >
              {category.label}
              <span className={cn("font-mono text-xs", active ? "text-paper/70" : "text-ink-4")}>
                {counts[category.value] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} of {visible.length} items
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((cert) => (
          <li key={cert.id} className="flex flex-col overflow-hidden rounded-md border border-line bg-surface">
            {cert.image ? (
              <button
                type="button"
                onClick={() => setOpenId(cert.id)}
                className="group relative block aspect-[4/3] overflow-hidden border-b border-line bg-paper-2"
              >
                <Image
                  src={`/certificates/${cert.image}-thumb.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded border border-line bg-surface px-2 py-1 text-xs font-medium text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Icon name="expand" size={13} />
                  View
                </span>
                <span className="sr-only">View certificate: {cert.title}</span>
              </button>
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 border-b border-line bg-paper-2 p-6 text-center">
                <Icon name="award" size={28} className="text-ink-3" />
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">Listed on CV</p>
              </div>
            )}

            <div className="flex flex-1 flex-col gap-3 p-5">
              <p className="label">
                {categoryLabel[cert.category]} · {cert.date}
              </p>
              <h3 className="text-base font-semibold leading-snug text-ink">{cert.title}</h3>
              <p className="text-sm text-ink-3">{issuerLine(cert)}</p>
              {cert.note ? <p className="text-sm font-medium text-ink-2">{cert.note}</p> : null}
              <TagList items={cert.topics} label="Topics" />
              {cert.image || cert.verifyUrl ? (
                <div className="mt-auto flex flex-wrap gap-x-5 border-t border-line pt-3">
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() => setOpenId(cert.id)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent"
                    >
                      <Icon name="expand" size={15} />
                      View
                      <span className="sr-only">certificate: {cert.title}</span>
                    </button>
                  ) : null}
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                    >
                      <Icon name="shield-check" size={15} />
                      Verify
                      <span className="sr-only">{cert.title} on Coursera (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      {visible.length > INITIAL_COUNT ? (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="btn-ghost"
          >
            {expanded ? "Show fewer" : `Show all ${visible.length}`}
            <Icon name="chevron-right" size={16} className={cn("transition-transform", expanded ? "-rotate-90" : "rotate-90")} />
          </button>
        </div>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-labelledby="certificate-dialog-title"
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          // Click on the backdrop closes the dialog.
          if (event.target === event.currentTarget) setOpenId(null);
        }}
        className="w-[min(64rem,calc(100vw-2rem))] max-w-none rounded-md bg-surface p-0 text-ink shadow-none"
      >
        {current && current.image ? (
          <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
              <div className="min-w-0">
                <p className="label">
                  {categoryLabel[current.category]} · {current.date}
                  <span className="ml-2 text-ink-4">
                    {openIndex + 1}/{viewable.length}
                  </span>
                </p>
                <h3 id="certificate-dialog-title" className="mt-1 text-base font-semibold leading-snug sm:text-lg">
                  {current.title}
                </h3>
                <p className="mt-0.5 text-sm text-ink-3">{issuerLine(current)}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-line-strong hover:border-ink"
              >
                <Icon name="close" size={18} />
                <span className="sr-only">Close</span>
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-auto bg-paper-2 p-3 sm:p-5">
              <Image
                key={current.id}
                src={`/certificates/${current.image}.webp`}
                alt={`Certificate: ${current.title}, issued by ${current.issuer}, ${current.date}`}
                width={current.imageSize?.width ?? 1600}
                height={current.imageSize?.height ?? 1200}
                sizes="(min-width: 1024px) 64rem, 100vw"
                loading="eager"
                className="mx-auto h-auto max-h-[70dvh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded border border-line-strong hover:border-ink"
                >
                  <Icon name="chevron-left" size={18} />
                  <span className="sr-only">Previous certificate</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded border border-line-strong hover:border-ink"
                >
                  <Icon name="chevron-right" size={18} />
                  <span className="sr-only">Next certificate</span>
                </button>
              </div>
              {current.verifyUrl ? (
                <a
                  href={current.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  <Icon name="shield-check" size={15} />
                  Verify on Coursera
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </Section>
  );
}
