# Publishing skills and deploying the website

Add a skill to the repository, check it, and publish it to the website on GitHub Pages.

## About publishing

This repository is a personal collection. Its file formats match the [github/awesome-copilot](https://github.com/github/awesome-copilot) repository, so the tooling and website from that repository work without changes.

You publish by pushing to the `main` branch. Each push to `main` runs the "Deploy Website to GitHub Pages" workflow (`deploy-website.yml`), which builds the Astro website and deploys it to GitHub Pages.

## Prerequisites

- Push access to the `main` branch.
- Node.js and npm, to run the checks and builds locally. The workflow uses Node.js 24.

## Adding a skill

1. Create a folder for the skill at `skills/SKILL-NAME/`.
1. In the folder, create `SKILL.md`. Put any scripts, references, or templates for the skill in the same folder.
1. At the top of `SKILL.md`, add front matter with these fields:

   - `name`: Use lowercase letters and hyphens. The value must match the folder name.
   - `description`: Use up to 1024 characters. If the description contains a colon, put it in quotes.

   ```yaml
   ---
   name: SKILL-NAME
   description: "DESCRIPTION"
   ---
   ```

1. Make sure no single file in the folder is larger than 5 MB.
1. Validate the skill.

   ```sh
   npm run skill:validate
   ```

## Adding other content types

Each content type has its own location.

| Type | Location |
| --- | --- |
| Agent | `agents/NAME.agent.md` |
| Instructions | `instructions/NAME.instructions.md` |
| Hook | `hooks/NAME/` |
| Workflow | `workflows/NAME.md` |
| Plugin | `plugins/NAME/` |

To scaffold a new plugin, run `npm run plugin:create`.

For a worked example of each format, see the matching file in the `archive/` folder. The original, fuller contributing guide is in `archive/CONTRIBUTING.md`.

## Building before you push

1. Regenerate the `docs/README.*.md` files.

   ```sh
   npm run build
   ```

1. Optionally, build the full website into `website/dist` to check it locally.

   ```sh
   npm run website:build
   ```

1. Commit your changes, including the regenerated `docs/README.*.md` files.

## Publishing to the website

Push your commit to `main`. The deployment workflow starts automatically.

> [!NOTE]
> A push that changes only files in `archive/` does not start a deployment.

To deploy without pushing, run the workflow manually:

1. On GitHub, go to the **Actions** tab of the repository.
1. Select **Deploy Website to GitHub Pages**.
1. Run the workflow on `main`.

After the deployment finishes, the site URL appears on the `github-pages` environment of the workflow run.

## How the deployment works

The workflow has two jobs. The `deploy` job runs only after the `build` job succeeds.

### Build job

1. Checks out the repository with full Git history. The site uses the history for its "last updated" dates.
1. Sets up Node.js 24 with an npm cache.
1. Installs dependencies with `npm ci`, first at the repository root and then in `website/`.
1. Generates the website data with `npm run website:data`.
1. Builds the Astro site with `npm run build` in `website/`. The output goes to `website/dist`.
1. Builds the first version of the site, from before the redesign, so you can compare the two designs side by side:
   - Checks out commit `8c646bb9` into a temporary Git worktree.
   - Changes the site base path from `/awesome-agent-skills/` to `/awesome-agent-skills/v1/`.
   - Reuses the installed dependencies, generates data, and builds the site.
   - Copies the result to `website/dist/v1`.
1. Configures GitHub Pages and uploads `website/dist` as the Pages artifact.

### Deploy job

Deploys the uploaded artifact to GitHub Pages in the `github-pages` environment.

### Permissions

The workflow's `GITHUB_TOKEN` has these permissions:

- `contents: read`
- `pages: write`
- `id-token: write`

### Concurrent deployments

Only one deployment runs at a time.

- A deployment in progress always runs to completion. It is never canceled.
- If you push several times while a deployment is running, only the latest queued run starts next. The runs queued between them are skipped.

## Troubleshooting

**The site did not update after a push.** Check whether the push changed only files in `archive/`. Those pushes do not start a deployment. Run the workflow manually from the **Actions** tab.

**Your change is not live yet.** Another deployment may still be running. Wait for it to finish. The latest queued run starts after it.

**The `/v1/` build fails.** This step builds the site from commit `8c646bb9`. That commit must stay in the repository history.
