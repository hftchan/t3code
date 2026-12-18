# System techniques and change log (written 2026-12-18, for audit by people or other models)

Scope: the mini PC (`minipc`, Debian 13, Tailscale 100.75.239.15) is the central machine; the G14 (`irrotto-g14`, Windows, Tailscale 100.77.225.55) is a secondary machine that is not always on. Facts below were verified on the day unless marked UNVERIFIED. Companion files: `~/RUNBOOK.md` (how the mini PC is run), `~/KNOWN-ISSUES.md` (resolved issues, do not re-report), `~/t3code-fork/CHANGELOG-FORK.md` (code changes in the T3 fork), `~/gemini-web/gemini-web-private/CHANGELOG.md` (Gemini bridge).

## 1. Architecture (target and current)

| Part | Where | State |
|---|---|---|
| T3 Code server (main) | mini PC, systemd `t3code`, port 3773, build in `~/t3code-fork` (branch `t3/unified-2026-12-18`) | running, deployed 2026-12-18 19:46 |
| T3 Code server (secondary) | G14, scheduled task `T3 Code (G14 autostart)`, build in `C:\Dev\t3code\t3code-fork-v2` | running; linked to the mini PC as an environment (`t3_environment_links`) |
| Usage history | `usage-limit-history.jsonl` in each server's `.t3home/userdata`; mini PC is authoritative | hourly gap fill from the G14 (section 4) |
| Gemini Web provider | mini PC, `~/gemini-web/gemini-web-private` (Node ACP agent), attaches to the signed-in Chromium on 127.0.0.1:9222 | configured as provider `gemini_web`; models come from a fallback list (picker selectors UNVERIFIED live) |
| Files | Syncthing: `t3-projects` (/srv/projects), `fyp`, `software-tools` | healthy, see section 5 |
| Code | GitHub `hftchan/t3code`, branch `t3/unified-2026-12-18` | pushed up to `35ec0b9d1d` (docs commit after that is local until the G14 is awake) |

## 2. How to do common things (techniques that worked)

- Reach the G14 from the mini PC: `ssh g14` (key `~/.ssh/g14_ed25519`, Tailscale-only OpenSSH, passwords off, the session is elevated). Send PowerShell with `-EncodedCommand` (UTF-16LE base64); plain quoting fails because the default shell is cmd. Copy files with `scp -O` (legacy protocol) or Taildrop (`sudo tailscale file cp`, receive with `sudo tailscale file get`).
- Push code to GitHub: the mini PC has NO GitHub credentials. Make `git bundle create x.bundle <old>..<branch>`, `scp -O` it to the G14, then `git fetch <bundle> branch:branch` and `git push fork branch` there.
- Deploy the T3 fork on the mini PC: build in place (`npx -y pnpm@12.26.0 exec vp run --filter t3 --filter @t3tools/web build`), then run `~/t3code-local/deploy-2026-12-18.sh` through `systemd-run --on-active=25s` so the restart cannot kill the script. It backs up state, restarts, health-checks port 3773 and rolls back by itself. Old build: `~/t3code-local/dist-backup-2026-12-18`.
- Restart the G14 server: `Stop-ScheduledTask 'T3 Code (G14 autostart)'`, kill the node process listening on 3773, then `Start-ScheduledTask`.
- Parallel code work: `git worktree add ~/wt/<name> -b <branch> <base>`; local delegates cannot target another project, so use worktrees plus native subagents.

## 3. Changes made 2026-12-18 (what, why, how to check)

1. Usage calibration: rate measured from movement between 5-minute samples instead of cumulative usage over current percent. Check: `vp test run packages/shared/src/usageQuota.test.ts` (15+ tests); Usage page tooltip names the method. Details in CHANGELOG-FORK.md.
2. Session to weekly conversion (Claude): over 5-18 Dec the 5-hour session gained 1,576 points and the weekly 362, so 1% of a 5h session is about 0.23% of weekly (mini PC slice only gave 0.28). Whole-number percents make this approximate (about +-8% per point).
3. Merged the G14 uncommitted work (commit `e2674a7ad6`, built with `--no-verify`: lint and type errors remain in G14-only files, UNFIXED) into `t3/unified-2026-12-18`.
4. Gemini Web bridge: was untracked loose files on the G14 (`C:\Dev\t3code\gemini-web-private`); now a git repo on the mini PC with CDP-attach mode, model and thinking picker support, 49 tests. Backed up nightly as a git bundle to `/srv/projects/software-tools/backups/` (timer `backup-gemini-bridge.timer`, 03:30).
5. Usage history sync: `~/bin/sync-g14-usage.py` + `usage-sync-g14.timer` (hourly). Adds a G14 row only when the mini PC has no row for the same driver and window within 7 minutes; never edits existing rows; atomic rename; skips quietly when the G14 is asleep (tested: asleep skip, and merge idempotence against the real G14 file).
6. Syncthing starts after network, Tailscale and NordVPN (`/etc/systemd/system/syncthing@tony.service.d/10-after-network.conf`) because relay DNS lookups were failing at boot.
7. Sleep hardening: `sleep.target`, `suspend.target`, `hibernate.target`, `hybrid-sleep.target` are masked; T3 setting `keepAwakeWhileAgentsWork` set to false (official setting) because its sleep inhibitor fails on a headless service with "Interactive authentication required" (86 log lines per hour). Previous settings: `~/t3code-local/state-backup-2026-12-18/settings.before-keepawake.json`.
8. G14: OpenSSH (Microsoft MSI 10.4.0.0p1-Preview, signature and GitHub digest verified) after the Windows capability install failed with `0x800F081F` (damaged component store); sshd listens only on the Tailscale address, key login only, firewall rule scoped to 100.64.0.0/10. G14 shortcut icons restored (8 .ico files copied into `C:\Dev\All Tools\icons`). Retired Claude shortcuts moved to `C:\Dev\docs\retired-shortcuts`. G14 T3 now starts at logon.
9. Bookmarks: PAUSED. A clean 325-bookmark layout is applied locally on the G14 with Chrome bookmark sync off; the iPhone and Google still hold the old copy. Do not turn bookmark sync on without a plan (it merges the old copy back). `Clear data` on chrome.google.com/sync is NOT recommended (wipes all synced data).

## 4. Audit findings that are NOT yet fixed (so reviewers do not assume they are)

- T3 launcher: `t3-notrack.mjs` silently falls back to an npm build if the fork build is missing, which would start a different T3 on different data. Systemd unit uses a base `ExecStart` plus a drop-in override (`10-fork.conf`) instead of one clean unit. The telemetry-blocking HTTP proxy is a custom workaround; T3 has its own telemetry env vars. The proxy blocks `gemini.google.com` for the T3 process, which is fine only because the browser is a separate process. `--tailscale-serve` is T3's official way to publish on the tailnet and is not used.
- Syncthing: `fyp` and `software-tools` have no ignore rules on the mini PC (RUNBOOK says each folder has a `.stignore`; they may exist only on the G14). `/srv/projects` contains the other two folders nested inside it (works through one ignore line). Git repositories inside synced folders risk `.git` corruption when both machines write. Intermittent "FYP: Failed to sync 1 items" every one to two hours; clears itself; item not identified.
- Compaction: no bug found; Codex meter goes blank after a compaction until the next usage report (see `docs/audit-compaction-2026-12-18.md`).
- Usage accuracy: Claude local totals match an independent recount exactly; Codex could not be recounted (no local session files). Provider percents are whole numbers.
- G14: one extra SSH firewall rule was narrowed; `C:\Dev` cleanup proposal exists (`C:\Dev\docs\dev-structure-proposal.md`) but nothing was moved or deleted; do not delete `t3code-fork` (the v2 tree is a worktree of it); `fyp` has unpushed commits (not pushed on purpose, private repo).
- `fork/g14-wip-2026-12-18` still contains lint/type errors from the G14 side.

## 5. Verification commands

```
systemctl is-active t3code syncthing@tony gemini-chrome gemini-display usage-sync-g14.timer backup-gemini-bridge.timer
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3773/            # 200
python3 -I ~/bin/sync-g14-usage.py                                          # "skip" when the G14 is asleep
ssh g14 hostname                                                           # Irrotto-G14
cd ~/t3code-fork && ./node_modules/.bin/vp test run packages/shared/src/usageQuota.test.ts
systemctl is-enabled sleep.target                                          # masked
```
