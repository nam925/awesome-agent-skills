# Onboarding as a developer

Get access, set up your local development environment and learn how the team works during your first week as a developer.

## Branches and pull requests

The team uses trunk-based development. These rules apply to every change:

* Branch off `main`.
* Name your branch `feature/JIRA-123-short-description`.
* Get 1 approval and green CI on your pull request before you merge.
* Use squash merge only.
* Do not push to `main` directly. The `main` branch is protected.

## Deploys

Merges to `main` deploy to staging automatically.

Production deploys happen on Tuesdays and Thursdays at 14:00 UTC through the `#deploys` channel. The on-call person runs them.

## Prerequisites

### Access

You need access to these systems:

* GitHub organization `acme-eng`
* Staging AWS account
* VPN

Ask your manager to file an IT ticket for all three. The ticket takes about 2 working days.

> [!IMPORTANT]
> Turn on two-factor authentication (2FA) for GitHub. You cannot be added to the GitHub organization without it.

### Software

Install this software:

* Docker Desktop 4.x
* make
* Node 20

Use Mac or Linux. On Windows, use WSL2.

## Setting up your local environment

1. Clone the monorepo.

   ```shell
   git clone git@github.com:acme-eng/platform.git
   ```

1. Go to the `platform` directory and run `make bootstrap`. This command installs dependencies and seeds a local database. The first run takes about 10 minutes.

   ```shell
   cd platform
   make bootstrap
   ```

1. Copy `.env.example` to `.env`.
1. In `.env`, set `STRIPE_TEST_KEY`. This is the only value you have to set yourself. Get the key from 1Password, in the Engineering vault.
1. Start everything.

   ```shell
   make dev
   ```

   The `make dev` command starts everything on `http://localhost:3000`. The API runs on port 4000.

## Getting help

If anything is broken, ask in the `#dev-help` channel on Slack.

## Further reading

* [Architecture overview](https://wiki.acme.example/eng/architecture)
* [On-call runbook](https://wiki.acme.example/eng/oncall)
* Code style guide: `docs/STYLE.md` in the repository
