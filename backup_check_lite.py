#!/usr/bin/env python3
"""backup_check_lite — is your newest backup file fresh and non-trivial?

Free, single-file, zero-dependency (Python 3.8+). Checks one directory:
the newest file matching PATTERN must be younger than MAX_AGE_HOURS and
bigger than MIN_SIZE_MB. Exit 0 = OK, 2 = problem (cron-friendly).

Usage:
    python backup_check_lite.py /mnt/backups/acme "*.tar.gz" 26 100

This is the free little brother of Backup Verification Agent — the full
version does multi-client configs, Veeam B&R REST checks, JSON status
endpoints, size-anomaly detection (catches silently shrinking backups),
HTML morning digests, email + Slack alerts. Link in the repo README.
"""
import fnmatch
import sys
import time
from pathlib import Path


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(3)
    root = Path(sys.argv[1])
    pattern = sys.argv[2]
    max_age_h = float(sys.argv[3]) if len(sys.argv) > 3 else 26.0
    min_size_mb = float(sys.argv[4]) if len(sys.argv) > 4 else 0.0

    if not root.exists():
        print(f"FAIL: path does not exist: {root}")
        sys.exit(2)
    newest, mtime = None, -1.0
    for p in root.rglob("*"):
        if p.is_file() and fnmatch.fnmatch(p.name, pattern):
            m = p.stat().st_mtime
            if m > mtime:
                newest, mtime = p, m
    if newest is None:
        print(f"FAIL: no files matching '{pattern}' under {root}")
        sys.exit(2)

    age_h = (time.time() - mtime) / 3600
    size_mb = newest.stat().st_size / 1048576
    detail = f"{newest.name} — age {age_h:.1f} h, {size_mb:.1f} MB"
    if age_h > max_age_h:
        print(f"FAIL: STALE backup — {detail} (limit {max_age_h:.0f} h)")
        sys.exit(2)
    if size_mb < min_size_mb:
        print(f"FAIL: backup too small — {detail} (min {min_size_mb:.0f} MB)")
        sys.exit(2)
    print(f"OK: {detail}")
    sys.exit(0)


if __name__ == "__main__":
    main()
