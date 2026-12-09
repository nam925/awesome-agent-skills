# TidyUp

TidyUp is a command-line tool that finds files you probably don't need anymore, so you can reclaim disk space.

## About TidyUp

TidyUp uses heuristics to identify files you probably don't need anymore. It scans 100,000 files in under 5 seconds on a modern laptop.

TidyUp is safe by default:

* It deletes nothing without confirmation, unless you pass `--yes`.
* It moves files to the system trash instead of permanently deleting them, unless you use `--purge`.

## Prerequisites

* Node.js 18 or later.

## Installing TidyUp

Install TidyUp globally with npm.

```shell
npm i -g tidyup-cli
```

## Scanning a folder

To scan a folder, run `tidyup <path>`. By default, TidyUp looks for files that haven't been opened in 90 days.

For example, to scan your Downloads folder, run:

```shell
tidyup ~/Downloads
```

### Options

You can use the following options with `tidyup`.

| Option | Description |
| --- | --- |
| `--older-than <age>` | Only match files older than the age. For example, `30d`, `6m` or `1y`. |
| `--dry-run` | Show what would be removed without changing anything. |
| `--exclude <glob>` | Skip files that match the glob. You can repeat this option. |
| `--yes` | Don't ask for confirmation. |
| `--purge` | Permanently delete files instead of moving them to the trash. |

> [!WARNING]
> `--purge` permanently deletes files.

## Configuring TidyUp

To avoid typing your settings each time, save them in a `.tidyuprc` file in your home directory. The file uses JSON format.

```json
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

Command line flags always take precedence over the config file.

## Contributing

Run `npm test` before you open a pull request.

## License

MIT © 2025 TidyUp contributors
