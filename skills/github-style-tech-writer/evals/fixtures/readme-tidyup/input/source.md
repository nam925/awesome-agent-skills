# 🚀 TidyUp — The Ultimate File Cleanup Tool You Never Knew You Needed! ✨

Welcome to **TidyUp**! In today's fast-paced digital world, our hard drives are filling up faster than ever. Whether you're a seasoned developer or just getting started, TidyUp is here to help you **seamlessly** reclaim disk space and **supercharge** your productivity. Let's dive in!

## 🌟 Why TidyUp?

TidyUp leverages cutting-edge heuristics to intelligently identify files you probably don't need anymore. It's fast, it's safe, and honestly it's kind of fun to use. Here are just some of the amazing benefits:

- 🧹 **Blazing fast** — scans 100,000 files in under 5 seconds on a modern laptop
- 🛡️ **Safe by default** — nothing is deleted without confirmation unless you pass `--yes`
- ⚙️ **Highly configurable** — tailor it to your exact workflow
- 🗑️ Files are moved to the system trash, not permanently deleted (unless you use `--purge`)

## 📦 Installation

Getting started is super easy! Just make sure you've got Node.js 18 or later and then simply run:

```
npm i -g tidyup-cli
```

That's it! You're ready to rock. 🎸

## 🛠️ Usage

The basic command is just `tidyup <path>`. So for example, `tidyup ~/Downloads` would scan your downloads folder. By default it will look for files that haven't been opened in 90 days.

You might also want to use some of these options:

| Option | What it does |
|---|---|
| `--older-than <age>` | Only match files older than age, e.g. `30d`, `6m`, `1y` |
| `--dry-run` | Show what would be removed but don't touch anything |
| `--exclude <glob>` | Skip files matching the glob, can be repeated |
| `--yes` | Don't ask for confirmation |
| `--purge` | Permanently delete instead of moving to trash ⚠️ |

## 🔧 Configuration

You can also put your settings in a `.tidyuprc` file in your home directory so you don't have to type them every time. It's JSON:

```
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

Command line flags always win over the config file, FYI.

## 🤝 Contributing

PRs are super welcome!! Please run `npm test` before you open one. 💖

## 📄 License

MIT © 2025 TidyUp contributors
