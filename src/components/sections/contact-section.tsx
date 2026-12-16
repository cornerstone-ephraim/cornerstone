import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import type { HomeContent } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ContactSection({
  content,
  compact = false,
}: {
  content: HomeContent["contact"];
  compact?: boolean;
}) {
  const Content = compact ? "div" : Reveal;
  return (
    <section
      className={cn(
        "bg-brand-accent text-ink-primary saturate-130",
        compact ? "py-12 sm:py-16" : "py-24 sm:py-32",
      )}
    >
      <Container>
        <Content
          className={cn(
            "grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end",
            !compact && "mt-16 gap-10",
          )}
        >
          <h2 className="max-w-5xl text-[clamp(3.5rem,8vw,8rem)] leading-[0.88] font-medium tracking-[-0.065em]">
            {content.heading}
          </h2>
          <div>
            <p className="text-lg leading-8">{content.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                className="button motion-link bg-canvas-dark text-ink-inverse"
                href={content.action.href}
              >
                {content.action.label}
                <ArrowRight />
              </Link>
              {content.scheduler ? (
                <Link
                  className="button border border-ink-primary/25 text-ink-primary transition-colors hover:bg-ink-primary/10"
                  href={content.scheduler.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.scheduler.label}
                  <ArrowUpRight />
                </Link>
              ) : null}
            </div>
          </div>
        </Content>
      </Container>
    </section>
  );
}
