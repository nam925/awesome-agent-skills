# TidyUp

TidyUp is a command-line tool that finds files you probably don't need anymore and removes them to free up disk space.

## About TidyUp

TidyUp uses heuristics to identify files you probably don't need anymore. By default, it matches files that haven't been opened in 90 days.

* **Speed:** TidyUp scans 100,000 files in under 5 seconds on a modern laptop.
* **Confirmation:** TidyUp deletes nothing without your confirmation, unless you pass `--yes`.
* **Trash:** TidyUp moves files to the system trash instead of permanently deleting them, unless you pass `--purge`.
* **Configuration:** You can set options on the command line or in a configuration file.

## Prerequisites

* Node.js 18 or later.

## Getting started

1. Install TidyUp.

   ```shell
   npm i -g tidyup-cli
   ```

1. Run TidyUp on a folder. Replace PATH with the folder you want to scan.

   ```shell
   tidyup PATH
   ```

   For example, to scan your downloads folder, run:

   ```shell
   tidyup ~/Downloads
   ```

## Command-line options

Add these options to the `tidyup` command to change what it matches and how it removes files.

| Option | Description |
| --- | --- |
| `--older-than AGE` | Match only files older than AGE, for example `30d`, `6m` or `1y`. |
| `--dry-run` | Show what TidyUp would remove without changing any files. |
| `--exclude GLOB` | Skip files that match GLOB. You can use this option more than once. |
| `--yes` | Skip the confirmation prompt. |
| `--purge` | Permanently delete files instead of moving them to the trash. |

> [!WARNING]
> Files removed with `--purge` are permanently deleted, not moved to the trash.

## Configuring TidyUp

To avoid typing the same options every time, save your settings in a `.tidyuprc` file in your home directory. The file uses JSON.

```json
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

Command-line options always override settings in the configuration file.

## Contributing

Pull requests are welcome. Before you open one, run `npm test`.

## License

MIT © 2025 TidyUp contributors
