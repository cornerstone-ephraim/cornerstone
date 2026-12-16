import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/ui/section-label";
import type { ProjectContent } from "@/lib/types";
import { PasswordDemo, PinDemo } from "./input-demos";
import { ActionListDemo, CardListDemo, ImageDemo } from "./display-demos";
import styles from "./playground.module.css";

const demos = {
  password: PasswordDemo,
  pin: PinDemo,
  actions: ActionListDemo,
  cards: CardListDemo,
  image: ImageDemo,
};

export function KamonaShowcase({
  content,
  takeaways,
}: {
  content: NonNullable<ProjectContent["componentShowcase"]>;
  takeaways: string[];
}) {
  return (
    <section
      className="bg-canvas-light pb-12 text-ink-primary sm:pb-16"
      aria-labelledby="kamona-showcase"
    >
      <Container>
        <SectionLabel>Contributions at a glance</SectionLabel>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-ink-primary/15 py-8 md:grid-cols-4">
          {content.metrics.map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-2">
              <dt className="order-2 text-sm text-ink-muted">{label}</dt>
              <dd className="text-5xl font-medium tracking-tight">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-16 max-w-2xl sm:mt-20">
          <h2
            id="kamona-showcase"
            className="text-4xl font-medium tracking-tight sm:text-6xl"
          >
            Five component families
          </h2>
          <p className="mt-4 leading-7 text-ink-muted">
            Each example below is an independent portfolio demonstration of the
            documented behaviour. The demos use sample data and do not include
            Moniepoint’s production components.
          </p>
        </div>
        <div className="mt-8">
          {content.components.map(({ id, title, description, details }) => {
            const Demo = demos[id];
            return (
              <article
                key={id}
                id={id}
                className="grid min-w-0 gap-8 border-t border-ink-primary/15 py-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,13fr)] lg:items-start lg:gap-12"
              >
                <div>
                  <h3 className="text-3xl font-medium tracking-tight sm:text-4xl">
                    {title}
                  </h3>
                  <p className="mt-4 max-w-xl leading-7">{description}</p>
                  <ul className="mt-4 max-w-xl list-disc space-y-2 pl-5 leading-7 text-ink-muted">
                    {details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
                <div className="min-w-0 overflow-hidden rounded-2xl border border-ink-primary/15 bg-surface-light">
                  <div className="border-b border-ink-primary/15 bg-surface-muted px-4 py-3 font-mono text-xs sm:px-6">
                    {title} playground
                  </div>
                  <div className={`${styles.playground} p-4 sm:p-6`}>
                    <Demo />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-8 border-t border-ink-primary/15 pt-10 sm:mt-12">
          <h2 className="text-3xl font-medium tracking-tight sm:text-5xl">
            Engineering architecture
          </h2>
          <figure className="mt-8">
            <ol className="grid gap-7 lg:grid-cols-4">
              {content.architecture.map(({ title, description }, index) => (
                <li
                  key={title}
                  className="relative rounded-2xl border border-ink-primary/15 bg-surface-light p-5"
                >
                  <h3 className="text-xl font-medium">{title}</h3>
                  <p className="mt-2 leading-7 text-ink-muted">{description}</p>
                  {index < content.architecture.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-full left-1/2 grid h-7 w-7 -translate-x-1/2 place-items-center text-ink-muted lg:top-1/2 lg:left-full lg:-translate-x-0 lg:-translate-y-1/2"
                    >
                      <ArrowDown className="size-4 lg:hidden" />
                      <ArrowRight className="hidden size-4 lg:block" />
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <figcaption className="mt-4 text-sm leading-6 text-ink-muted">
              A conceptual view of how a component goes from its public API to
              an interaction test.
            </figcaption>
          </figure>
        </div>
        <div className="mt-16 grid gap-10 border-t border-ink-primary/15 pt-10 md:grid-cols-2">
          <section>
            <h2 className="text-3xl font-medium tracking-tight">
              Testing and documentation
            </h2>
            <p className="mt-4 leading-7 text-ink-muted">
              {content.documentation}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
              {content.testScenarios.map((scenario) => (
                <li key={scenario}>{scenario}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-3xl font-medium tracking-tight">
              Developer onboarding
            </h2>
            {content.onboarding.map((paragraph) => (
              <p className="mt-4 leading-7 text-ink-muted" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </section>
        </div>
        {takeaways.length > 0 && (
          <section className="mt-16 border-t border-ink-primary/15 pt-10">
            <h2 className="text-3xl font-medium tracking-tight sm:text-5xl">
              Key takeaways
            </h2>
            {takeaways.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 max-w-3xl text-lg leading-8 text-ink-muted"
              >
                {paragraph}
              </p>
            ))}
          </section>
        )}
      </Container>
    </section>
  );
}
