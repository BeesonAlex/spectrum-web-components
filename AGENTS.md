# Agents

## Cursor Cloud specific instructions

### Overview

This is the **Spectrum Web Components (SWC)** monorepo by Adobe, containing two generations of web components implementing Adobe's Spectrum design system. See `CONTRIBUTOR-DOCS/01_contributor-guides/03_working-in-the-swc-repo.md` for the full command reference.

### Node version

Requires **Node.js >= 24.11.1** (see `.nvmrc`). The environment uses nvm; activate with:

```
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" && nvm use
```

### Key setup gotchas

- **CEM must be generated before tests or Storybook**: The 2nd-gen tests and Storybook require `.storybook/custom-elements.json`. Run `yarn workspace @adobe/spectrum-wc analyze` before `yarn test:2nd-gen` or starting Storybook. The `yarn start:2nd-gen` script runs this automatically, but `yarn test:2nd-gen` does not.
- **1st-gen must be built for 2nd-gen Storybook (dev mode)**: The 2nd-gen Storybook in dev mode loads a screen-reader addon and guides that reference 1st-gen components. Run `yarn build:1st-gen` before `yarn start:2nd-gen`. Without this, Storybook will fail with esbuild "could not resolve" errors for 1st-gen packages.
- **1st-gen build is NOT needed for 2nd-gen tests**: `yarn test:2nd-gen` runs the Vitest browser tests and does not need 1st-gen artifacts.
- **Contributor docs generation**: Storybook also requires generated contributor docs MDX files. The `yarn start:2nd-gen` script handles this via `generate:contributor-docs`, but if Storybook crashes or you restart manually, run `yarn workspace @adobe/spectrum-wc generate:contributor-docs` first.

### Quick command reference

| Task                    | Command                                                          |
| ----------------------- | ---------------------------------------------------------------- |
| Install deps            | `yarn install`                                                   |
| Build 2nd-gen           | `yarn build:2nd-gen`                                             |
| Build 1st-gen           | `yarn build:1st-gen`                                             |
| Start 2nd-gen Storybook | `yarn start:2nd-gen` (port 6006)                                 |
| Run 2nd-gen tests       | `yarn workspace @adobe/spectrum-wc analyze && yarn test:2nd-gen` |
| Lint 2nd-gen            | `yarn lint:2nd-gen`                                              |
| Lint all                | `yarn lint`                                                      |

### Storybook

- **2nd-gen Storybook** runs on port **6006** via `yarn start:2nd-gen`
- **1st-gen Storybook** runs on port **8080** via `yarn start:1st-gen`

### Git hooks

- **pre-commit**: Runs `yarn lint-staged --allow-empty` (lints staged files)
- **commit-msg**: Runs `yarn commitlint` enforcing conventional commit messages
