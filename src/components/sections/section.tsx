import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionName =
  | "hero"
  | "works"
  | "about"
  | "services"
  | "expertise"
  | "showcase"
  | "quote";

// Pin spacing needs a block parent. The showcase's cards fly over the quote.
const blockSections: SectionName[] = ["works", "expertise", "quote"];

export default function Section({
  id,
  children,
}: {
  id: SectionName;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "w-screen",
        blockSections.includes(id) ? "block" : "flex",
        id !== "hero" && "min-h-screen relative bg-ground",
        id === "showcase"
          ? "z-20 motion-reduce:hidden"
          : id !== "hero" && "z-10",
      )}
    >
      {children}
    </section>
  );
}
