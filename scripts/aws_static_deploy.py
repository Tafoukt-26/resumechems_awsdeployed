#!/usr/bin/env python3
"""
Bootstrap S3 + CloudFront (OAC) for static hosting, sync files, invalidate cache.

Requires: pip install boto3
AWS credentials: standard boto3 chain (e.g. ~/.aws/credentials, env vars).
"""

from __future__ import annotations

import argparse
import json
import mimetypes
import os
import secrets
import sys
import time
import uuid
from pathlib import Path
from typing import Optional

import boto3
from botocore.exceptions import ClientError

# Managed-CachingOptimized — ID from AWS docs (CloudFormation / API):
# https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html
CACHE_POLICY_CACHING_OPTIMIZED = "658327ea-f89d-4fab-a63d-7e88639e58f6"

# CloudFront control plane API is only supported via us-east-1 endpoints.
CLOUDFRONT_API_REGION = "us-east-1"

STATE_FILENAME = ".aws-deploy-state.json"


def _repo_root() -> Path:
    return Path(__file__).resolve().parent.parent


def _state_path() -> Path:
    return _repo_root() / STATE_FILENAME


def _enhance_mimetypes() -> None:
    mimetypes.add_type("text/html", ".html")
    mimetypes.add_type("application/javascript", ".js")
    mimetypes.add_type("application/javascript", ".mjs")
    mimetypes.add_type("application/javascript", ".cjs")
    mimetypes.add_type("text/css", ".css")
    mimetypes.add_type("application/json", ".json")
    mimetypes.add_type("application/json", ".map")
    mimetypes.add_type("application/typescript", ".ts")
    mimetypes.add_type("application/typescript", ".tsx")
    mimetypes.add_type("image/svg+xml", ".svg")
    mimetypes.add_type("font/woff2", ".woff2")
    mimetypes.add_type("font/woff", ".woff")


def _content_type_for(path: Path) -> str:
    ctype, _ = mimetypes.guess_type(str(path))
    return ctype or "application/octet-stream"


def _load_state_file() -> Optional[dict]:
    p = _state_path()
    if not p.is_file():
        return None
    return json.loads(p.read_text(encoding="utf-8"))


def resolve_deploy_state() -> dict:
    """
    Local: reads .aws-deploy-state.json from bootstrap.

    CI: set AWS_STATIC_SITE_BUCKET and CLOUDFRONT_DISTRIBUTION_ID (and optionally
    AWS_STATIC_SITE_REGION). Bucket stays private; sync uses SigV4 via your IAM user/role.
    """
    data = _load_state_file()
    if data:
        return data

    bucket = os.environ.get("AWS_STATIC_SITE_BUCKET")
    dist_id = os.environ.get("CLOUDFRONT_DISTRIBUTION_ID")
    region = (
        os.environ.get("AWS_STATIC_SITE_REGION")
        or os.environ.get("AWS_REGION")
        or os.environ.get("AWS_DEFAULT_REGION")
        or "us-east-1"
    )
    if bucket and dist_id:
        return {"bucket": bucket, "distribution_id": dist_id, "region": region}

    print(
        "No deploy state found. Either:\n"
        f"  • Run locally: python3 scripts/aws_static_deploy.py bootstrap\n"
        "  • Or set env AWS_STATIC_SITE_BUCKET and CLOUDFRONT_DISTRIBUTION_ID (CI).",
        file=sys.stderr,
    )
    sys.exit(1)


def _save_state(data: dict) -> None:
    _state_path().write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {_state_path()}")


def bootstrap(region: str, bucket_prefix: str) -> None:
    _enhance_mimetypes()
    suffix = secrets.token_hex(4)
    bucket_name = f"{bucket_prefix}-{suffix}"

    session = boto3.session.Session(region_name=region)
    s3 = session.client("s3")
    sts = session.client("sts")
    cf = boto3.session.Session(region_name=CLOUDFRONT_API_REGION).client("cloudfront")

    account_id = sts.get_caller_identity()["Account"]
    print(f"AWS account: {account_id}, region: {region}")
    print(f"Creating bucket: {bucket_name}")

    try:
        if region == "us-east-1":
            s3.create_bucket(Bucket=bucket_name)
        else:
            s3.create_bucket(
                Bucket=bucket_name,
                CreateBucketConfiguration={"LocationConstraint": region},
            )
    except ClientError as e:
        print(e, file=sys.stderr)
        sys.exit(1)

    s3.put_public_access_block(
        Bucket=bucket_name,
        PublicAccessBlockConfiguration={
            "BlockPublicAcls": True,
            "IgnorePublicAcls": True,
            "BlockPublicPolicy": True,
            "RestrictPublicBuckets": True,
        },
    )

    s3.put_bucket_versioning(
        Bucket=bucket_name,
        VersioningConfiguration={"Status": "Suspended"},
    )

    oac_name = f"{bucket_prefix}-oac-{suffix}"
    oac_resp = cf.create_origin_access_control(
        OriginAccessControlConfig={
            "Name": oac_name,
            "Description": "OAC for S3 static origin (CloudFront only)",
            "SigningBehavior": "always",
            "SigningProtocol": "sigv4",
            "OriginAccessControlOriginType": "s3",
        }
    )
    oac_id = oac_resp["OriginAccessControl"]["Id"]
    print(f"Created Origin Access Control: {oac_id}")

    origin_domain = f"{bucket_name}.s3.{region}.amazonaws.com"
    origin_id = "S3-static-origin"
    caller_ref = f"deploy-{uuid.uuid4()}"

    dist_config = {
        "CallerReference": caller_ref,
        "Comment": f"Static site {bucket_name}",
        "DefaultRootObject": "index.html",
        "Origins": {
            "Quantity": 1,
            "Items": [
                {
                    "Id": origin_id,
                    "DomainName": origin_domain,
                    "OriginAccessControlId": oac_id,
                    "S3OriginConfig": {"OriginAccessIdentity": ""},
                }
            ],
        },
        "DefaultCacheBehavior": {
            "TargetOriginId": origin_id,
            "ViewerProtocolPolicy": "redirect-to-https",
            "AllowedMethods": {
                "Quantity": 2,
                "Items": ["GET", "HEAD"],
                "CachedMethods": {"Quantity": 2, "Items": ["GET", "HEAD"]},
            },
            "Compress": True,
            "CachePolicyId": CACHE_POLICY_CACHING_OPTIMIZED,
        },
        "PriceClass": "PriceClass_100",
        "Enabled": True,
        "HttpVersion": "http2and3",
        "IsIPV6Enabled": True,
    }

    print("Creating CloudFront distribution (often 15–20 minutes until fully deployed)...")
    dist_resp = cf.create_distribution(DistributionConfig=dist_config)
    dist = dist_resp["Distribution"]
    distribution_id = dist["Id"]
    domain_name = dist["DomainName"]
    distribution_arn = dist["ARN"]

    print(f"Distribution ID: {distribution_id}")
    print(f"CloudFront domain: https://{domain_name}")

    bucket_policy = {
        "Version": "2012-10-17",
        "Statement": [
            {
                "Sid": "AllowCloudFrontServicePrincipalReadOnly",
                "Effect": "Allow",
                "Principal": {"Service": "cloudfront.amazonaws.com"},
                "Action": "s3:GetObject",
                "Resource": f"arn:aws:s3:::{bucket_name}/*",
                "Condition": {"StringEquals": {"AWS:SourceArn": distribution_arn}},
            }
        ],
    }
    s3.put_bucket_policy(Bucket=bucket_name, Policy=json.dumps(bucket_policy))
    print("Bucket policy applied (S3 readable only via this distribution).")

    state = {
        "bucket": bucket_name,
        "distribution_id": distribution_id,
        "cloudfront_domain": domain_name,
        "distribution_arn": distribution_arn,
        "region": region,
        "origin_access_control_id": oac_id,
    }
    _save_state(state)


def sync_local(region: str, source_dir: Path, invalidate: bool) -> None:
    _enhance_mimetypes()
    state = resolve_deploy_state()
    bucket = state["bucket"]
    distribution_id = state["distribution_id"]
    bucket_region = state.get("region") or region

    if not source_dir.is_dir():
        print(f"Source directory does not exist: {source_dir}", file=sys.stderr)
        print("Run: npm run build:client", file=sys.stderr)
        sys.exit(1)

    session = boto3.session.Session(region_name=bucket_region)
    s3 = session.client("s3")

    uploaded = 0
    for path in sorted(source_dir.rglob("*")):
        if path.is_dir():
            continue
        rel = path.relative_to(source_dir)
        key = rel.as_posix()
        extra = {"ContentType": _content_type_for(path)}
        s3.upload_file(str(path), bucket, key, ExtraArgs=extra)
        uploaded += 1
        print(f"  uploaded {key} ({extra['ContentType']})")

    print(f"Uploaded {uploaded} objects to s3://{bucket}")

    if invalidate:
        cf = boto3.session.Session(region_name=CLOUDFRONT_API_REGION).client("cloudfront")
        caller_ref = f"sync-{int(time.time())}-{secrets.token_hex(4)}"
        cf.create_invalidation(
            DistributionId=distribution_id,
            InvalidationBatch={
                "Paths": {"Quantity": 1, "Items": ["/*"]},
                "CallerReference": caller_ref,
            },
        )
        print(f"Created CloudFront invalidation /* on distribution {distribution_id}")


def print_site_url() -> None:
    """Print https://<distribution>.cloudfront.net to stdout (for scripts and verification)."""
    domain: Optional[str] = None
    dist_id: str | None = os.environ.get("CLOUDFRONT_DISTRIBUTION_ID")

    file_state = _load_state_file()
    if file_state:
        domain = file_state.get("cloudfront_domain")
        if not dist_id:
            dist_id = file_state.get("distribution_id")

    if not domain and dist_id:
        cf = boto3.session.Session(region_name=CLOUDFRONT_API_REGION).client("cloudfront")
        domain = cf.get_distribution(Id=dist_id)["Distribution"]["DomainName"]

    if not domain:
        print(
            "Could not resolve CloudFront URL. Run bootstrap locally or set CLOUDFRONT_DISTRIBUTION_ID "
            "with credentials that can call cloudfront:GetDistribution.",
            file=sys.stderr,
        )
        sys.exit(1)

    print(f"https://{domain}")


def main() -> None:
    default_region = os.environ.get("AWS_REGION") or os.environ.get("AWS_DEFAULT_REGION") or "us-east-1"
    parser = argparse.ArgumentParser(description="S3 + CloudFront static deploy helper")
    sub = parser.add_subparsers(dest="command", required=True)

    p_boot = sub.add_parser("bootstrap", help="Create S3 bucket, OAC, CloudFront distribution")
    p_boot.add_argument("--region", default=default_region, help="S3 bucket region (default: env or us-east-1)")
    p_boot.add_argument(
        "--bucket-prefix",
        default=os.environ.get("AWS_STATIC_BUCKET_PREFIX", "portfolio-chems"),
        help="Bucket name prefix (default: portfolio-chems or AWS_STATIC_BUCKET_PREFIX)",
    )

    p_sync = sub.add_parser("sync", help="Upload site files and optionally invalidate CloudFront")
    p_sync.add_argument("--region", default=default_region)
    p_sync.add_argument(
        "--source",
        type=Path,
        default=_repo_root() / "dist" / "public",
        help="Local directory to upload (default: dist/public)",
    )
    p_sync.add_argument("--no-invalidate", action="store_true", help="Skip CloudFront invalidation")

    sub.add_parser(
        "print-url",
        help="Print the HTTPS CloudFront URL (stdout only); uses state file or CLOUDFRONT_DISTRIBUTION_ID",
    )

    args = parser.parse_args()

    if args.command == "bootstrap":
        bootstrap(region=args.region, bucket_prefix=args.bucket_prefix)
    elif args.command == "sync":
        sync_local(
            region=args.region,
            source_dir=args.source.expanduser().resolve(),
            invalidate=not args.no_invalidate,
        )
    elif args.command == "print-url":
        print_site_url()


if __name__ == "__main__":
    main()
