#!/bin/bash
set -e

# Install/update dependencies
npm install --prefer-offline

# Clear stale Next.js build cache so the dev server recompiles cleanly
rm -rf .next
