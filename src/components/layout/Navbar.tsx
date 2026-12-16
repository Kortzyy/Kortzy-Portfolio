// src/components/layout/Navbar.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { Icon } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Border under the header once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = ["#top", ...navLinks.map((link) => link.href)]
      .map((selector) => document.querySelector<HTMLElement>(selector))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === "top" ? "" : `#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: close on Escape, lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu if the window grows to desktop width.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-paper/95 transition-colors supports-[backdrop-filter]:bg-paper/90",
        scrolled || open ? "border-line" : "border-transparent",
      )}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-6">
        <a href="#top" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded bg-ink font-mono text-[13px] font-medium tracking-wider text-paper transition-colors group-hover:bg-accent"
          >
            {profile.initials}
          </span>
          <span className="sr-only text-sm font-semibold tracking-tight sm:not-sr-only sm:whitespace-nowrap">Kurt Russel Zarate</span>
          <span className="sr-only"> (back to top)</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative inline-flex min-h-[44px] items-center px-3 text-sm transition-colors",
                    isActive ? "font-medium text-ink" : "text-ink-3 hover:text-ink",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3 bottom-2 h-px origin-left bg-accent transition-transform duration-200",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle className="lg:h-10 lg:w-10" />
          <a
            href={profile.cvPath}
            download={profile.cvFileName}
            className="btn-secondary hidden min-h-[44px] whitespace-nowrap px-4 sm:inline-flex lg:min-h-[40px]"
          >
            <Icon name="download" size={16} />
            Download CV
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-line-strong text-ink lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} size={20} />
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper lg:hidden"
      >
        <ul className="container-page divide-y divide-line py-2">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[56px] items-center justify-between text-lg font-medium text-ink"
              >
                <span>
                  <span className="mr-3 font-mono text-xs text-ink-4">{String(i + 1).padStart(2, "0")}</span>
                  {link.label}
                </span>
                <Icon name="arrow-right" size={18} className="text-ink-4" />
              </a>
            </li>
          ))}
        </ul>
        <div className="container-page pb-8 pt-4">
          <a href={profile.cvPath} download={profile.cvFileName} className="btn-primary w-full">
            <Icon name="download" size={16} />
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}
