# TidyUp

TidyUp is a command-line tool that uses heuristics to find files you probably don't need anymore, so you can reclaim disk space.

## About TidyUp

* **Speed:** TidyUp scans 100,000 files in under 5 seconds on a modern laptop.
* **Confirmation before removal:** TidyUp doesn't remove anything without your confirmation, unless you pass `--yes`.
* **Trash instead of deletion:** TidyUp moves files to the system trash instead of permanently deleting them, unless you pass `--purge`.
* **Configuration:** You can set options on the command line or in a configuration file. For more information, see [Configuring TidyUp](#configuring-tidyup).

## Prerequisites

* Node.js 18 or later

## Installing TidyUp

To install TidyUp globally, run:

```shell
npm i -g tidyup-cli
```

## Using TidyUp

To scan a directory, run `tidyup` with the path to the directory.

```shell
tidyup PATH
```

For example, to scan your downloads folder, run:

```shell
tidyup ~/Downloads
```

By default, TidyUp looks for files that haven't been opened in 90 days.

### Options

| Option | Description |
|---|---|
| `--older-than AGE` | Only match files older than `AGE`. For example, `30d`, `6m`, or `1y`. |
| `--dry-run` | Show what would be removed without changing any files. |
| `--exclude GLOB` | Skip files that match `GLOB`. You can use this option more than once. |
| `--yes` | Don't ask for confirmation. |
| `--purge` | Permanently delete files instead of moving them to the trash. |

> [!WARNING]
> Files removed with `--purge` are permanently deleted, not moved to the trash.

## Configuring TidyUp

To avoid typing the same options every time, you can save your settings in a `.tidyuprc` file in your home directory. The file uses JSON format.

```json
{
  "olderThan": "60d",
  "exclude": ["**/*.key", "**/node_modules/**"]
}
```

Command-line options always override settings in the `.tidyuprc` file.

## Contributing

Pull requests are welcome. Before you open a pull request, run the tests.

```shell
npm test
```

## License

MIT © 2025 TidyUp contributors
