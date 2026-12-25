"use client";
import { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center font-bold text-xs text-muted-foreground uppercase select-none">
        {alt ? alt.split(" ").map((w) => w[0]).slice(0, 2).join("") : ""}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`${alt} logo`}
      width={40}
      height={40}
      sizes="(max-width: 768px) 32px, 40px"
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none bg-white"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  return (
    <div className="w-full grid gap-6">
      {DATA.work.map((work) => {
        const dateDisplay =
          work.start === work.end
            ? work.start
            : `${work.start} - ${work.end ?? "Present"}`;
        const technologies =
          "technologies" in work && Array.isArray(work.technologies)
            ? work.technologies
            : null;

        return (
          <div key={work.company} className="w-full grid gap-2">
            <div className="flex items-start sm:items-center gap-x-3 w-full text-left">
              <LogoImage src={work.logoUrl} alt={work.company} />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-x-3 flex-1 min-w-0">
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <h3 className="font-semibold leading-none text-base">
                    {work.company}
                  </h3>
                  <div className="font-sans text-sm text-muted-foreground">
                    {work.title}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground sm:text-right flex-none">
                  <span>{dateDisplay}</span>
                </div>
              </div>
            </div>
            {work.description && (
              <div className="p-0 ml-11 md:ml-13 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {work.description}
              </div>
            )}
            {technologies && technologies.length > 0 && (
              <div className="ml-11 md:ml-13 flex flex-wrap gap-1 pt-0.5">
                {technologies.map((tech) => (
                  <Badge
                    key={tech}
                    className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                    variant="outline"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
