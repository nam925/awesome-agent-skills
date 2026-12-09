# Developer onboarding

Welcome to the team! This article covers everything you need for your first week. If something doesn't work, ask in the `#dev-help` channel on Slack.

## Getting access

You need access to the following:

- The `acme-eng` GitHub organization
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
- macOS or Linux. On Windows, use WSL2.

### Cloning the repository and starting the app

1. Clone the monorepo:

   ```shell
   git clone git@github.com:acme-eng/platform.git
   ```

1. Navigate to the repository:

   ```shell
   cd platform
   ```

1. Install dependencies and seed a local database:

   ```shell
   make bootstrap
   ```

   The first run takes about 10 minutes.

1. Copy the example environment file:

   ```shell
   cp .env.example .env
   ```

1. In `.env`, set `STRIPE_TEST_KEY`. This is the only value you must set yourself. You can find the key in the Engineering vault in 1Password.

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

- Create your branch from `main`.
- Name your branch `feature/JIRA-123-short-description`.
- Pull requests require 1 approval and passing CI checks.
- Merge pull requests using squash merge only.

> [!NOTE]
> You can't push directly to `main`. The branch is protected.

### Deployments

| Environment | When it deploys |
| ----------- | --------------- |
| Staging | Automatically, when a pull request is merged to `main` |
| Production | Tuesdays and Thursdays at 14:00 UTC |

The on-call engineer runs production deployments through the `#deploys` Slack channel.

## Further reading

- [Architecture overview](https://wiki.acme.example/eng/architecture)
- [On-call runbook](https://wiki.acme.example/eng/oncall)
- Code style guide: see `docs/STYLE.md` in the repository
