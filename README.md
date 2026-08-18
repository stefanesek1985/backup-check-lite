# backup-check-lite — verify a backup is actually fresh and non-empty (Python, no dependencies)

**A backup that is not verified is a hope, not a backup.**

Single-file, zero-dependency backup verification script (Python 3.8+). It answers the
question your backup job monitor never does: *is the newest backup file actually recent,
and is it actually big enough to contain anything?*

Works with anything that writes files: Veeam, Acronis, Restic, Borg, Duplicati, rsync,
SQL dumps, NAS jobs, Synology Hyper Backup, Proxmox vzdump, or a homegrown script.

```bash
python backup_check_lite.py /mnt/backups/acme "*.tar.gz" 26 100
```

## Why backup jobs lie

Backup software reports on **itself**. When an upstream path changes, a VSS writer breaks,
a share silently unmounts, or a database is excluded by a filter, the job keeps reporting
"success" while faithfully archiving nothing. The dashboard stays green for weeks.

This script checks the **evidence on disk** instead of the job's own opinion:

- the newest file matching your pattern must be **young enough** (freshness)
- it must be **big enough** (a 3 KB "backup" is not a backup)

Two checks, no agent, no database, no cloud account, no dependencies.

## Usage

```bash
python backup_check_lite.py <path> <pattern> [max_age_hours] [min_size_mb]

# Linux / NAS
python backup_check_lite.py /mnt/backups/acme "*.tar.gz" 26 100

# Windows
python backup_check_lite.py "D:\Backups\sql" "*.bak" 26 500

# Veeam backup files
python backup_check_lite.py "E:\VeeamBackups\Acme" "*.vbk" 30 1000
```

Output and exit codes are cron- and Task-Scheduler-friendly:

```
OK:   backup-2026-07-06.tar.gz — age 4.2 h, 1842.0 MB      # exit 0
FAIL: STALE backup — age 51.0 h (limit 26 h)               # exit 2
FAIL: backup too small — 0.3 MB (min 100 MB)               # exit 2
FAIL: no file matching pattern                             # exit 2
```

Chain it into anything:

```bash
python backup_check_lite.py /mnt/backups/acme "*.tar.gz" 26 100 || /usr/local/bin/alert.sh
```

## Scheduling

**cron** — every morning at 07:00, alert only on failure:

```cron
0 7 * * * /usr/bin/python3 /opt/backup_check_lite.py /mnt/backups/acme "*.tar.gz" 26 100 || curl -s -X POST -d "Backup check failed for acme" https://hooks.slack.com/services/XXX
```

**Windows Task Scheduler** — one line, exit code drives the alert:

```powershell
python C:\tools\backup_check_lite.py "D:\Backups\sql" "*.bak" 26 500
if ($LASTEXITCODE -ne 0) { Send-MailMessage -To ops@example.com -Subject "Backup check FAILED" -SmtpServer smtp.example.com -From alerts@example.com }
```

**Zabbix / PRTG / Nagios / Checkmk** — the exit code is the check result: `0` healthy,
`2` problem. Wrap it as a custom command check; no plugin needed.

**RMM (NinjaOne, Datto, Atera, Action1)** — deploy as a script component and alert on a
non-zero exit code.

## FAQ

**Does it need agents or a service account?** No. It reads file metadata only.

**Does it modify or delete anything?** No. Read-only by design.

**Does it work offline / in an isolated network?** Yes — Python standard library only.

**What Python version?** 3.8 or newer, including the Python bundled with most NAS units.

**Can it check whether a restore actually works?** No. Nothing that only looks at files can.
It verifies freshness and plausible size, which is what catches the common silent failures.

## Scaling this to many clients

This script checks one path. Running it across dozens of clients means dozens of scheduled
tasks and no shared history — so a backup that quietly shrinks from 40 GB to 400 MB still
looks "OK" against a fixed threshold.

The full **Backup Verification Agent** solves exactly that, still as one file with zero
dependencies:

- **multi-client TOML config** — every customer, one morning digest
- **Veeam Backup & Replication REST checks** — did the session actually succeed?
- **any JSON status endpoint** — NAS apps, Restic/Borg wrappers, custom jobs
- **size-anomaly detection** — WARN when tonight's backup silently shrinks against the
  recent median (the classic "job runs, data is gone" signature)
- **HTML morning digest** per client, forwardable as proof of service, plus Slack/Discord
  webhooks and SMTP
- **secrets from environment variables only** — nothing sensitive in config files

→ https://uitsmith.gumroad.com/l/backup-verification-agent

Disclosure: I wrote both this script and the paid agent.

## License

MIT — use it, fork it, ship it inside your own tooling.
