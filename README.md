# Elite Pre-School, Badami

The published website and app of **Elite Pre-School**, an English-medium nursery, LKG and UKG in Badami, Karnataka, run by **Shri Shankari Educational Society**.

- Website for parents: https://elitepreschool.github.io/
- App for parents and staff: https://elitepreschool.github.io/app/
- Version online now: https://elitepreschool.github.io/version.txt

These files are made by a build in a private repository. Change them there, not here. Nothing private is in these files: the school's records are in a database that decides what each person may see.

## What belongs here only

| File | What it does |
|---|---|
| `.github/workflows/daily-check.yml` | Checks the database every morning, and opens an issue when something is wrong |
| `.github/workflows/check-files.yml` | Looks for missing files and secret keys in every pull request |
| `.github/workflows/publish.yml` | Tests, numbers and publishes the newest change from the private repository |
| `.github/check-address.sh` | Stops the publishing when an own domain does not lead here yet |
| `.github/workflows/go-back.yml` | Puts an older version back online |
| `README.md`, `SECURITY.md`, `.nojekyll` | About this repository |

## Something is wrong after publishing

Open [Go back to an older version](https://github.com/elitepreschool/elitepreschool.github.io/actions/workflows/go-back.yml), tap **Run workflow**, and type an earlier version, such as `1.0.0`. `0.9.0` is the one before the first official version. It is back in a few minutes, and saved records are not touched.

## Credits

The design is based on [Alpha by HTML5 UP](https://html5up.net/alpha), under the [Creative Commons Attribution 3.0 license](https://creativecommons.org/licenses/by/3.0/). The name, words and drawings of the school are its own.
