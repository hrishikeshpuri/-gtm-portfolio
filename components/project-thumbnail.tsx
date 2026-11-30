import Image from "next/image";
import { Play } from "lucide-react";

export function ProjectThumbnail({ src, sizes, eager = false }: { src?: string; sizes: string; eager?: boolean }) {
  return (
    <>
      {src && <Image src={src} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} />}
      <span className="project-play"><Play size={22} fill="currentColor" aria-hidden="true" /></span>
    </>
  );
}
