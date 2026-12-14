# Contributing to HOD Tournaments

Thanks for your interest! 🎉

## Workflow

> [!IMPORTANT]
> Please **open a pull request** — don't push directly to `main`.

1. Fork the repo and create a branch: `git checkout -b feat/my-feature`
2. Make your changes and check that the project still builds / runs:
   ```sh
   npm ci             # install
   npm run typecheck  # TypeScript
   npm run lint       # ESLint
   npm test           # Vitest
   npm run build      # production build in dist/
   ```
3. Commit following the convention below.
4. Open a pull request describing **what** you changed and **why**.

## Commit convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional scope>): <short description>
```

| Type       | Use for                                   |
| ---------- | ----------------------------------------- |
| `feat`     | a new feature                             |
| `fix`      | a bug fix                                 |
| `docs`     | documentation only                        |
| `style`    | formatting, no code change                |
| `refactor` | code change that is neither fix nor feat  |
| `perf`     | performance improvement                   |
| `test`     | adding or fixing tests                    |
| `build`    | build system, deployment                  |
| `ci`       | GitHub Actions workflows                  |
| `chore`    | tooling, dependencies, config             |

Examples:

```
feat: show loading and error states for the ranking
fix(ranking): clear dance interval on unmount
docs(readme): update screenshot
```

## Reporting a bug

Open an issue with steps to reproduce, what you expected and what happened.
