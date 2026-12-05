# TidyUp

TidyUp is a command-line tool that finds files you probably no longer need and removes them to free up disk space.

TidyUp:

- Scans 100,000 files in under 5 seconds on a modern laptop.
- Asks for confirmation before it deletes anything, unless you pass `--yes`.
- Moves files to the system trash instead of permanently deleting them, unless you pass `--purge`.
- Reads default settings from a configuration file.

## Prerequisites

- Node.js 18 or later

## Installation

Install TidyUp globally with npm:

```shell
npm i -g tidyup-cli
```

## Usage

To scan a folder, run `tidyup` followed by the path. For example, to scan your Downloads folder, run:

```shell
tidyup ~/Downloads
```

By default, TidyUp matches files that haven't been opened in 90 days.

### Options

| Option | Description |
|---|---|
| `--older-than <age>` | Match only files older than the specified age. For example, `30d`, `6m`, or `1y`. |
| `--dry-run` | Show which files would be removed, without changing anything. |
| `--exclude <glob>` | Skip files that match the glob. You can use this option more than once. |
| `--yes` | Skip the confirmation prompt. |
| `--purge` | Permanently delete files instead of moving them to the trash. |

> [!WARNING]
> `--purge` permanently deletes files. You can't recover them from the trash.

## Configuration

To avoid typing the same options each time, create a `.tidyuprc` file in your home directory. The file uses JSON format.

```json
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

Command-line options override settings in the configuration file.

## Contributing

Pull requests are welcome. Before you open a pull request, run `npm test`.

## License

MIT © 2025 TidyUp contributors
