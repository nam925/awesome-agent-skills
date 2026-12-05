# Quickstart for developer onboarding

Get access, set up the `platform` monorepo locally, and learn how branches, pull requests and deploys work during your first week.

If anything is broken, ask in the #dev-help channel on Slack.

## Prerequisites

Before you set up the monorepo, make sure you have:

* A Mac or Linux computer. On Windows, use WSL2.
* Docker Desktop 4.x.
* Node 20.
* `make`.

## Getting access

You need access to:

* The `acme-eng` GitHub organization
* The VPN
* The staging AWS account

To get access:

1. Turn on 2FA for your GitHub account. You need 2FA before you can be added to the GitHub organization.
1. Ask your manager to file an IT ticket for all three. Access takes about 2 working days.

## Setting up your local environment

1. Clone the monorepo.

   ```shell
   git clone git@github.com:acme-eng/platform.git
   ```

1. Change to the `platform` directory.

   ```shell
   cd platform
   ```

1. Copy `.env.example` to `.env`.

1. In the `.env` file, set `STRIPE_TEST_KEY`. This is the only value you must set yourself. Get the key from 1Password, in the Engineering vault.
1. Install dependencies and seed a local database. The first run takes about 10 minutes.

   ```shell
   make bootstrap
   ```

1. Start everything.

   ```shell
   make dev
   ```

The app runs at `http://localhost:3000`. The API runs on port 4000.

## Working with branches and pull requests

The team uses trunk-based development.

1. Branch off `main`. Name the branch like `feature/JIRA-123-short-description`.
1. Open a pull request. A pull request needs 1 approval and green CI.
1. Merge the pull request with a squash merge. Squash merge is the only merge method.

Do not push to `main` directly. The branch is protected.

## Deploying

* Merges to `main` deploy to staging automatically.
* Production deploys happen on Tuesdays and Thursdays at 14:00 UTC, through the #deploys channel. The on-call person runs them.

## Further reading

* [Architecture overview](https://wiki.acme.example/eng/architecture)
* [On-call runbook](https://wiki.acme.example/eng/oncall)
* The code style guide, in the repository at `docs/STYLE.md`
