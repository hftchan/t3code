import type {
  ModelSelection,
  OrchestrationV2Subagent,
  ProviderDriverKind,
  ProviderInstanceId,
  ServerProvider,
  UsageLimitSourceSnapshots,
} from "@t3tools/contracts";
import { Link } from "@tanstack/react-router";
import { T } from "gt-react";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  GitBranchIcon,
  XCircleIcon,
} from "lucide-react";
import { memo } from "react";

import { useNowMinute } from "../../hooks/useNowMinute";
import { cn } from "../../lib/utils";
import { Tooltip, TooltipPopup, TooltipTrigger } from "../ui/tooltip";
import {
  deriveOrchestrationStatus,
  type OrchestrationHealth,
} from "./composerOrchestration.logic";

function dotClass(health: OrchestrationHealth): string {
  switch (health) {
    case "error":
      return "bg-destructive";
    case "warn":
      return "bg-warning";
    case "ok":
      return "bg-success";
  }
}

function badgeTextClass(health: OrchestrationHealth): string {
  switch (health) {
    case "error":
      return "text-destructive";
    case "warn":
      return "text-warning";
    case "ok":
      return "text-success";
  }
}

function CheckIcon({ status }: { readonly status: OrchestrationHealth }) {
  if (status === "error") {
    return <XCircleIcon className="mt-0.5 size-3 shrink-0 text-destructive" />;
  }
  if (status === "warn") {
    return <AlertTriangleIcon className="mt-0.5 size-3 shrink-0 text-warning" />;
  }
  return <CheckCircle2Icon className="mt-0.5 size-3 shrink-0 text-success" />;
}

/**
 * Compact 1-line orchestration & routing indicator docked at the top of the chatbox.
 * Shows direct mode when idle, or Orchestrator -> Workers with worktree isolation when
 * subagents exist, plus a hover diagnostic checklist.
 */
export const ComposerOrchestrationBar = memo(function ComposerOrchestrationBar(props: {
  readonly orchestratorInstanceId: ProviderInstanceId | null;
  readonly orchestratorProvider: ProviderDriverKind | null;
  readonly orchestratorModel: string | null;
  readonly orchestratorSelection: ModelSelection | null | undefined;
  readonly subagents: readonly OrchestrationV2Subagent[];
  readonly childWorktreeByThreadId: ReadonlyMap<string, string>;
  readonly providers: readonly ServerProvider[];
  readonly sources: UsageLimitSourceSnapshots;
}) {
  const nowMinute = useNowMinute();
  const nowMs = Date.parse(`${nowMinute}:00Z`);
  const summary = deriveOrchestrationStatus({
    ...props,
    nowMs,
  });
  if (summary === null) return null;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Link
            to="/usage"
            data-chat-composer-orchestration="true"
            data-orchestration-health={summary.health}
            className="flex w-full min-w-0 items-center justify-between gap-2 border-b border-border/45 px-3 py-1.5 text-2xs leading-none text-muted-foreground transition-colors hover:bg-accent/25 hover:text-foreground"
          />
        }
      >
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          <span className="relative flex size-2 shrink-0 items-center justify-center">
            {summary.activeWorkerCount > 0 ? (
              <span
                aria-hidden
                className={cn(
                  "absolute inline-flex size-full animate-ping rounded-full opacity-60",
                  dotClass(summary.health),
                )}
              />
            ) : null}
            <span
              aria-hidden
              className={cn("relative inline-flex size-1.5 rounded-full", dotClass(summary.health))}
            />
          </span>
          {summary.hasWorkers ? (
            <>
              <span className="shrink-0 text-muted-foreground/75">
                <T>Orchestrator</T>
              </span>
              <span className="truncate font-medium text-foreground">
                {summary.orchestratorLabel}
              </span>
              <ArrowRightIcon aria-hidden className="size-3 shrink-0 text-muted-foreground/60" />
              <span className="truncate font-medium text-foreground">{summary.workersLabel}</span>
            </>
          ) : (
            <>
              <span className="truncate font-medium text-foreground">
                {summary.orchestratorLabel}
              </span>
              <span aria-hidden className="shrink-0 text-muted-foreground/50">
                ·
              </span>
              <span className="truncate text-muted-foreground">{summary.workersLabel}</span>
            </>
          )}
          {summary.hasWorktreeWorker ? (
            <span className="hidden shrink-0 items-center gap-0.5 rounded bg-muted/70 px-1.5 py-0.5 text-3xs font-medium text-muted-foreground sm:inline-flex">
              <GitBranchIcon aria-hidden className="size-2.5" />
              <T>worktree</T>
            </span>
          ) : null}
        </span>
        <span
          className={cn("hidden shrink-0 font-medium sm:inline", badgeTextClass(summary.health))}
        >
          {summary.badgeLabel}
        </span>
      </TooltipTrigger>
      <TooltipPopup side="top" align="start" className="max-w-xs">
        <div className="space-y-1.5 text-xs">
          <div className="font-medium text-foreground">
            <T>Orchestration &amp; Routing</T>
          </div>
          <ul className="space-y-1">
            {summary.checks.map((item) => (
              <li key={item.label} className="flex items-start gap-1.5 text-2xs leading-snug">
                <CheckIcon status={item.status} />
                <span className="text-muted-foreground">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </TooltipPopup>
    </Tooltip>
  );
});
