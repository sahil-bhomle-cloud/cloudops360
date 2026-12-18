# Git and GitHub workflow

## First push
    git init -b main
    git add . && git status        # confirm .env, terraform.tfvars, *.tfstate are NOT listed
    git commit -m "chore: initial CloudOps360 three-tier project"
    # create an empty repo on github.com (no README), then:
    git remote add origin https://github.com/<you>/cloudops360.git
    git push -u origin main

## Branches
| Branch | Purpose |
|---|---|
| `main` | Always deployable. Jenkins deploys from here. |
| `develop` | Integration branch for finished features. |
| `feature/<name>` | One change each, e.g. `feature/terraform-rds`. |

    git switch -c develop && git push -u origin develop
    git switch -c feature/grafana-dashboard develop
    # work, commit, push, open a Pull Request into develop, merge, delete the branch

## Commit messages
`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `infra:` followed by a short sentence in the imperative.

## Never commit
`.env`, `terraform.tfvars`, `*.tfstate`, `*.pem`, passwords. If one leaks: rotate the secret first, then clean history.

## Documentation checklist
README (overview, quick start), `docs/ARCHITECTURE.md`, screenshots in `docs/screenshots/`, updated whenever behaviour changes.
