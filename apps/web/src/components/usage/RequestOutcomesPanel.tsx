import type {
  EnvironmentId,
  RequestOutcome,
  RequestOutcomeGroup,
  RequestPurpose,
  RequestVerdict,
} from "@t3tools/contracts";
import { formatUsd } from "@t3tools/shared/usageFormat";
import { Link } from "@tanstack/react-router";
import { useGT, useLocale } from "gt-react";
import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";

import { useEnvironmentQuery } from "../../state/query";
import { serverEnvironment } from "../../state/server";
import { useAtomCommand } from "../../state/use-atom-command";
import { Button } from "../ui/button";

function GroupTable({
  heading,
  groups,
  labelOf,
}: {
  readonly heading: string;
  readonly groups: readonly RequestOutcomeGroup[];
  readonly labelOf: (key: string) => string;
}) {
  const gt = useGT();
  const locale = useLocale();
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs tabular-nums">
        <thead className="text-left text-muted-foreground">
          <tr>
            <th className="py-1 pr-3 font-normal">{heading}</th>
            <th className="pr-3 font-normal">{gt`Requests`}</th>
            <th className="pr-3 font-normal">{gt`Not asked again`}</th>
            <th className="pr-3 font-normal">{gt`API cost`}</th>
            <th className="font-normal">{gt`Cost per request that held`}</th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <tr key={group.key}>
              <td className="py-1 pr-3">{labelOf(group.key)}</td>
              <td className="pr-3">{group.requests}</td>
              <td className="pr-3">
                {group.judged === 0
                  ? "-"
                  : `${Math.round((100 * group.succeeded) / group.judged)}% (${group.succeeded}/${group.judged})`}
              </td>
              <td className="pr-3">
                {group.costedRequests === 0 ? "-" : formatUsd(group.costUsd, locale)}
              </td>
              <td>
                {group.costPerSuccessUsd === null
                  ? "-"
                  : formatUsd(group.costPerSuccessUsd, locale)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RequestOutcomesPanel({
  environmentId,
  label,
}: {
  readonly environmentId: EnvironmentId;
  /** Environment name, shown when several are selected. */
  readonly label: string | null;
}) {
  const gt = useGT();
  const locale = useLocale();
  const query = useEnvironmentQuery(
    serverEnvironment.requestOutcomes({ environmentId, input: {} }),
  );
  const setVerdict = useAtomCommand(serverEnvironment.setRequestVerdict, "request rating");
  const data = query.data;
  if (data === null || data.recent.length === 0) return null;

  const purposes: Record<RequestPurpose, string> = {
    fix: gt`Fix`,
    build: gt`Build`,
    review: gt`Check`,
    operate: gt`Operate`,
    research: gt`Research`,
    other: gt`Other`,
  };
  const outcomes: Record<RequestOutcome, string> = {
    accepted: gt`Accepted`,
    movedOn: gt`Moved on`,
    reprompted: gt`Asked again`,
    failed: gt`Failed`,
    interrupted: gt`Stopped`,
    pending: gt`No reply yet`,
  };
  const rate = async (runId: string, verdict: RequestVerdict | null) => {
    await setVerdict({ environmentId, input: { runId, verdict } });
    query.refresh();
  };

  return (
    <details className="space-y-2">
      <summary className="cursor-pointer text-sm font-medium text-foreground">
        {gt`What requests were for and whether you had to ask again`}
        {label === null ? "" : ` · ${label}`}
      </summary>
      <p className="text-xs text-muted-foreground">
        {gt`Messages you sent in the last ${{ days: data.sinceDays }} days. Purpose and result are guessed from wording: moving on counts as success, so real satisfaction may be lower. Your rating replaces the guess.`}
      </p>
      <GroupTable heading={gt`Model · effort`} groups={data.byModel} labelOf={(key) => key} />
      <GroupTable
        heading={gt`Purpose`}
        groups={data.byPurpose}
        labelOf={(key) => purposes[key as RequestPurpose] ?? key}
      />
      <ul className="flex flex-col divide-y divide-border text-xs">
        {data.recent.map((entry) => (
          <li key={entry.runId} className="flex items-center gap-2 py-1.5">
            <div className="min-w-0 flex-1">
              <Link
                to="/$environmentId/$threadId"
                params={{ environmentId, threadId: entry.threadId }}
                className="block truncate text-foreground hover:underline"
              >
                {entry.excerpt || gt`(no text)`}
              </Link>
              <span className="text-muted-foreground">
                {purposes[entry.purpose]} · {outcomes[entry.outcome]} · {entry.model} ·{" "}
                {entry.effort}
                {entry.costUsd === null ? "" : ` · ${formatUsd(entry.costUsd, locale)}`}
              </span>
            </div>
            <Button
              size="icon-xs"
              variant={entry.verdict === "good" ? "secondary" : "ghost"}
              aria-label={gt`This worked`}
              aria-pressed={entry.verdict === "good"}
              onClick={() => void rate(entry.runId, entry.verdict === "good" ? null : "good")}
            >
              <ThumbsUpIcon />
            </Button>
            <Button
              size="icon-xs"
              variant={entry.verdict === "bad" ? "secondary" : "ghost"}
              aria-label={gt`This did not work`}
              aria-pressed={entry.verdict === "bad"}
              onClick={() => void rate(entry.runId, entry.verdict === "bad" ? null : "bad")}
            >
              <ThumbsDownIcon />
            </Button>
          </li>
        ))}
      </ul>
    </details>
  );
}
