"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "./brand-logo";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Navigation({ name, title, projectsPage = false }: { name: string; title: string; projectsPage?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = sections.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    let frame = 0;

    function update() {
      frame = 0;
      const marker = (header.current?.offsetHeight ?? 64) + 64;
      const atBottom = window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
      const current = atBottom ? targets.at(-1) : targets.findLast((target) => target.getBoundingClientRect().top <= marker);
      setActive(current?.id ?? "home");
      setScrolled(window.scrollY > 8);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (!open || !toggle.current?.getClientRects().length || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    document.getElementById(id)?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <header ref={header} className="site-header" data-scrolled={scrolled} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        toggle.current?.focus();
        setOpen(false);
      }
    }}>
      <nav className="shell nav" aria-label="Main navigation">
        <Link href={projectsPage ? "/" : "#home"} className="brand brand-mark" aria-label={`${name}, home`} onClick={(event) => navigate(event, "home")}>
          <BrandLogo animate />
          <span className="brand-label"><span>{name}</span><span>{title}</span></span>
        </Link>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="nav-links" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <div className="nav-links" id="nav-links" data-open={open}>
          <div className="nav-group">
            {sections.map(({ id, label }) => {
              const href = id === "projects" ? "/projects" : `${projectsPage ? "/" : ""}#${id}`;
              const current = projectsPage ? id === "projects" : active === id;
              return <Link key={id} href={href} aria-current={current ? (projectsPage ? "true" : "location") : undefined} onClick={(event) => navigate(event, id)}>{label}</Link>;
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
