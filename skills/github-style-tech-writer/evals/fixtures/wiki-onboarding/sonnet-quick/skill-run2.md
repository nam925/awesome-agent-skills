# Onboarding for new developers

Get access, set up the `platform` monorepo locally, and learn how the team works during your first week. If anything is broken, ask in #dev-help on Slack.

## Getting access

You need access to these systems:

* GitHub organization (`acme-eng`)
* Staging AWS account
* VPN

Ask your manager to file an IT ticket for all three. The request takes about 2 working days. To be added to the GitHub organization, you must first turn on 2FA.

## Setting up your local environment

### Prerequisites

You need:

* Docker Desktop 4.x
* Node 20
* make
* Mac or Linux. If you use Windows, use WSL2.

### Cloning the repository and starting the app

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

After `make dev` starts, the app is at http://localhost:3000 and the API is on port 4000.

## Working with branches and pull requests

The team uses trunk-based development.

1. Branch off `main`. Name the branch `feature/JIRA-123-short-description`, replacing JIRA-123-short-description with your ticket number and a short description.
1. Open a pull request. A pull request needs 1 approval and green CI.
1. Merge the pull request with squash merge. Squash merge is the only merge method.

You cannot push to `main` directly. The branch is protected.

## Deploying

Merges to `main` deploy to staging automatically.

Production deploys happen on Tuesdays and Thursdays at 14:00 UTC through the #deploys channel. The on-call person runs them.

## Further reading

* [Architecture overview](https://wiki.acme.example/eng/architecture)
* [On-call runbook](https://wiki.acme.example/eng/oncall)
* The code style guide, in the repository at `docs/STYLE.md`
