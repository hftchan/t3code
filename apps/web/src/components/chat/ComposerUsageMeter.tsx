import type {
  ProviderInstanceId,
  ServerProvider,
  UsageLimitSourceSnapshots,
} from "@t3tools/contracts";
import { remainingPercent } from "@t3tools/shared/usageLimits";
import {
  composerUsageSummary,
  formatTimeUntilReset,
  limitsNotice,
  type ComposerUsageWindow,
} from "@t3tools/shared/usageLimitsCopy";
import { Link } from "@tanstack/react-router";
import { useGT } from "gt-react";
import { memo } from "react";

import { useNowMinute } from "../../hooks/useNowMinute";
import { cn } from "../../lib/utils";
import { Tooltip, TooltipPopup, TooltipTrigger } from "../ui/tooltip";
import { resolveThreadDetailsLimits } from "./ThreadDetailsUsage.logic";

function barTone(remaining: number): string {
  if (remaining <= 10) return "bg-destructive";
  if (remaining <= 20) return "bg-warning";
  return "bg-primary";
}

function UsageChip({
  label,
  window,
}: {
  readonly label: string;
  readonly window: ComposerUsageWindow;
}) {
  return (
    <span className="flex items-center gap-1.5 tabular-nums">
      <span>{label}</span>
      <span aria-hidden className="relative h-1.5 w-10 overflow-hidden rounded-full bg-muted">
        <span
          className={cn("absolute inset-y-0 left-0 rounded-full", barTone(window.remaining))}
          style={{ width: `${window.remaining}%` }}
        />
      </span>
      <span className="text-foreground">{window.remaining}%</span>
    </span>
  );
}

/** The selected provider's tightest session and weekly room, shown beside the composer controls. */
export const ComposerUsageMeter = memo(function ComposerUsageMeter({
  providerInstanceId,
  model,
  providers,
  sources,
}: {
  readonly providerInstanceId: ProviderInstanceId;
  readonly model: string | null;
  readonly providers: readonly ServerProvider[];
  readonly sources: UsageLimitSourceSnapshots;
}) {
  const gt = useGT();
  const nowMinute = useNowMinute();
  const now = Date.parse(`${nowMinute}:00Z`);
  const resolved = resolveThreadDetailsLimits(providerInstanceId, model, providers, sources, now);
  if (resolved === null) return null;
  const summary =
    resolved.kind === "instance"
      ? composerUsageSummary(
          resolved.limits.windows.map((window) => ({
            id: window.id,
            kind: window.kind,
            label: window.label,
            remaining: remainingPercent(window),
            resetsAt: window.resetsAt,
          })),
          limitsNotice(resolved.limits),
          model,
        )
      : composerUsageSummary(
          resolved.windows.map((window) => ({
            id: window.id,
            kind: window.kind,
            label: window.label,
            remaining: window.remainingPercent,
            // Pooled accounts: the earliest reset is when room next comes back.
            resetsAt:
              window.resets.length > 0
                ? new Date(Math.min(...window.resets.map((reset) => reset.at))).toISOString()
                : undefined,
          })),
          null,
          model,
        );
  const hasWindows = summary.session !== null || summary.weekly !== null;
  if (!hasWindows && summary.notice === null) return null;
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Link
            to="/usage"
            data-chat-composer-usage="true"
            className="hidden min-w-0 items-center gap-3 text-xs text-muted-foreground hover:text-foreground sm:flex"
          />
        }
      >
        {summary.session ? (
          <UsageChip
            label={formatTimeUntilReset(summary.session.resetsAt, now) ?? gt`5h`}
            window={summary.session}
          />
        ) : null}
        {summary.weekly ? (
          <UsageChip
            label={formatTimeUntilReset(summary.weekly.resetsAt, now) ?? gt`Week`}
            window={summary.weekly}
          />
        ) : null}
        {hasWindows ? null : <span className="truncate">{summary.notice}</span>}
      </TooltipTrigger>
      <TooltipPopup side="top">
        {summary.session ? (
          <span>{gt`${{ label: summary.session.label }}: ${{ left: summary.session.remaining }}% left`}</span>
        ) : null}
        {summary.weekly ? (
          <span>{gt`${{ label: summary.weekly.label }}: ${{ left: summary.weekly.remaining }}% left`}</span>
        ) : null}
        {summary.notice && !hasWindows ? <span>{summary.notice}</span> : null}
      </TooltipPopup>
    </Tooltip>
  );
});
