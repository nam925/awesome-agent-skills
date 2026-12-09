# TidyUp

TidyUp is a command-line tool that finds files you probably no longer need and removes them to reclaim disk space.

## About TidyUp

TidyUp uses heuristics to identify files you probably no longer need.

* TidyUp scans 100,000 files in under 5 seconds on a modern laptop.
* TidyUp deletes nothing without confirmation unless you pass `--yes`.
* TidyUp moves files to the system trash instead of permanently deleting them, unless you use `--purge`.

## Prerequisites

* Node.js 18 or later.

## Getting started

1. Install TidyUp.

   ```shell
   npm i -g tidyup-cli
   ```

1. Run TidyUp on a folder. In the following example, replace PATH with the folder to scan.

   ```shell
   tidyup PATH
   ```

   For example, to scan your downloads folder, run:

   ```shell
   tidyup ~/Downloads
   ```

   By default, TidyUp looks for files that haven't been opened in 90 days.

## Command options

You can add the following options to the `tidyup` command.

| Option | Description |
| --- | --- |
| `--older-than AGE` | Only match files older than AGE, for example `30d`, `6m` or `1y`. |
| `--dry-run` | Show what would be removed without changing anything. |
| `--exclude GLOB` | Skip files that match GLOB. You can repeat this option. |
| `--yes` | Don't ask for confirmation. |
| `--purge` | Permanently delete files instead of moving them to the trash. |

> [!WARNING]
> `--purge` permanently deletes files instead of moving them to the trash.

## Configuration file

To avoid typing your settings every time, put them in a `.tidyuprc` file in your home directory. The file uses JSON.

```json
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

Command-line flags always override the configuration file.

## Contributing

Pull requests are welcome. Before you open one, run `npm test`.

## License

MIT © 2025 TidyUp contributors
