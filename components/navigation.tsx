"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "./brand-logo";

const sections = [
  { id: "home", label: "Home", href: "/" },
  { id: "expertise", label: "Expertise", href: "/#expertise" },
  { id: "tech-stack", label: "Tech Stack", href: "/#tech-stack" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "education", label: "Education", href: "/education" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navigation({ name, title, page = "home" }: {
  name: string;
  title: string;
  page?: "home" | "projects" | "experience" | "education";
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = page === "home"
      ? sections.filter(({ href }) => href === "/" || href.startsWith("/#"))
        .map(({ id }) => document.getElementById(id)).filter((element) => element !== null)
      : [];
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
  }, [page]);

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (page === "home" && id === "home" && event.currentTarget.getAttribute("href") === "/") {
      event.preventDefault();
      if (window.location.hash || window.location.search) window.history.pushState(null, "", "/");
      window.scrollTo({ top: 0 });
    }
    if (!open || !toggle.current?.getClientRects().length) return;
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
        <Link href={page === "home" ? "#home" : "/"} className="brand brand-mark" aria-label={`${name}, home`} onClick={(event) => navigate(event, "home")}>
          <BrandLogo animate />
          <span className="brand-label"><span>{name}</span><span>{title}</span></span>
        </Link>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="nav-links" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <div className="nav-links" id="nav-links" data-open={open}>
          <div className="nav-group">
            {sections.map(({ id, label, href }) => {
              const current = page === "home" ? active === id : id === page;
              return <Link key={id} href={href} aria-current={current ? (href.includes("#") ? "location" : "page") : undefined} onClick={(event) => navigate(event, id)}>{label}</Link>;
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
