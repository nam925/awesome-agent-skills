# Developer onboarding

Welcome to the team! This article covers everything you need for your first week. If something is broken, ask in the `#dev-help` channel on Slack.

## Getting access

You need access to the following:

- The GitHub organization (`acme-eng`)
- The VPN
- The staging AWS account

Ask your manager to file an IT ticket for all three. Access typically takes about 2 working days.

> [!NOTE]
> To be added to the GitHub organization, you must first enable two-factor authentication (2FA) on your GitHub account.

## Setting up your local environment

### Prerequisites

- Docker Desktop 4.x
- Node 20
- `make`
- macOS or Linux. If you use Windows, use WSL2.

### Cloning and running the repository

1. Clone the monorepo:

   ```shell
   git clone git@github.com:acme-eng/platform.git
   ```

1. Change to the repository directory and bootstrap the project:

   ```shell
   cd platform
   make bootstrap
   ```

   This command installs dependencies and seeds a local database. The first run takes about 10 minutes.

1. Copy the example environment file:

   ```shell
   cp .env.example .env
   ```

1. In `.env`, set `STRIPE_TEST_KEY`. This is the only value you must set yourself. You can find the key in 1Password, in the **Engineering** vault.

1. Start all services:

   ```shell
   make dev
   ```

After the services start, you can access:

| Service | URL |
| ------- | --- |
| Web app | http://localhost:3000 |
| API | http://localhost:4000 |

## Development workflow

### Branches and pull requests

We use trunk-based development.

- Create your branch from `main`, and name it `feature/JIRA-123-short-description`.
- Pull requests require 1 approval and passing CI checks.
- Use squash merge only.
- Do not push directly to `main`. The branch is protected.

### Deployments

- **Staging:** Merges to `main` deploy automatically to staging.
- **Production:** Production deployments run on Tuesdays and Thursdays at 14:00 UTC. The on-call engineer runs them through the `#deploys` Slack channel.

## Further reading

- [Architecture overview](https://wiki.acme.example/eng/architecture)
- [On-call runbook](https://wiki.acme.example/eng/oncall)
- [Code style guide](docs/STYLE.md), located in the repository at `docs/STYLE.md`
