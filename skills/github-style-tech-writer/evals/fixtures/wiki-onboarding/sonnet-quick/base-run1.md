# Developer onboarding

This article covers what you need to get started during your first week. If something doesn't work, ask in #dev-help on Slack.

## Getting access

You need access to the following:

* The `acme-eng` GitHub organization
* The VPN
* The staging AWS account

1. Turn on two-factor authentication (2FA) for your GitHub account. You must have 2FA enabled before you can be added to the organization.
1. Ask your manager to file an IT ticket for all three. Access takes about 2 working days.

## Setting up your local environment

### Requirements

* Docker Desktop 4.x
* Node 20
* `make`
* macOS or Linux. If you use Windows, use WSL2.

### Cloning the repository and starting the app

1. Clone the monorepo.

   ```shell
   git clone git@github.com:acme-eng/platform.git
   ```

1. Navigate to the repository.

   ```shell
   cd platform
   ```

1. Install dependencies and seed a local database.

   ```shell
   make bootstrap
   ```

   The first run takes about 10 minutes.

1. Copy `.env.example` to `.env`.

   ```shell
   cp .env.example .env
   ```

1. In `.env`, set `STRIPE_TEST_KEY`. This is the only value you must set yourself. Get the key from the Engineering vault in 1Password.
1. Start all services.

   ```shell
   make dev
   ```

The app is available at `http://localhost:3000`, and the API is available on port `4000`.

## Working with branches and pull requests

We use trunk-based development.

* Create your branch from `main`. Name it `feature/JIRA-123-short-description`.
* Pull requests require 1 approval and passing CI.
* Merge pull requests with squash merge only.
* Don't push directly to `main`. The branch is protected.

## Deploying

* Merges to `main` deploy automatically to staging.
* Production deploys happen on Tuesdays and Thursdays at 14:00 UTC. The on-call engineer runs them through the #deploys Slack channel.

## Further reading

* [Architecture overview](https://wiki.acme.example/eng/architecture)
* [On-call runbook](https://wiki.acme.example/eng/oncall)
* The code style guide is in the repository at `docs/STYLE.md`.
