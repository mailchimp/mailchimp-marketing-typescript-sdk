#!/usr/bin/env bash
# Build the SDK, pack it the way npm publishes it, install the tarball into
# this separate project, and run the integration tests against the live API.
#
# Required environment variables:
#   MAILCHIMP_MARKETING_INTEGRATION_TEST_TOKEN  API token for the test account
#   MAILCHIMP_MARKETING_INTEGRATION_TEST_EMAIL  An address on a real domain; tests add +tags to it
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
root="$(dirname "$here")"

: "${MAILCHIMP_MARKETING_INTEGRATION_TEST_TOKEN:?MAILCHIMP_MARKETING_INTEGRATION_TEST_TOKEN must be set}"
: "${MAILCHIMP_MARKETING_INTEGRATION_TEST_EMAIL:?MAILCHIMP_MARKETING_INTEGRATION_TEST_EMAIL must be set}"

cd "$root"
pnpm install --frozen-lockfile
pnpm build

rm -f "$here"/*.tgz
npm pack --pack-destination "$here"

cd "$here"
rm -rf node_modules package-lock.json
npm install --no-save --no-audit --no-fund ./*.tgz
npm test
