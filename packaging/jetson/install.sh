#!/usr/bin/env bash
# Puts Island Runtime on the robot's computer. Run it on the Jetson, in this folder:
#   ./install.sh                      readings only
#   ./install.sh --allow-motion DIR   Studio may also start the movements in DIR/movement
#   ./install.sh --remove             take it off again (the pairing identity stays in /var/lib)
# It never moves the robot. Movements stay locked until --allow-motion is given.
set -euo pipefail
cd "$(dirname "$0")"
root="${ISLAND_TEST_ROOT:-}" # only for tests: write below this folder and start nothing
port=48165 motion="" remove="" address="${ISLAND_ADDRESS:-}"
while [ $# -gt 0 ]; do
  case "$1" in
    --allow-motion) motion="${2:?Give the folder that contains movement}"; shift 2 ;;
    --address) address="${2:?Give the address of this computer}"; shift 2 ;;
    --remove) remove=1; shift ;;
    *) sed -n '2,7p' "$0"; exit 1 ;;
  esac
done
as_root() { if [ -n "$root" ]; then "$@"; else sudo "$@"; fi; }
[ "$(id -u)" != 0 ] || { echo "Run this as the user you log in with, not as root."; exit 1; }
if [ -n "$remove" ]; then
  as_root systemctl disable --now island-runtime island-bridge || true
  as_root rm -rf /opt/island-runtime /usr/local/bin/island-pair \
    /etc/systemd/system/island-runtime.service /etc/systemd/system/island-bridge.service
  as_root systemctl daemon-reload
  echo "Removed. /var/lib/island-runtime still holds the identity and the stored programs."
  exit 0
fi
[[ "$(./island-runtime 2>&1 || true)" == *serve* ]] || { echo "This package does not fit this computer ($(uname -m))."; exit 1; }
[ -n "$address" ] || address="$(ip -4 route get 1.1.1.1 2>/dev/null | sed -n 's/.* src \([0-9.]*\).*/\1/p')"
[ -n "$address" ] || { echo "No network found. Connect to the Wi-Fi first, or give --address."; exit 1; }
allow=0
if [ -n "$motion" ]; then
  motion="$(realpath "$motion")"
  [ -f "$motion/movement/__main__.py" ] || { echo "No movement folder in $motion"; exit 1; }
  sudo -n true 2>/dev/null || [ -n "$root" ] || {
    echo "The movement programs need sudo without a password for $(id -un). Set that up first."
    exit 1
  }
  allow=1
fi
as_root install -d "$root/opt/island-runtime" "$root/usr/local/bin" "$root/etc/systemd/system"
as_root install -m 755 island-runtime "$root/opt/island-runtime/"
as_root install -m 644 luma_bridge.py island_feedback.py "$root/opt/island-runtime/"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
fill() { sed -e "s|@USER@|$(id -un)|" -e "s|@BIND@|0.0.0.0:$port|" -e "s|@ALLOW@|$allow|" -e "s|@MOVEMENT@|$motion|" "$1" > "$tmp/$(basename "$1")"; }
fill island-runtime.service
fill island-bridge.service
cat > "$tmp/island-pair" <<P
#!/bin/sh
# Prints the pairing code for the address this computer has right now.
a="\${1:-\$(ip -4 route get 1.1.1.1 2>/dev/null | sed -n 's/.* src \([0-9.]*\).*/\1/p')}"
[ -n "\$a" ] || { echo "No network. Give the address: island-pair 192.168.1.20" >&2; exit 1; }
ISLAND_RUNTIME_DIR=/var/lib/island-runtime exec /opt/island-runtime/island-runtime pair "\$a:$port"
P
as_root install -m 644 "$tmp"/island-*.service "$root/etc/systemd/system/"
as_root install -m 755 "$tmp/island-pair" "$root/usr/local/bin/"
[ -z "$root" ] || exit 0
sudo systemctl daemon-reload
sudo systemctl enable --quiet island-runtime island-bridge
sudo systemctl restart island-runtime island-bridge
sleep 2
systemctl is-active --quiet island-runtime || { journalctl -u island-runtime -n 15 --no-pager; exit 1; }
echo "Island Runtime is on. Motion: $([ $allow = 1 ] && echo ALLOWED || echo off)"
echo "Paste this private code into Island Studio, Devices:"
island-pair "$address"
