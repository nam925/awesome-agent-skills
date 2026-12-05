# TidyUp

TidyUp finds files you probably don't need anymore, so you can reclaim disk space.

## About TidyUp

TidyUp uses heuristics to identify files you probably don't need anymore.

* TidyUp scans 100,000 files in under 5 seconds on a modern laptop.
* TidyUp deletes nothing without confirmation, unless you pass `--yes`.
* TidyUp moves files to the system trash. It deletes files permanently only if you use `--purge`.

## Prerequisites

* Node.js 18 or later.

## Getting started

1. Install TidyUp.

   ```shell
   npm i -g tidyup-cli
   ```

1. Scan a folder. Replace PATH with the folder to scan.

   ```shell
   tidyup PATH
   ```

   For example, to scan your downloads folder, run `tidyup ~/Downloads`. By default, TidyUp looks for files that haven't been opened in 90 days.

## Command-line options

Use these options with `tidyup PATH`. Replace AGE with an age such as `30d`, `6m` or `1y`, and GLOB with a glob pattern.

| Option | Description |
| --- | --- |
| `--older-than AGE` | Only match files older than AGE. |
| `--dry-run` | Show what would be removed, without changing anything. |
| `--exclude GLOB` | Skip files matching GLOB. You can repeat this option. |
| `--yes` | Don't ask for confirmation. |
| `--purge` | Permanently delete files instead of moving them to the trash. |

> [!WARNING]
> `--purge` permanently deletes files.

## Configuring TidyUp

To avoid typing your settings every time, save them as JSON in a `.tidyuprc` file in your home directory.

```json
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

Command-line flags always take precedence over the config file.

## Contributing

Run `npm test` before you open a pull request.

## License

MIT © 2025 TidyUp contributors
