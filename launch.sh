#!/bin/sh
# One-step launch flip. Run ONLY when the owner clears launch.
# Usage: ./launch.sh your-real-domain.com
set -e
[ -n "$1" ] || { echo "usage: ./launch.sh your-domain.com"; exit 1; }
for f in index.html sitemap.xml robots.launch.txt; do sed -i "s#YOUR-DOMAIN.example#$1#g" "$f"; done
sed -i '/name="robots" content="noindex,nofollow"/d' index.html
mv robots.launch.txt robots.txt
echo "Launch flip done for $1. Deploy, then submit sitemap.xml in Google Search Console and Bing Webmaster Tools."
