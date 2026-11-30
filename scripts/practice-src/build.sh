#!/usr/bin/env bash
# Rebuild the practice-pack PDFs in public/practice/ from the HTML sources here.
# Usage: bash scripts/practice-src/build.sh   (needs google-chrome; pdfinfo optional)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../../public/practice"
mkdir -p "$out"
for name in facility-booking-policy volunteer-handbook-excerpt; do
  google-chrome --headless=new --no-pdf-header-footer \
    --print-to-pdf="$out/$name.pdf" "file://$here/$name.html"
  command -v pdfinfo >/dev/null && pdfinfo "$out/$name.pdf" | grep -E '^(Pages|File size)'
done
