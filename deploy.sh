#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

npm run build:client

STATE="$ROOT/.aws-deploy-state.json"
if [[ ! -f "$STATE" ]]; then
  echo "First deployment: creating S3 bucket, OAC, and CloudFront distribution..."
  python3 scripts/aws_static_deploy.py bootstrap
fi

python3 scripts/aws_static_deploy.py sync

echo ""
echo "Site URL:"
python3 scripts/aws_static_deploy.py print-url
echo ""
echo "If this was the first CloudFront deploy, wait until the distribution status is Deployed in AWS console."
