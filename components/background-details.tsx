import Image from "next/image";
import { Building2, GraduationCap, MapPin } from "lucide-react";
import { publicAsset } from "@/lib/site";

const monthFormat = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

export function Month({ value }: { value: string }) {
  return <time dateTime={value}>{monthFormat.format(new Date(`${value}-01T00:00:00Z`))}</time>;
}

export function DateRange({ start, end, ongoing = false }: { start: string; end?: string; ongoing?: boolean }) {
  return (
    <>
      {!end && !ongoing && "Start date "}
      <Month value={start} />
      {end ? <> – <Month value={end} /></> : ongoing ? " – Present" : null}
    </>
  );
}

export function Location({ children }: { children: string }) {
  return <span className="background-location"><MapPin size={15} aria-hidden="true" />{children}</span>;
}

export function OrganizationLogo({ name, path, university = false }: { name: string; path?: string; university?: boolean }) {
  const src = path && publicAsset(path);
  const Fallback = university ? GraduationCap : Building2;

  return (
    <span className="background-logo">
      {src
        ? <Image src={src} alt={`${name} logo`} fill sizes="(max-width: 620px) 48px, 64px" />
        : <Fallback size={23} aria-hidden="true" />}
    </span>
  );
}
