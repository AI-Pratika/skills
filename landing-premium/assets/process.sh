#!/bin/bash
# LANDING PREMIUM — ffmpeg asset pipeline
# Reads raw Seedance clips from assets/video/raw/clip1..N.mp4 and produces:
#   · hero scroll-scrub frames + manifest   (from the HERO clip)
#   · web-optimised cinema background videos
#   · lightweight card hover loops
#   · poster stills for every video + card
#
# Adapt the mapping block below to your brief (which clip feeds which slot),
# then run:  ./tools/process.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RAW="$ROOT/assets/video/raw"; V="$ROOT/assets/video"
F="$ROOT/assets/frames/hero"; P="$ROOT/assets/posters"
mkdir -p "$V" "$F" "$P"
Q(){ ffmpeg -y -loglevel error "$@"; }

# ---- helpers ----
opt_bg(){   Q -i "$1" -vf "scale=1280:-2:flags=lanczos" -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 24 -preset veryfast -movflags +faststart -an "$2"; }
opt_card(){ Q -i "$1" -vf "scale=760:-2:flags=lanczos"  -c:v libx264 -pix_fmt yuv420p -crf 27 -preset veryfast -movflags +faststart -an "$2"; }
poster(){   Q -ss "$3" -i "$1" -frames:v 1 -vf "scale=1600:-2:flags=lanczos" -q:v 3 "$2"; }  # $3 = seconds-in

# ============================================================
# MAPPING — edit these to match your project's clips & slots
# ============================================================
HERO_CLIP="$RAW/clip1.mp4"                       # → scroll-scrub frames
BG_CLIPS=( "$RAW/clip2.mp4" "$RAW/clip3.mp4" "$RAW/clip4.mp4" )    # → clip2/3/4.mp4 backgrounds
BG_OUT=(   "clip2.mp4"      "clip3.mp4"      "clip4.mp4" )
CARD_CLIPS=( "$RAW/clip1.mp4" "$RAW/clip2.mp4" "$RAW/clip4.mp4" )  # → card hover loops
CARD_OUT=(   "card-1.mp4"     "card-2.mp4"     "card-3.mp4" )
# poster:  "src|out.jpg|seconds"
POSTERS=( "$RAW/clip1.mp4|hero_src.jpg|1.5" "$RAW/clip2.mp4|a.jpg|2.6" "$RAW/clip3.mp4|b.jpg|3.0" \
          "$RAW/clip4.mp4|c.jpg|3.4" "$RAW/clip1.mp4|card1.jpg|1.5" "$RAW/clip2.mp4|card2.jpg|4.5" "$RAW/clip4.mp4|card3.jpg|1.2" )
# ============================================================

echo "· hero frames (scroll-scrub) …"
rm -rf "$F"; mkdir -p "$F"
Q -i "$HERO_CLIP" -vf "fps=18,scale=1366:-2:flags=lanczos" -q:v 3 "$F/f_%04d.jpg"
N=$(ls "$F" | grep -c '\.jpg$'); printf '{"count": %s}\n' "$N" > "$F/manifest.json"
echo "  → $N frames"

echo "· cinema backgrounds …"
for i in "${!BG_CLIPS[@]}"; do opt_bg "${BG_CLIPS[$i]}" "$V/${BG_OUT[$i]}"; done

echo "· card hover loops …"
for i in "${!CARD_CLIPS[@]}"; do opt_card "${CARD_CLIPS[$i]}" "$V/${CARD_OUT[$i]}"; done

echo "· poster stills …"
for spec in "${POSTERS[@]}"; do IFS='|' read -r src out sec <<< "$spec"; poster "$src" "$P/$out" "$sec"; done

echo "· sizes:"; du -sh "$V"/*.mp4 "$F" 2>/dev/null || true
echo "done. (Note: the hero poster is usually the AI still itself, not a video frame —"
echo " save assets/posters/hero.jpg from your chosen hero image, higher quality than hero_src.jpg.)"
