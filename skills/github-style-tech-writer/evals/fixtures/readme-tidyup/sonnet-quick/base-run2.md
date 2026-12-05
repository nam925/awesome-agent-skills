# TidyUp

TidyUp is a command-line tool that finds files you probably no longer need and helps you reclaim disk space.

## Features

- **Fast:** Scans 100,000 files in under 5 seconds on a modern laptop.
- **Safe by default:** TidyUp doesn't delete anything without confirmation, unless you pass `--yes`.
- **Recoverable:** Files are moved to the system trash instead of being permanently deleted, unless you pass `--purge`.
- **Configurable:** Set defaults in a configuration file or override them with command-line options.

## Installation

TidyUp requires Node.js 18 or later.

Install TidyUp globally with npm:

```shell
npm i -g tidyup-cli
```

## Usage

To scan a directory, run `tidyup` with the path:

```shell
tidyup <path>
```

For example, to scan your Downloads folder:

```shell
tidyup ~/Downloads
```

By default, TidyUp looks for files that haven't been opened in 90 days.

### Options

| Option | Description |
|---|---|
| `--older-than <age>` | Only match files older than the specified age, for example `30d`, `6m`, or `1y`. |
| `--dry-run` | Show what would be removed without changing anything. |
| `--exclude <glob>` | Skip files that match the glob. You can use this option more than once. |
| `--yes` | Don't ask for confirmation. |
| `--purge` | Permanently delete files instead of moving them to the trash. |

> [!WARNING]
> `--purge` permanently deletes files. They can't be recovered from the trash.

## Configuration

To avoid typing the same options every time, create a `.tidyuprc` file in your home directory. The file uses JSON format.

```json
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

> [!NOTE]
> Command-line options take precedence over settings in the configuration file.

## Contributing

Contributions are welcome. Before you open a pull request, run the tests:

```shell
npm test
```

## License

MIT © 2025 TidyUp contributors
