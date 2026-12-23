#!/usr/bin/env bash
# End-to-end native Linux app, isolated display and fresh user directories.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p test-results
scratch="$(mktemp -d "$PWD"/test-results/session.XXXXXX)"
cleanup() {
  for index in {1..20}; do
    if ! mountpoint -q "$scratch/run/gvfs" && ! mountpoint -q "$scratch/run/doc"; then
      rm -rf --one-file-system -- "$scratch"
      return
    fi
    sleep .15
  done
  echo "Skipped cleanup of active mount in $scratch" >&2
}
trap cleanup EXIT
export HOME="$scratch/home" XDG_RUNTIME_DIR="$scratch/run" ISLAND_HOME="$scratch/studio"
export XDG_CONFIG_HOME="$scratch/config" XDG_CACHE_HOME="$scratch/cache" XDG_DATA_HOME="$scratch/data"
mkdir -p "$HOME" "$XDG_CONFIG_HOME" "$XDG_DATA_HOME" "$XDG_CACHE_HOME" "$XDG_RUNTIME_DIR"
chmod 700 "$XDG_RUNTIME_DIR"
export GDK_BACKEND=x11 XDG_SESSION_TYPE=x11 LIBGL_ALWAYS_SOFTWARE=1 TAURI_WEBVIEW_AUTOMATION=true
export GTK_USE_PORTAL=0 NO_AT_BRIDGE=1
unset WAYLAND_DISPLAY DBUS_SESSION_BUS_ADDRESS
xvfb-run -a -s "-screen 0 1700x1070x24 -nolisten tcp +extension GLX" dbus-run-session -- python -B -u tests/desktop.py "$@"
