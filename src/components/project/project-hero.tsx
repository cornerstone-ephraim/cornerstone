import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ProjectCover } from "@/components/project/project-cover";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import type { ProjectContent } from "@/lib/types";

export function ProjectHero({ project }: { project: ProjectContent }) {
  return (
    <section className="bg-canvas-dark pt-16 pb-16 text-ink-inverse sm:pt-24 sm:pb-24">
      <Container>
        <SectionLabel className="text-ink-inverse/60">
          {project.category}
        </SectionLabel>
        <Reveal>
          <h1 className="mt-14 max-w-6xl text-[clamp(4rem,11vw,10rem)] leading-[0.82] font-medium tracking-[-0.075em]">
            {project.title}
          </h1>
        </Reveal>
        <Reveal className="mt-10 mb-14 grid gap-8 border-t border-ink-inverse/15 pt-8 md:grid-cols-4">
          {[
            project.organization
              ? ["Organisation", project.organization]
              : ["Industry", project.industry],
            ["Role", project.role],
            project.timeline
              ? ["Timeline", project.timeline]
              : ["Status", project.status],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="font-mono text-[10px] tracking-[0.12em] text-ink-inverse/40 uppercase">
                {label}
              </p>
              <p className="mt-2 text-sm text-ink-inverse/80">{value}</p>
            </div>
          ))}
          {(project.website || project.github) && (
            <div className="flex flex-wrap items-center gap-4 md:justify-self-end">
              {project.website ? (
                <Link
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm"
                >
                  Visit live site
                  <ArrowUpRight className="size-4" />
                </Link>
              ) : null}
              {project.github ? (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm"
                >
                  View GitHub
                  <Github className="size-4" />
                </Link>
              ) : null}
            </div>
          )}
        </Reveal>
        {project.componentShowcase && project.cover.image ? (
          <Image
            src={project.cover.image}
            alt={project.cover.alt}
            width={1200}
            height={630}
            preload
            sizes="(min-width: 1440px) 1360px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        ) : (
          <Reveal>
            <ProjectCover
              project={project}
              priority
              className="aspect-[4/3] md:aspect-[16/8]"
            />
          </Reveal>
        )}
      </Container>
    </section>
  );
}
