# Onboarding as a developer

Use this page to request access, set up your local environment, and learn how the team works during your first week.

## About branches and pull requests

The team uses trunk-based development. Follow these rules for branches and pull requests:

* Branch off `main`.
* Name your branch like `feature/JIRA-123-short-description`.
* Pull requests need 1 approval and green CI.
* Use squash merge only.
* Do not push to `main` directly. The `main` branch is protected.

The code style guide is in the repository under `docs/STYLE.md`.

## About deploys

Merges to `main` deploy to staging automatically.

Production deploys happen on Tuesdays and Thursdays at 14:00 UTC through the `#deploys` channel. The on-call person runs them.

## Requesting access

You need access to the GitHub organization `acme-eng`, the VPN, and the staging AWS account.

### Prerequisites for access

Turn on 2FA. You must turn on 2FA before you can be added to the GitHub organization.

### Asking for access

1. Ask your manager to file an IT ticket for access to the GitHub organization, the VPN, and the staging AWS account.

The IT ticket takes about 2 working days.

## Setting up your local environment

Set up the `platform` monorepo and run it on your computer.

### Prerequisites for local setup

You need Mac or Linux, with these tools installed:

* Docker Desktop 4.x
* make
* Node 20

On Windows, use WSL2.

### Running the monorepo

1. Clone the monorepo.

   ```shell
   git clone git@github.com:acme-eng/platform.git
   ```

1. Change to the `platform` directory.

   ```shell
   cd platform
   ```

1. Install dependencies and seed a local database. The first time, this takes about 10 minutes.

   ```shell
   make bootstrap
   ```

1. Start everything.

   ```shell
   make dev
   ```

The `make dev` command starts everything on http://localhost:3000. The API is on port 4000.

### Creating your `.env` file

You need a `.env` file.

1. Copy `.env.example` to `.env`.
1. In your `.env` file, set `STRIPE_TEST_KEY`. Get the value from 1Password, in the Engineering vault.

`STRIPE_TEST_KEY` is the only value you have to set yourself.

## Getting help

If anything is broken, ask in the `#dev-help` channel on Slack.

## Further reading

* [Architecture overview](https://wiki.acme.example/eng/architecture)
* [On-call runbook](https://wiki.acme.example/eng/oncall)
