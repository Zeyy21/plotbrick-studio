#!/usr/bin/env bash
# One-line Mac setup for Plotbrick Studio.
# Paste into Terminal:  curl -fsSL https://zeyy21.github.io/plotbrick-studio/mac-setup.sh | bash
set -euo pipefail
BASE="https://zeyy21.github.io/plotbrick-studio"
DIR="${1:-$HOME/Plotbrick-Studio}"

if [[ "$(uname)" != "Darwin" ]]; then
  echo "This one-liner is for macOS. On Windows: unzip Studio-Shareable.zip and double-click Open Studio.cmd"
  exit 1
fi

mkdir -p "$DIR"
cd "$DIR"
echo "==> Downloading Studio (secret-free bundle) to $DIR ..."
curl -fSL --retry 3 -o studio.zip "$BASE/Studio-Shareable.zip"
echo "==> Unpacking ..."
unzip -oq studio.zip
rm -f studio.zip
chmod +x "Open Studio.command" "Setup.sh" 2>/dev/null || true

echo "==> Starting first-run setup."
echo "    macOS may ask to install Command Line Tools (click Install) or ask for"
echo "    your Mac password (Homebrew). That is normal. The first run also"
echo "    downloads AI models (several GB). Keep this Terminal window open."
echo ""
if [[ -t 0 ]]; then
  set +e; bash "Open Studio.command"; code=$?; set -e
else
  set +e; bash "Open Studio.command" < /dev/tty; code=$?; set -e
fi

if [[ $code -eq 0 || $code -eq 130 ]]; then
  echo ""
  echo "Studio stopped. To reopen later, paste the same command again:"
  echo "  curl -fsSL $BASE/mac-setup.sh | bash"
else
  echo ""
  echo "Setup stopped early (see the messages above)."
  echo "If macOS was installing Command Line Tools or Homebrew, let it finish,"
  echo "then paste the same command again:"
  echo "  curl -fsSL $BASE/mac-setup.sh | bash"
fi
exit $code
