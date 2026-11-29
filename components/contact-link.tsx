import Image from "next/image";
import { useId } from "react";
import { Mail, Phone } from "lucide-react";

const channels = {
  linkedin: { label: "LinkedIn", tooltip: "Connect on LinkedIn", logo: "/logos/linkedin.svg" },
  github: { label: "GitHub", tooltip: "View my GitHub", logo: "/logos/github.svg" },
  email: { label: "Email", tooltip: "Send me an email", icon: Mail },
  phone: { label: "Phone", tooltip: "Call me", icon: Phone },
};

export function ContactLink({ channel, href, text }: {
  channel: keyof typeof channels;
  href: string | undefined;
  text?: string;
}) {
  const tooltipId = useId();
  const details = channels[channel];
  const external = "logo" in details;
  if (!href) return null;

  return (
    <a
      className="contact-link"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={text ? undefined : details.label}
      aria-describedby={tooltipId}
    >
      <span className="contact-link-icon" aria-hidden="true">
        {external ? (
          <Image src={details.logo} width={22} height={22} alt="" unoptimized />
        ) : (
          <details.icon size={22} strokeWidth={1.7} />
        )}
      </span>
      {text && <span className="contact-link-text">{text}</span>}
      <span className="contact-link-tooltip" id={tooltipId} role="tooltip">{details.tooltip}</span>
    </a>
  );
}
