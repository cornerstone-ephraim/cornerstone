"use client";

import { useRef, useState } from "react";
import { Check, Circle, Eye, EyeOff } from "lucide-react";
import styles from "./playground.module.css";

const requirements = [
  {
    label: "At least eight characters",
    matches: (value: string) => value.length >= 8,
  },
  {
    label: "An uppercase letter",
    matches: (value: string) => /[A-Z]/.test(value),
  },
  { label: "A number", matches: (value: string) => /\d/.test(value) },
];

export function PasswordDemo() {
  const [value, setValue] = useState("");
  const [visible, setVisible] = useState(false);
  const [inline, setInline] = useState(false);
  const [state, setState] = useState("Default");
  const invalid = state === "Error";
  const disabled = state === "Disabled";
  const count = requirements.filter(({ matches }) => matches(value)).length;
  return (
    <div className="space-y-4">
      <div className={styles.toolbar}>
        <label className="flex min-h-11 items-center gap-2">
          <input
            type="checkbox"
            checked={inline}
            onChange={(event) => setInline(event.target.checked)}
          />
          Show hints inline
        </label>
        <label className="flex min-h-11 items-center gap-2">
          Field state
          <select
            value={state}
            onChange={(event) => setState(event.target.value)}
          >
            <option>Default</option>
            <option>Error</option>
            <option>Disabled</option>
          </select>
        </label>
      </div>
      <div className="mx-auto max-w-sm space-y-3">
        <div className={styles.password}>
          <label htmlFor="demo-password" className="text-sm font-medium">
            Sample password
          </label>
          <input
            id="demo-password"
            type={visible ? "text" : "password"}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-describedby={
              invalid
                ? "demo-password-error demo-password-hints"
                : "demo-password-hints"
            }
            aria-invalid={invalid}
            disabled={disabled}
            autoComplete="new-password"
            placeholder="Enter sample text"
          />
          <button
            type="button"
            className={`${styles.iconButton} absolute inset-y-0 right-1 my-auto grid place-items-center`}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-controls="demo-password"
            disabled={disabled}
            onClick={() => setVisible(!visible)}
          >
            {visible ? (
              <EyeOff size={18} aria-hidden="true" />
            ) : (
              <Eye size={18} aria-hidden="true" />
            )}
          </button>
        </div>
        {invalid && (
          <p id="demo-password-error" className={`${styles.error} text-sm`}>
            Sample error: this password needs to be changed.
          </p>
        )}
        <div id="demo-password-hints" className="text-sm leading-6">
          <p role="status" className="mb-2 font-medium">
            {count} of {requirements.length} requirements met
          </p>
          {inline ? (
            <p>{requirements.map(({ label }) => label).join(" · ")}</p>
          ) : (
            <ul className="space-y-2">
              {requirements.map(({ label, matches }) => {
                const met = matches(value);
                const Icon = met ? Check : Circle;
                return (
                  <li key={label} className="flex items-center gap-2">
                    <Icon
                      aria-hidden="true"
                      size={15}
                      className={met ? styles.success : styles.muted}
                    />
                    {label}
                    <span className="sr-only"> {met ? "met" : "unmet"}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function PinDemo() {
  const [length, setLength] = useState(4);
  const [compact, setCompact] = useState(false);
  const [digits, setDigits] = useState<string[]>(() => Array(4).fill(""));
  const [submitted, setSubmitted] = useState(false);
  const complete = digits.every(Boolean);
  const invalid = submitted && !complete;
  const fields = useRef<Array<HTMLInputElement | null>>([]);

  function enter(index: number, value: string) {
    const nextDigits = value.replace(/\D/g, "").slice(0, length - index);
    if (value && !nextDigits) return;
    setSubmitted(false);
    setDigits((previous) => {
      const next = [...previous];
      if (!nextDigits) next[index] = "";
      for (const [offset, digit] of [...nextDigits].entries())
        next[index + offset] = digit;
      return next;
    });
    if (nextDigits)
      fields.current[Math.min(index + nextDigits.length, length - 1)]?.focus();
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (!complete)
          fields.current[digits.findIndex((digit) => !digit)]?.focus();
      }}
    >
      <div className={styles.toolbar}>
        <label className="flex items-center gap-2">
          PIN length
          <select
            className="min-h-11 rounded-md border border-ink-primary/20 px-2"
            value={length}
            onChange={(event) => {
              const next = Number(event.target.value);
              setLength(next);
              setDigits(Array(next).fill(""));
              setSubmitted(false);
            }}
          >
            {[2, 3, 4, 5, 6, 7, 8].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2">
          <input
            type="checkbox"
            checked={compact}
            onChange={(event) => setCompact(event.target.checked)}
          />
          Compact fields
        </label>
      </div>
      <fieldset
        aria-describedby={
          invalid ? "demo-pin-help demo-pin-feedback" : "demo-pin-help"
        }
      >
        <legend className="font-medium">Sample PIN</legend>
        <p id="demo-pin-help" className="mt-1 text-sm text-ink-muted">
          Type digits or paste a sample code.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(node) => {
                fields.current[index] = node;
              }}
              aria-label={`Digit ${index + 1} of ${length}`}
              className={styles.pin}
              data-compact={compact}
              aria-invalid={invalid && !digit}
              value={digit}
              inputMode="numeric"
              autoComplete="off"
              onFocus={(event) => event.currentTarget.select()}
              onChange={(event) => enter(index, event.target.value)}
              onPaste={(event) => {
                event.preventDefault();
                enter(index, event.clipboardData.getData("text"));
              }}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !digit && index > 0) {
                  event.preventDefault();
                  enter(index - 1, "");
                  fields.current[index - 1]?.focus();
                }
              }}
            />
          ))}
        </div>
      </fieldset>
      <button type="submit">Submit sample</button>
      <p
        id="demo-pin-feedback"
        role="status"
        className={`min-h-6 text-sm ${invalid ? styles.error : styles.success}`}
      >
        {submitted &&
          (complete
            ? "Sample PIN submitted."
            : "Enter every digit before submitting.")}
      </p>
    </form>
  );
}
