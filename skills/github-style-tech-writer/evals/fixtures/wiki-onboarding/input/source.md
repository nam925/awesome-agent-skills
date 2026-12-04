# Dev Onboarding

welcome to the team!! this page has everything you need for your first week. ask in #dev-help on Slack if anything is broken (it probably is lol)

#### Getting access

You need access to: GitHub org (acme-eng), the VPN, and the staging AWS account. Ask your manager to file an IT ticket for all three, it takes about 2 working days. For GitHub you also need 2FA turned on before you can be added.

# Local setup

## Requirements
Docker Desktop 4.x, Node 20, and make. Mac or Linux. Windows people use WSL2.

#### Clone and run
clone the monorepo: git clone git@github.com:acme-eng/platform.git
then cd platform and do `make bootstrap` - this installs deps and seeds a local db. takes ~10 min the first time.
After that `make dev` starts everything on http://localhost:3000. The API is on port 4000.

You'll need a .env file, copy .env.example to .env. The only one you have to set yourself is STRIPE_TEST_KEY which you can get from 1Password (vault: Engineering).

# How we work
#### Branches and PRs
We do trunk based dev. Branch off main, name it like feature/JIRA-123-short-description. PRs need 1 approval and green CI. Squash merge only. Don't push to main directly (it's protected anyway).

#### Deploys
Merges to main auto-deploy to staging. Prod deploys happen Tuesdays and Thursdays at 14:00 UTC via the #deploys channel, the on-call person runs them.

# Useful links
- Architecture overview: click [here](https://wiki.acme.example/eng/architecture)
- On-call runbook: [here](https://wiki.acme.example/eng/oncall)
- Style guide for code is in the repo under docs/STYLE.md
