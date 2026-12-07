"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { EMAIL, LINKS } from "@/app/site-chrome";

const MENU = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About Me" },
  { href: "#stack", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
  { href: LINKS.resume, label: "Resume" },
];

const SOCIAL = [
  { href: LINKS.github, label: "GitHub" },
  { href: LINKS.linkedin, label: "LinkedIn" },
];

/** Dark is the default. The choice is kept in localStorage and applied before
    paint by the script in layout.tsx, so this only has to flip it. */
function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Private mode: the switch still works for this visit.
  }
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  // Escape closes the menu, and the page behind it does not scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // The thin bar on the right fills as the page is read.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <a className="brand display" href="#top">
        Uzair Saleem
      </a>
      <header className="top">
        <div className="top-actions">
          <button type="button" className="icon-btn theme-btn" aria-label="Switch between dark and light mode" onClick={toggleTheme}>
            <Sun className="i-sun" aria-hidden="true" />
            <Moon className="i-moon" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`menu-overlay${open ? " is-open" : ""}`} onClick={close} aria-hidden="true" />
      <nav id="site-menu" className={`menu${open ? " is-open" : ""}`} aria-label="Site" inert={!open}>
        <div className="menu-cols">
          <div>
            <p className="menu-h">Social</p>
            <ul>
              {SOCIAL.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" onClick={close}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="menu-h">Menu</p>
            <ul>
              {MENU.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={close}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <p className="menu-h">Get in touch</p>
          <a className="menu-mail" href={LINKS.email} onClick={close}>
            {EMAIL}
          </a>
        </div>
      </nav>

      <a className="side-mail" href={LINKS.email}>
        {EMAIL}
      </a>
      <div className="progress" aria-hidden="true">
        <span ref={bar} />
      </div>
    </>
  );
}
