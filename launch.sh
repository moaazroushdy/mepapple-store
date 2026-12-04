#!/bin/sh
# One-step launch flip. Run ONLY when the owner clears launch.
# Usage: ./launch.sh your-real-domain.com
set -e
[ -n "$1" ] || { echo "usage: ./launch.sh your-domain.com"; exit 1; }
for f in index.html privacy.html terms.html sitemap.xml robots.launch.txt; do sed -i "s#YOUR-DOMAIN.example#$1#g" "$f"; done
for f in index.html privacy.html terms.html; do sed -i '/name="robots" content="noindex,nofollow"/d' "$f"; done
# drop the draft banners from the legal pages
sed -i '/data-draft="1"/d' privacy.html terms.html
mv robots.launch.txt robots.txt
echo "Launch flip done for $1. Deploy, then submit sitemap.xml in Google Search Console and Bing Webmaster Tools."
