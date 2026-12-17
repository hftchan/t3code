import type {
  ModelSelection,
  OrchestrationV2Subagent,
  ProviderDriverKind,
  ProviderInstanceId,
  ServerProvider,
  UsageLimitSourceSnapshots,
} from "@t3tools/contracts";
import { Link } from "@tanstack/react-router";
import { T, useGT, useMessages } from "gt-react";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BotIcon,
  CheckCircle2Icon,
  GitBranchIcon,
  InfoIcon,
  PowerIcon,
  XCircleIcon,
} from "lucide-react";
import { memo } from "react";

import { useNowMinute } from "../../hooks/useNowMinute";
import { cn } from "../../lib/utils";
import { Tooltip, TooltipPopup, TooltipTrigger } from "../ui/tooltip";
import {
  deriveOrchestrationStatus,
  listSubagentOptions,
  type OrchestrationCheckStatus,
  type OrchestrationHealth,
  type SubagentOption,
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

function CheckIcon({ status }: { readonly status: OrchestrationCheckStatus }) {
  if (status === "info") {
    return <InfoIcon className="mt-0.5 size-3 shrink-0 text-muted-foreground" />;
  }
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
 * Shows direct/orchestrator status + hover checklist on the left, and live
 * Orchestrator ON/OFF toggle + Sub-bot selector on the right.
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
  readonly orchestratorEnabled?: boolean;
  readonly orchestratorSubagentTarget?: string;
  readonly onToggleOrchestrator?: (enabled: boolean) => void;
  readonly onSelectSubagentTarget?: (target: string) => void;
}) {
  const gt = useGT();
  const m = useMessages();
  const nowMinute = useNowMinute();
  const nowMs = Date.parse(`${nowMinute}:00Z`);
  const orchestratorEnabled = props.orchestratorEnabled !== false;
  const subagentTarget = props.orchestratorSubagentTarget ?? "";

  const summary = deriveOrchestrationStatus(
    {
      ...props,
      orchestratorEnabled,
      orchestratorSubagentTarget: subagentTarget,
      nowMs,
    },
    m,
  );

  const subagentGroups = (() => {
    const options = listSubagentOptions(props.providers, m);
    const byProvider = new Map<string, { label: string; items: SubagentOption[] }>();
    for (const opt of options) {
      const key = String(opt.providerInstanceId);
      const existing = byProvider.get(key);
      if (existing) {
        existing.items.push(opt);
      } else {
        byProvider.set(key, { label: opt.providerLabel, items: [opt] });
      }
    }
    return [...byProvider.values()];
  })();

  if (summary === null) return null;

  return (
    <div
      data-chat-composer-orchestration="true"
      data-orchestration-health={summary.health}
      data-orchestrator-enabled={orchestratorEnabled ? "true" : "false"}
      className="flex w-full min-w-0 items-center justify-between gap-2 border-b border-border/45 px-3 py-1.5 text-2xs leading-none text-muted-foreground"
    >
      <Tooltip>
        <TooltipTrigger
          render={
            <Link
              to="/usage"
              className="flex min-w-0 flex-1 items-center gap-1.5 truncate transition-colors hover:text-foreground"
            />
          }
        >
          <span className="relative flex size-2 shrink-0 items-center justify-center">
            {orchestratorEnabled && summary.activeWorkerCount > 0 ? (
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
              className={cn(
                "relative inline-flex size-1.5 rounded-full",
                orchestratorEnabled ? dotClass(summary.health) : "bg-muted-foreground/50",
              )}
            />
          </span>
          {orchestratorEnabled && summary.hasWorkers ? (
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
          <span
            className={cn(
              "ml-1 hidden shrink-0 font-medium md:inline",
              badgeTextClass(summary.health),
            )}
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

      {props.onToggleOrchestrator || props.onSelectSubagentTarget ? (
        <div className="flex shrink-0 items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          {props.onToggleOrchestrator ? (
            <button
              type="button"
              aria-pressed={orchestratorEnabled}
              aria-label={
                orchestratorEnabled
                  ? gt`Orchestrator ON. Click to disable sub-bot delegation.`
                  : gt`Orchestrator OFF. Click to enable sub-bot delegation.`
              }
              onClick={() => props.onToggleOrchestrator?.(!orchestratorEnabled)}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-3xs font-semibold transition-colors",
                orchestratorEnabled
                  ? "border-success/40 bg-success/10 text-success hover:bg-success/20"
                  : "border-border bg-muted/50 text-muted-foreground hover:text-foreground",
              )}
            >
              <PowerIcon aria-hidden className="size-2.5" />
              <span>{orchestratorEnabled ? gt`Orch ON` : gt`Orch OFF`}</span>
            </button>
          ) : null}

          {props.onSelectSubagentTarget && subagentGroups.length > 0 ? (
            <label
              className={cn(
                "inline-flex items-center gap-1 rounded border border-border/60 bg-background/60 px-1.5 py-0.5 text-3xs transition-opacity",
                !orchestratorEnabled && "pointer-events-none opacity-45",
              )}
            >
              <BotIcon aria-hidden className="size-2.5 shrink-0 text-muted-foreground" />
              <select
                aria-label={gt`Default sub-bot model for delegated tasks`}
                disabled={!orchestratorEnabled}
                value={subagentTarget}
                onChange={(e) => props.onSelectSubagentTarget?.(e.target.value)}
                className="max-w-[130px] cursor-pointer truncate bg-transparent text-3xs font-medium text-foreground focus:outline-none disabled:cursor-not-allowed"
              >
                <option value="" className="bg-popover text-popover-foreground">
                  {gt`Sub-bot: Auto`}
                </option>
                {subagentGroups.map((group) => (
                  <optgroup
                    key={group.label}
                    label={group.label}
                    className="bg-popover text-popover-foreground"
                  >
                    {group.items.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        className="bg-popover text-popover-foreground"
                      >
                        {opt.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});
