#!/usr/bin/env bash
# Build an upload-ready ZIP of the skill for claude.ai (Settings → Capabilities → Skills).
#   scripts/build-zip.sh               # without the reference images (~10 MB)
#   scripts/build-zip.sh --references  # with assets/references (~20 MB)
# Packs the git-tracked files in these folders as they are on disk (uncommitted edits included).
# Output: dist/design-styles.zip
set -euo pipefail
cd "$(dirname "$0")/.."

paths=(SKILL.md README.md styles tokens generators assets/textures)
[[ "${1:-}" == "--references" ]] && paths+=(assets/references)

stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
mkdir -p "$stage/design-styles" dist
git ls-files -z -- "${paths[@]}" | rsync -a --from0 --files-from=- ./ "$stage/design-styles/"
rm -f dist/design-styles.zip
(cd "$stage" && zip -qr -X "$OLDPWD/dist/design-styles.zip" design-styles)
echo "Wrote dist/design-styles.zip ($(du -h dist/design-styles.zip | cut -f1))"
