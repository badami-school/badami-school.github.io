#!/bin/bash
# With an own domain (the file CNAME), checks that the domain already leads to GitHub Pages. Publishing it too
# early would send every visitor of the github.io address to a domain that does not answer yet.
cd "$(dirname "$0")/.." || exit 1
[ -f CNAME ] || { echo 'The website has its github.io address.'; exit 0; }
host=$(cat CNAME)
found=$(getent ahostsv4 "$host" | awk '{ print $1 }' | sort -u)
# https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
if [ -z "$found" ] || grep -qvE '^185\.199\.(108|109|110|111)\.153$' <<< "$found"; then
	echo "::error::$host does not lead to GitHub Pages yet. Set its A records first. A new record can take a day. It leads to: ${found:-nothing}"
	exit 1
fi
echo "$host leads to GitHub Pages."
