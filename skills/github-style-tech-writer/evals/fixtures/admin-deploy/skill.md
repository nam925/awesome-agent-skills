# Publishing skills and deploying the website

Add a new skill to the repository and publish it on the website, which deploys to GitHub Pages from the `main` branch.

The repository maintainer can publish skills and deploy the website.

## About website deployment

The "Deploy Website to GitHub Pages" workflow builds the Astro website and deploys it to GitHub Pages. The workflow file is `deploy-website.yml`.

The workflow runs in these cases:

* You push to `main`. A push that changes only files in `archive/` does not start the workflow.
* You run the workflow manually from the **Actions** tab.

Only one deployment runs at a time. A running deployment is never canceled. If more runs are queued while a deployment runs, only the latest queued run starts next, and the runs between are skipped.

### What the workflow does

The workflow has a build job and a deploy job. The build job runs on `ubuntu-latest` with Node.js 24 and takes these steps:

1. Checks out the repository with full history. The site uses Git history for its last-updated dates.
1. Runs `npm ci` in the repository root, then in `website/`.
1. Runs `npm run website:data` to generate the website data.
1. Runs `npm run build` in `website/` to build the Astro site into `website/dist`.
1. Builds the first version of the site, from commit `8c646bb9`, with the base path `/awesome-agent-skills/v1/`, and copies it into `website/dist/v1`. This keeps the design from before the redesign available at `/v1/` for side-by-side comparison.
1. Uploads `website/dist` as the Pages artifact.

When the build job succeeds, the deploy job deploys the artifact to the `github-pages` environment. The deployed site URL appears on the workflow run as the environment URL.

## Prerequisites

* Node.js and npm, to run the validation and build scripts.
* A name for the skill in lowercase letters and hyphens, for example `pdf-tools`.

## Adding a skill

1. Create a folder for the skill at `skills/SKILL-NAME/`. Replace SKILL-NAME with the skill name.
1. In that folder, create `SKILL.md`. Add any scripts, references or templates the skill uses to the same folder. Keep every bundled file at 5 MB or less.
1. At the top of `SKILL.md`, add frontmatter with `name` and `description`. The `name` value must match the folder name. The `description` value can be up to 1024 characters. If the description contains a colon, put it in quotation marks.

   ```yaml
   ---
   name: pdf-tools
   description: "Extract text from PDF files: pages, tables and forms."
   ---
   ```

1. Validate the skill.

   ```shell
   npm run skill:validate
   ```

1. Regenerate the `docs/README.*.md` files.

   ```shell
   npm run build
   ```

1. Optionally, to check the site before you publish it, build the full website into `website/dist`.

   ```shell
   npm run website:build
   ```

1. Commit your changes and push them to `main`. The push starts the deployment workflow.

## Deploying the website without a new commit

To redeploy the current `main` branch, run the "Deploy Website to GitHub Pages" workflow from the **Actions** tab of the repository.

## Further reading

* [`archive/CONTRIBUTING.md`](archive/CONTRIBUTING.md), the original, fuller contributing guide
