# Developer onboarding

Use this page to get set up during your first week on the team. If anything is broken, ask in the `#dev-help` channel on Slack.

## Getting access

You need access to the following:

* The `acme-eng` GitHub organization
* The VPN
* The staging AWS account

Ask your manager to file one IT ticket for all three. Access takes about 2 working days.

> [!NOTE]
> You must turn on two-factor authentication (2FA) for your GitHub account before you can be added to the `acme-eng` organization.

## Setting up your local environment

### Prerequisites

* Docker Desktop 4.x
* Node 20
* `make`
* macOS or Linux. On Windows, use WSL2.

### Cloning and running the platform

1. Clone the monorepo.

   ```shell
   git clone git@github.com:acme-eng/platform.git
   ```

1. Change to the `platform` directory.

   ```shell
   cd platform
   ```

1. Install dependencies and seed a local database. The first run takes about 10 minutes.

   ```shell
   make bootstrap
   ```

1. Start everything.

   ```shell
   make dev
   ```

   The app runs at `http://localhost:3000`. The API runs on port 4000.

### Configuring environment variables

1. Copy `.env.example` to `.env`.
1. Set `STRIPE_TEST_KEY` in `.env`. You can get the key from 1Password, in the Engineering vault. This is the only value you have to set yourself.

## How we work

### Branches and pull requests

We use trunk-based development.

* Create your branch from `main`.
* Name your branch using the format `feature/JIRA-123-short-description`.
* Pull requests need 1 approval and passing CI.
* Use squash merging only.
* Don't push directly to `main`. The branch is protected.

### Deployments

* Merges to `main` deploy to staging automatically.
* Production deployments happen on Tuesdays and Thursdays at 14:00 UTC in the `#deploys` channel. The on-call person runs them.

## Further reading

* [Architecture overview](https://wiki.acme.example/eng/architecture)
* [On-call runbook](https://wiki.acme.example/eng/oncall)
* Code style guide: `docs/STYLE.md` in the repository
