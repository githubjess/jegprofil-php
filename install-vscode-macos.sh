#!/bin/bash
set -euo pipefail

root="$(cd "$(dirname "$0")" && pwd)"
if ! command -v node >/dev/null; then
  echo 'Install Node.js and ensure node is on PATH, then retry.' >&2
  exit 1
fi

vsix="$(node "$root/tools/vscode-dev-controls/package.cjs")"
if [[ ! -f "$vsix" ]]; then
  echo 'Could not package the Development Controls extension.' >&2
  exit 1
fi

# VS Code's bundled CLI also works before the user adds code to PATH.
cli="$(command -v code || true)"
if [[ -z "$cli" ]]; then
  for directory in /Applications "$HOME/Applications"; do
    candidate="$directory/Visual Studio Code.app/Contents/Resources/app/bin/code"
    if [[ -x "$candidate" ]]; then
      cli="$candidate"
      break
    fi
  done
fi
if [[ -z "$cli" ]]; then
  echo "VS Code CLI unavailable. In VS Code, choose Extensions: Install from VSIX... and select $vsix" >&2
  exit 1
fi

if ! "$cli" --install-extension "$vsix"; then
  echo "Extension installation failed. Retry with Extensions: Install from VSIX... using $vsix" >&2
  exit 1
fi
echo 'Open the trusted jegprofil-php folder in VS Code. Reload the window if the buttons are missing.'
