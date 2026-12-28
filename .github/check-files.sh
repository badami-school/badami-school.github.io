#!/bin/bash
# Checks the website and the app before they are published: every file that a page asks for exists, the
# version is readable, and no secret key slipped in. Prints what is wrong and exits with 1.
cd "$(dirname "$0")/.." || exit 1
failed=0
wrong() { echo "- $1"; failed=1; }

grep -qE '^[0-9]+\.[0-9]+\.[0-9]+$' version.txt 2> /dev/null || wrong 'version.txt is missing or has no version.'
for need in index.html privacy.html app/index.html app/sw.js .nojekyll .github/daily-check.sh; do
	[ -e "$need" ] || wrong "$need is missing."
done

for page in *.html app/*.html; do
	while read -r link; do
		file=${link%%[?#]*}
		[ -z "$file" ] && continue
		case $file in
			/*) path=".$file" ;;
			*) path="$(dirname "$page")/$file" ;;
		esac
		[ "${path: -1}" = / ] && path="${path}index.html"
		[ -e "$path" ] || wrong "$page asks for $file, which does not exist."
	done < <(grep -oP '\b(href|src)="\K[^"]+' "$page" | grep -vE '^([a-z]+:|//|#)' | sort -u)
done

# The public database key starts with sb_publishable_ and belongs here. These never do.
keys=$(grep -rlE --exclude-dir=.git 'sb_secret_[A-Za-z0-9_-]{10}|AIza[A-Za-z0-9_-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY' . | grep -v '/check-files.sh$')
[ -n "$keys" ] && wrong "A secret key is in: $keys"

[ "$failed" = 0 ] && echo "Version $(cat version.txt): every file is there."
exit "$failed"
