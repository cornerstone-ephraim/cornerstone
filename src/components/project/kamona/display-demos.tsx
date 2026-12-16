"use client";

import {
  BookOpen,
  FileText,
  ImageOff,
  Layers,
  LoaderCircle,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";
import styles from "./playground.module.css";

const examples: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  { title: "Guides", description: "Usage notes", icon: BookOpen },
  { title: "Patterns", description: "Composed flows", icon: Layers },
  { title: "Reference", description: "API details", icon: FileText },
];

export function ActionListDemo() {
  const group = useId();
  const [multiple, setMultiple] = useState(false);
  const [density, setDensity] = useState("Standard");
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className="space-y-4">
      <div className={styles.toolbar}>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={multiple}
            onChange={(event) => {
              const next = event.target.checked;
              setMultiple(next);
              if (!next) setSelected((items) => items.slice(0, 1));
            }}
          />
          Allow multiple selections
        </label>
        <label className="flex flex-wrap items-center gap-2 text-sm">
          Row density
          <select
            className="min-h-11 rounded-md border border-ink-primary/30 px-2"
            value={density}
            onChange={(event) => setDensity(event.target.value)}
          >
            <option>Standard</option>
            <option>Compact</option>
          </select>
        </label>
      </div>
      <fieldset>
        <legend className="mb-2 font-medium">Resources</legend>
        <div className="grid max-w-md gap-2">
          {examples.map(({ title, description, icon: Icon }) => (
            <label
              key={title}
              className={`${styles.row} flex cursor-pointer items-center gap-3 px-3 ${density === "Compact" ? "min-h-11 py-1" : "min-h-14 py-2"}`}
            >
              <span
                className={`${styles.icon} grid size-8 shrink-0 place-items-center rounded-lg`}
              >
                <Icon size={17} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{title}</span>
                <span className={`${styles.muted} block text-xs`}>
                  {description}
                </span>
              </span>
              <input
                type={multiple ? "checkbox" : "radio"}
                name={group}
                className="size-4 shrink-0 accent-ink-primary"
                checked={selected.includes(title)}
                onChange={(event) => {
                  if (!multiple) setSelected([title]);
                  else if (event.target.checked)
                    setSelected([...selected, title]);
                  else setSelected(selected.filter((item) => item !== title));
                }}
              />
            </label>
          ))}
        </div>
      </fieldset>
      <p role="status" className="text-sm text-ink-muted">
        {selected.length
          ? `Selected: ${selected.join(", ")}`
          : "No resources selected"}
      </p>
    </div>
  );
}

const displayTypes = [
  "Full",
  "Icon and title",
  "Icon and subtitle",
  "Icon only",
];

export function CardListDemo() {
  const [layout, setLayout] = useState("Horizontal");
  const [compact, setCompact] = useState(false);
  const [display, setDisplay] = useState("Full");
  return (
    <div className="space-y-4">
      <div className={styles.toolbar}>
        <label className="flex min-h-11 items-center gap-2">
          Card layout
          <select
            className="min-h-11 rounded-md border border-ink-primary/30 px-2"
            value={layout}
            onChange={(event) => setLayout(event.target.value)}
          >
            <option>Horizontal</option>
            <option>Vertical</option>
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2">
          <input
            type="checkbox"
            checked={compact}
            onChange={(event) => setCompact(event.target.checked)}
          />
          Compact cards
        </label>
        <label className="flex items-center gap-2">
          Card display
          <select
            className="min-h-11 rounded-md border border-ink-primary/20 px-2"
            value={display}
            onChange={(event) => setDisplay(event.target.value)}
          >
            {displayTypes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <ul aria-label="Sample resource cards" className="flex flex-wrap gap-2">
        {examples.map(({ title, description, icon: Icon }) => (
          <li
            key={title}
            className={`${styles.card} flex max-w-full min-w-0 items-center gap-3 ${layout === "Vertical" ? (compact ? "w-28 flex-col text-center" : "w-32 flex-col text-center") : compact ? "w-40 flex-row text-left" : "w-44 flex-row text-left"} ${compact ? "p-2.5" : "p-3.5"}`}
          >
            <span
              className={`${styles.icon} grid shrink-0 place-items-center rounded-xl ${compact ? "size-8" : "size-10"}`}
            >
              <Icon size={compact ? 17 : 20} aria-hidden="true" />
            </span>
            <div hidden={display === "Icon only"}>
              {display === "Full" || display === "Icon and title" ? (
                <span className="block text-sm font-semibold wrap-anywhere">
                  {title}
                </span>
              ) : (
                <span className="sr-only">{title}</span>
              )}
              {(display === "Full" || display === "Icon and subtitle") && (
                <span
                  className={`${styles.muted} mt-0.5 block text-xs wrap-anywhere`}
                >
                  {description}
                </span>
              )}
            </div>
            {display === "Icon only" && (
              <span className="sr-only">{title}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const imageStates = ["Success", "Loading", "Fallback"] as const;
const imageFits = {
  Cover: "object-cover",
  Contain: "object-contain",
  Fill: "object-fill",
  Original: "object-none",
  "Scale down": "object-scale-down",
};
const imagePositions = {
  Center: "object-center",
  Top: "object-top",
  Bottom: "object-bottom",
  Left: "object-left",
  Right: "object-right",
};

export function ImageDemo() {
  const [state, setState] = useState<(typeof imageStates)[number]>("Success");
  const [fit, setFit] = useState<keyof typeof imageFits>("Cover");
  const [position, setPosition] =
    useState<keyof typeof imagePositions>("Center");
  return (
    <div className="space-y-4">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="mb-2 text-sm font-medium">
          Simulate an image state
        </legend>
        {imageStates.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={state === option}
            onClick={() => setState(option)}
          >
            {option}
          </button>
        ))}
      </fieldset>
      <div className={styles.toolbar}>
        <label className="flex min-h-11 items-center gap-2">
          Image fit
          <select
            className="min-h-11 rounded-md border border-ink-primary/30 px-2"
            value={fit}
            onChange={(event) =>
              setFit(event.target.value as keyof typeof imageFits)
            }
          >
            {Object.keys(imageFits).map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2">
          Image alignment
          <select
            className="min-h-11 rounded-md border border-ink-primary/30 px-2"
            value={position}
            onChange={(event) =>
              setPosition(event.target.value as keyof typeof imagePositions)
            }
          >
            {Object.keys(imagePositions).map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <div
        className={`${styles.image} relative mx-auto grid aspect-square place-items-center overflow-hidden rounded-xl`}
        aria-busy={state === "Loading"}
      >
        {state === "Success" && (
          <Image
            src="/images/projects/kamona-ui.png"
            alt="Illustrated component specimens"
            fill
            sizes="240px"
            className={`${imageFits[fit]} ${imagePositions[position]}`}
            onError={() => setState("Fallback")}
          />
        )}
        {state === "Loading" && (
          <LoaderCircle
            aria-hidden="true"
            className="size-7 motion-safe:animate-spin"
          />
        )}
        {state === "Fallback" && (
          <div className="grid justify-items-center gap-2 text-sm">
            <span
              className={`${styles.icon} grid size-11 place-items-center rounded-xl`}
            >
              <ImageOff aria-hidden="true" size={23} />
            </span>
            <span>Preview unavailable</span>
          </div>
        )}
      </div>
      <p role="status" className="text-sm text-ink-muted">
        {state === "Success"
          ? "Showing the sample image."
          : state === "Loading"
            ? "Loading the sample image…"
            : "Image unavailable. Showing fallback."}
      </p>
    </div>
  );
}
