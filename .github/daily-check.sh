#!/bin/bash
# Checks that the school's website and database answer. Prints what failed and exits with 1.
# It uses only the public address and key, the same ones every visitor's browser gets, because this
# repository and its logs are public. Never read or print private records here.
cd "$(dirname "$0")/.." || exit 1
config=${1:-assets/js/config.js}
url=$(grep -oP "url: '\K[^']+" "$config")
key=$(grep -oP "key: '\K[^']+" "$config")
if [ -z "$url" ] || [ -z "$key" ]; then
	echo '- The database address was not found in the website files.'
	exit 1
fi

get() {
	curl --fail --silent --show-error --max-time 30 --retry 4 --retry-delay "${RETRY_DELAY:-30}" --retry-all-errors -H "apikey: $key" "$url$1"
}

failed=0
# This reads a row from a public table, which also counts as a visit and stops the free database from pausing.
if [[ $(get '/rest/v1/settings?select=key&limit=1') != '[{'* ]]; then
	echo '- The database did not give an answer.'
	failed=1
fi
if ! get '/auth/v1/health' > /dev/null; then
	echo '- The sign-in service did not answer.'
	failed=1
fi
# The address of the website is an own domain when there is a CNAME. This also fails when the domain or its certificate runs out.
site=$(cat CNAME 2> /dev/null || echo "${GITHUB_REPOSITORY#*/}")
if [ -n "$site" ] && ! curl --fail --silent --show-error --max-time 30 --retry 4 --retry-delay "${RETRY_DELAY:-30}" --retry-all-errors "https://$site/version.txt" > /dev/null; then
	echo "- The website https://$site did not answer. If it has its own domain, check that the domain is paid for."
	failed=1
fi
[ "$failed" = 0 ] && echo 'The website, the database and the sign-in service answer.'
exit "$failed"
