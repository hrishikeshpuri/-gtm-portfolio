import Image from "next/image";
import { FileText } from "lucide-react";
import { technologyRegistry, type TechnologyId } from "@/lib/technologies";

export function ProjectTechnologyPills({ ids }: { ids: readonly TechnologyId[] }) {
  return (
    <ul className="project-pills" aria-label="Technologies">
      {ids.map((id) => {
        const { name, logoPath } = technologyRegistry[id];
        return (
          <li key={id}>
            {id === "csv" && <FileText size={18} aria-hidden="true" />}
            {logoPath && <Image src={logoPath} width={18} height={18} alt="" unoptimized />}
            {name}
          </li>
        );
      })}
    </ul>
  );
}
