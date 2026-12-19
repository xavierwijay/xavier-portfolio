"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "../lib/content";

const labels = ["Work", "About", "Expertise"];

export function Navigation() {
  const path = usePathname();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]"),
    );
    let lastY = window.scrollY;
    function update() {
      const bar = header.current;
      const center = bar ? bar.offsetTop + bar.offsetHeight / 2 : 55;
      if (bar && (Math.abs(scrollY - lastY) > 12 || scrollY < 100)) {
        const atAnchor = sections.some(
          (s) => Math.abs(s.getBoundingClientRect().top) < 6,
        );
        bar.dataset.away = String(
          scrollY > lastY && scrollY > 100 && !atAnchor,
        );
        lastY = scrollY;
      }
      const current = sections.findLast(
        (s) => s.getBoundingClientRect().top <= innerHeight * 0.32,
      );
      const behind = sections.findLast(
        (s) => s.getBoundingClientRect().top <= center,
      );
      setScrolled(scrollY > 42);
      setDark(behind?.dataset.tone === "dark");
      setActive(current?.dataset.section ?? "");
    }
    function close(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        toggle.current?.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    const observer = new ResizeObserver(update);
    sections.forEach((section) => observer.observe(section));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      observer.disconnect();
      if (header.current) delete header.current.dataset.away;
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [path]);

  return (
    <header
      className={`mast ${scrolled ? "scrolled" : ""} ${dark ? "inverse" : ""} ${open ? "open" : ""}`}
      ref={header}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <svg className="lens" width="0" height="0" aria-hidden="true">
        <filter id="glass-edge" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".018"
            numOctaves="1"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <Link className="brand" href="/#top" aria-label="Xavier home">
        <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
          <path
            fill="currentColor"
            d="M0 3h10l8 10 8-10h10L23 18l13 15H26l-8-10-8 10H0l13-15Z"
          />
          <path fill="var(--accent)" d="M26 3h10L23 18l-5-5Z" />
        </svg>
        {site.name}.
      </Link>
      <button
        type="button"
        className="glass circle toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        ref={toggle}
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="main-nav" className="glass" aria-label="Main">
        {labels.map((label) => (
          <Link
            key={label}
            href={"/#" + label.toLowerCase()}
            aria-current={active === label ? "location" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link
        className="pill contact-button"
        href={
          path === "/" || path.startsWith("/work/") ? "#contact" : "/#contact"
        }
        aria-current={active === "Contact" ? "location" : undefined}
      >
        Contact <ArrowUpRight size={18} />
      </Link>
    </header>
  );
}
