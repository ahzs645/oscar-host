#!/usr/bin/env bash
set -euo pipefail
oscar_script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
oscar_live_dir="${OSCAR_LIVE_DIR:-/workspace/scratch/carlos-live}"
oscar_source_dir="${OSCAR_SOURCE_DIR:-/workspace/scratch/carlos-source}"
oscar_release=2026.08.0-alpha19
mkdir -p "$oscar_live_dir"
if [ ! -e "$oscar_source_dir/.git" ]; then
  git clone --depth 1 --filter=blob:none --sparse --branch "$oscar_release" https://github.com/carlos-emr/carlos.git "$oscar_source_dir"
  git -C "$oscar_source_dir" sparse-checkout set .devcontainer database
fi
node "$oscar_script_dir/prepare.mjs" "$oscar_source_dir" "$oscar_live_dir"
verify_file() {
  printf '%s  %s\n' "$2" "$1" | sha256sum --check --status
}
fetch_verified() {
  local destination="$1" checksum="$2" url="$3"
  if [ -f "$destination" ] && verify_file "$destination" "$checksum"; then return; fi
  curl --fail --show-error --location --retry 2 "$url" -o "$destination.partial"
  verify_file "$destination.partial" "$checksum"
  mv "$destination.partial" "$destination"
}
fetch_verified "$oscar_live_dir/carlos.war" 3b0656f9967e8a5eef0902fb3fffdeec7336b814913c5eec8f98ea86220026b0 \
  "https://github.com/carlos-emr/carlos/releases/download/$oscar_release/carlos-$oscar_release.war"
fetch_verified "$oscar_live_dir/drugref.deb" b980c069deec7c4f19ca4d16640ddbe504c45cf3799506314ef457d15e8f53a7 \
  "https://github.com/carlos-emr/carlos/releases/download/$oscar_release/carlos-emr-drugref_2026.08.0.alpha19_all.deb"
if [ ! -d "$oscar_live_dir/drugref-package/usr/share/carlos-emr/webapp/drugref2" ]; then
  dpkg-deb --extract "$oscar_live_dir/drugref.deb" "$oscar_live_dir/drugref-package"
fi
docker compose --env-file "$oscar_live_dir/.env" -f "$oscar_script_dir/compose.yaml" up -d
printf 'CARLOS is starting at http://localhost:8080/carlos/\n'
