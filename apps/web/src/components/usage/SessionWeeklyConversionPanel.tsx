import type { UsageLimitSampleWindow } from "@t3tools/contracts";

import { driverSessionWeeklyConversion } from "./usageQuotaRates";

const CONVERSION_DRIVERS = [
  { driver: "claudeAgent", label: "Claude" },
  { driver: "codex", label: "Codex" },
] as const;

/** `3d 4h`, `5h 20m` or `40m` for a span of milliseconds. */
export function formatSpan(spanMs: number): string {
  const minutes = Math.max(0, Math.round(spanMs / 60_000));
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes % 60}m`;
  return `${minutes}m`;
}

export interface SessionWeeklyLine {
  readonly label: string;
  /** Percent of the weekly limit that 1% of a 5h session costs. */
  readonly weeklyPerSession: number;
  readonly samples: number;
  readonly span: string;
}

/** One line per provider with enough session movement to convert; empty when none has. */
export function sessionWeeklyLines(
  limitSamples: readonly UsageLimitSampleWindow[],
): readonly SessionWeeklyLine[] {
  return CONVERSION_DRIVERS.flatMap(({ driver, label }) => {
    const conversion = driverSessionWeeklyConversion(limitSamples, driver);
    return conversion === null
      ? []
      : [
          {
            label,
            weeklyPerSession: conversion.weeklyPerSession,
            samples: conversion.samples,
            span: formatSpan(conversion.toMs - conversion.fromMs),
          },
        ];
  });
}

/** '1% of a 5h session = X% of weekly' for Claude and Codex; renders nothing until there is data. */
export function SessionWeeklyConversionPanel({
  limitSamples,
}: {
  readonly limitSamples: readonly UsageLimitSampleWindow[] | null;
}) {
  const lines = limitSamples === null ? [] : sessionWeeklyLines(limitSamples);
  if (lines.length === 0) return null;
  return (
    <section className="flex flex-col gap-1">
      <h2 className="text-sm font-medium text-foreground">Session to weekly</h2>
      {lines.map((line) => (
        <p key={line.label} className="text-xs text-muted-foreground">
          <span className="text-foreground">{line.label}</span> 1% of a 5h session ={" "}
          {Number(line.weeklyPerSession.toFixed(2))}% of weekly · {line.samples} samples /{" "}
          {line.span}
        </p>
      ))}
    </section>
  );
}
