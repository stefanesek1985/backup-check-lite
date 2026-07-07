# backup-check-lite

**A backup that is not verified is a hope, not a backup.**

Single-file, zero-dependency backup evidence checker (Python 3.8+). It answers
the question your job monitor doesn't: *is the newest backup file actually
fresh and actually non-trivial in size?*

## Why

Backup jobs report on themselves. When a path changes upstream or a VSS writer
breaks, the job keeps saying "success" — while faithfully archiving nothing.
This tool checks the **evidence**: the newest file matching your pattern must
be young enough and big enough.

## Usage

```bash
python backup_check_lite.py <path> <pattern> [max_age_hours] [min_size_mb]

# examples
python backup_check_lite.py /mnt/backups/acme "*.tar.gz" 26 100
python backup_check_lite.py "D:\Backups\sql" "*.bak" 26 500
```

Output + exit codes (cron/Task Scheduler friendly):

```
OK: backup-2026-07-06.tar.gz — age 4.2 h, 1842.0 MB     # exit 0
FAIL: STALE backup — ... (limit 26 h)                    # exit 2
FAIL: backup too small — ... (min 100 MB)                # exit 2
```

Chain it into anything: `python backup_check_lite.py ... || alert.sh`

## Need more?

The full **Backup Verification Agent** adds, in one file (still zero deps):

- **multi-client config** (TOML) — all your customers, one morning email
- **Veeam B&R checks** via REST API (sessions actually succeeded?)
- **any JSON status endpoint** (NAS apps, Restic/Borg wrappers)
- **size-anomaly detection** — WARN when tonight's backup silently shrinks
  vs the recent median (the classic "job runs, data's gone" signature)
- **HTML morning digest** per client (forward as proof of service) + Slack/
  Discord alerts, `only_on_problems` mode

→ **https://uitsmith.gumroad.com/l/backup-verification-agent** (commercial license covers use across all your clients)

## License (this free tool)

MIT — use it anywhere, no strings.
