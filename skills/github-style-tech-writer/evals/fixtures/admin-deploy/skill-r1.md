# Publishing a skill and deploying the website

Add a new skill to the repository and publish it to the GitHub Pages website.

The repository maintainer can publish skills and deploy the website.

## 1. Understand the effects of pushing to `main`

The "Deploy Website to GitHub Pages" workflow builds the Astro website and deploys it to GitHub Pages. When you push to the `main` branch:

* The workflow runs and publishes the site, unless every changed file is in the `archive/` directory.
* The workflow builds the current site from `website/` into `website/dist`.
* The workflow also builds the first version of the site (before the redesign) from commit `8c646bb9` and publishes it at `/v1/`, so the two designs can be compared side by side.
* Only one deployment runs at a time. A deployment in progress always finishes. If more runs are queued behind it, only the latest queued run deploys and the runs between are skipped.

The workflow does not run the root `npm run build` command, so it does not regenerate the `docs/README.*.md` files. Run that command yourself before you push.

### What the workflow runs

The `build` job runs on `ubuntu-latest` with Node.js 24. It runs these steps in order:

1. Checks out the repository with full history, which the site needs for git-based "last updated" dates.
1. Runs `npm ci` in the repository root.
1. Runs `npm ci` in the `website` directory.
1. Runs `npm run website:data` to generate the website data.
1. Runs `npm run build` in the `website` directory to build the Astro site.
1. Builds the `/v1/` site in a separate worktree and copies it to `website/dist/v1`.
1. Uploads `./website/dist` as the Pages artifact.

The `deploy` job waits for `build`, then deploys the artifact to the `github-pages` environment. The workflow token has these permissions:

* `contents: read`
* `id-token: write`
* `pages: write`

## 2. Add the skill

Each skill lives in its own folder, `skills/SKILL-NAME/`. Replace SKILL-NAME with the skill name in lowercase letters and hyphens.

1. Create the `skills/SKILL-NAME/` folder.
1. In that folder, create a `SKILL.md` file that starts with this frontmatter. Replace DESCRIPTION with what the skill does, in 1024 characters or fewer.

   ```yaml
   ---
   name: SKILL-NAME
   description: "DESCRIPTION"
   ---
   ```

   The `name` value must match the folder name. Quote the `description` value if it contains a colon.
1. Optionally, add the skill's scripts, references or templates to the same folder. Keep each file at 5 MB or smaller.
1. To check the skill, run:

   ```shell
   npm run skill:validate
   ```

## 3. Build and push

1. To regenerate the `docs/README.*.md` files, run:

   ```shell
   npm run build
   ```

1. Optionally, to preview the full site in `website/dist`, run:

   ```shell
   npm run website:build
   ```

1. Commit your changes and push them to the `main` branch.

The workflow builds and deploys the website with the new skill.

## Deploying the website without a push

To redeploy the current `main` branch, run the workflow manually.

1. In the repository, click **Actions**.
1. Select the "Deploy Website to GitHub Pages" workflow.
1. Run the workflow on the `main` branch.

## Troubleshooting

### The website did not update after a push

If the push changed only files in `archive/`, the workflow does not run. To publish anyway, run the workflow manually. See [Deploying the website without a push](#deploying-the-website-without-a-push).

If a later run was queued, the workflow skips the earlier queued runs. The latest queued run deploys after the run in progress finishes.

## Further reading

* [CONTRIBUTING.md](CONTRIBUTING.md)
* [archive/CONTRIBUTING.md](archive/CONTRIBUTING.md)
