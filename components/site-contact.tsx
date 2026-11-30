import Link from "next/link";
import { MapPin } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { ContactLink } from "@/components/contact-link";
import { emailLink, portfolio, webUrl } from "@/lib/portfolio";

export function SiteContact() {
  const linkedin = webUrl(portfolio.linkedin);
  const github = webUrl(portfolio.github);
  const email = emailLink(portfolio.email);
  const phone = `tel:${portfolio.phone.replace(/[\s().-]/g, "")}`;

  return (
    <section className="shell section contact-section" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact">
        <h2 id="contact-title">Let&apos;s engineer growth together.</h2>
        <address>
          <ul className="contact-links">
            <li><ContactLink channel="email" href={email} text={portfolio.email} /></li>
            <li><ContactLink channel="phone" href={phone} text={portfolio.phone} /></li>
            {linkedin && <li><ContactLink channel="linkedin" href={linkedin} text="LinkedIn" /></li>}
            {github && <li><ContactLink channel="github" href={github} text="GitHub" /></li>}
            <li className="contact-location"><MapPin size={16} aria-hidden="true" />{portfolio.location}</li>
          </ul>
        </address>
      </div>
    </section>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  const email = emailLink(portfolio.email);

  return (
    <footer className="shell footer">
      <Link href={home ? "#home" : "/"} className="brand footer-brand" aria-label={`${portfolio.name}, home`}>
        <BrandLogo size={32} />
        <span>{portfolio.name}</span>
      </Link>
      <div className="footer-actions">
        <ContactLink channel="email" href={email} />
        <a href={home ? "#home" : "#main"}>Back to top</a>
      </div>
    </footer>
  );
}
