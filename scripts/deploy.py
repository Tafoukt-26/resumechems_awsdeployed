#!/usr/bin/env python3
"""
Production deploy: upload dist/public to private S3 and invalidate CloudFront.

Delegates to aws_static_deploy.py sync. Forwards extra CLI args (e.g. --no-invalidate).

Local: create infra once with `python3 scripts/aws_static_deploy.py bootstrap` (writes
.aws-deploy-state.json).

CI: set AWS_STATIC_SITE_BUCKET, CLOUDFRONT_DISTRIBUTION_ID, and AWS_STATIC_SITE_REGION
(or AWS_REGION). Supply AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY or OIDC credentials.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path


def main() -> int:
    repo = Path(__file__).resolve().parent.parent
    script = repo / "scripts" / "aws_static_deploy.py"
    cmd = [sys.executable, str(script), "sync", *sys.argv[1:]]
    return subprocess.call(cmd, cwd=str(repo))


if __name__ == "__main__":
    raise SystemExit(main())
