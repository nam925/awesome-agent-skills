# Onboarding for developers

Set up access and your local environment, and learn how the team handles branches, pull requests and deploys during your first week.

If something is broken, ask in the #dev-help channel on Slack.

## Getting access

You need access to these systems:

* GitHub organization (`acme-eng`)
* VPN
* Staging AWS account

To get access, ask your manager to file an IT ticket for all three. Access takes about 2 working days. To be added to the GitHub organization, you must first turn on 2FA for your GitHub account.

## Setting up your local environment

### Prerequisites

You need the following installed:

* Docker Desktop 4.x
* Node 20
* make

You need a Mac or Linux computer. If you use Windows, use WSL2.

### Cloning the repository and starting the app

1. Clone the monorepo:

   ```shell
   git clone git@github.com:acme-eng/platform.git
   ```

1. Change to the `platform` directory:

   ```shell
   cd platform
   ```

1. Install dependencies and seed a local database. The first run takes about 10 minutes.

   ```shell
   make bootstrap
   ```

1. Copy `.env.example` to `.env`.
1. In the `.env` file, set `STRIPE_TEST_KEY`. This is the only variable you must set yourself. Get the value from the Engineering vault in 1Password.
1. Start all services:

   ```shell
   make dev
   ```

   The app runs at `http://localhost:3000`. The API runs on port 4000.

## Working with branches and pull requests

The team uses trunk-based development.

1. Branch off `main`. Name your branch like `feature/JIRA-123-short-description`.
1. Open a pull request. A pull request needs 1 approval and green CI.
1. Merge the pull request with squash merge. Squash merge is the only merge method.

Do not push to `main` directly. The branch is protected.

## Deploying changes

Merges to `main` deploy to staging automatically.

Production deploys happen on Tuesdays and Thursdays at 14:00 UTC through the #deploys channel. The on-call person runs them.

## Further reading

* [Architecture overview](https://wiki.acme.example/eng/architecture)
* [On-call runbook](https://wiki.acme.example/eng/oncall)
* The code style guide, in the repository at `docs/STYLE.md`
