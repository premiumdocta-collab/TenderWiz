#!/usr/bin/env bash
set -euo pipefail

# Repo name used by default
REPO_NAME="tender-assist-core"

# Ensure gh CLI is available
if ! command -v gh >/dev/null 2>&1; then
  echo "gh (GitHub CLI) is required but not installed. Install it and run 'gh auth login'."
  exit 1
fi

# Ensure authenticated
if ! gh auth status >/dev/null 2>&1; then
  echo "Please run: gh auth login"
  exit 1
fi

# Create initial commit and create/push repo under your authenticated account
git init
git add -A
git commit -m "Initial import: tender-assist-core"

echo "Creating repository '$REPO_NAME' under your authenticated account..."
gh repo create "$REPO_NAME" --public --source=. --remote=origin --push

echo "Repository created and pushed."
echo "Repository URL:"
gh repo view "$REPO_NAME" --json url -q .url