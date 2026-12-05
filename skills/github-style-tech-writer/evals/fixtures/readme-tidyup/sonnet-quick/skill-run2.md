# TidyUp

TidyUp is a command-line tool that finds files you probably don't need anymore, so you can reclaim disk space.

## About TidyUp

TidyUp uses heuristics to identify files you probably don't need anymore. It scans 100,000 files in under 5 seconds on a modern laptop.

TidyUp is safe by default:

* Nothing is deleted without confirmation unless you pass `--yes`.
* Files are moved to the system trash, not permanently deleted, unless you use `--purge`.

## Prerequisites

* Node.js 18 or later.

## Getting started

1. Install TidyUp.

   ```shell
   npm i -g tidyup-cli
   ```

1. Scan a folder. In the following example, `~/Downloads` is the folder to scan.

   ```shell
   tidyup ~/Downloads
   ```

By default, TidyUp looks for files that haven't been opened in 90 days.

## Options

Use these options with `tidyup PATH`. For `--older-than`, replace AGE with an age such as `30d`, `6m`, or `1y`. For `--exclude`, replace GLOB with a glob.

| Option | Description |
| --- | --- |
| `--older-than AGE` | Only match files older than AGE. |
| `--dry-run` | Show what would be removed without changing anything. |
| `--exclude GLOB` | Skip files matching GLOB. You can repeat this option. |
| `--yes` | Don't ask for confirmation. |
| `--purge` | Permanently delete files instead of moving them to the trash. |

> [!WARNING]
> `--purge` permanently deletes files instead of moving them to the trash.

## Configuring TidyUp

To avoid typing your settings each time, put them in a `.tidyuprc` file in your home directory. The file uses JSON.

```json
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

Command line flags always override the configuration file.

## Contributing

Pull requests are welcome. Run `npm test` before you open one.

## License

MIT © 2025 TidyUp contributors
