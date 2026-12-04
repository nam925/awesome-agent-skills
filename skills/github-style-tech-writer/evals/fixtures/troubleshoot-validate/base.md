---
title: Troubleshooting skill validation errors
intro: 'If `npm run skill:validate` fails, find the error message below to learn what it means and how to fix your skill folder.'
---

## About skill validation

The validation script checks each folder in the skills directory. For each folder, it checks that:

* The folder contains a `SKILL.md` file.
* The `SKILL.md` frontmatter can be parsed.
* The frontmatter has a valid `name` and `description`.
* The `name` matches the folder name.
* Every bundled asset listed in the skill metadata exists and is 5 MB or smaller.
* No two skills use the same `name`.

The script prints `Validating FOLDER...` before checking each folder. If a folder has problems, the script prints `❌ Validation errors in FOLDER:` followed by one line for each error. It keeps checking the remaining folders, so fix every error that the output lists, then run the script again.

When any folder fails, the run ends with `❌ Skill validation failed` and a non-zero exit code.

> [!NOTE]
> These two messages are not failures. The script skips validation and passes when there is no skills directory (`No skills directory found - validation skipped`) or when the skills directory contains no folders (`No skill folders found - validation skipped`).

## Skill file and frontmatter errors

### `Missing SKILL.md file`

The skill folder does not contain a file named `SKILL.md`. The script stops checking this folder until the file exists, so no other errors appear for the folder.

To fix this error, add a `SKILL.md` file to the root of the skill folder. Check that the file name is exactly `SKILL.md`.

### `Failed to parse SKILL.md frontmatter`

The script found `SKILL.md` but could not read metadata from its frontmatter. The script stops checking this folder, so name, description, and asset errors do not appear until you fix this one.

To fix this error, check the frontmatter at the top of `SKILL.md` for syntax mistakes, then run the script again.

## Name errors

The script checks the `name` field in this order and reports only the first problem it finds.

### `name: name is required and must be a string`

The frontmatter has no `name` field, the field is empty, or its value is not a string.

To fix this error, add a `name` field to the frontmatter with a text value.

### `name: name must contain only lowercase letters, numbers, and hyphens`

The `name` contains a character other than `a`–`z`, `0`–`9`, or `-`. Uppercase letters, spaces, and underscores all cause this error.

To fix this error, rewrite the name using only lowercase letters, numbers, and hyphens. For example, change `My_Skill` to `my-skill`.

### `name: name must be between 1 and 64 characters`

The `name` is longer than 64 characters.

To fix this error, shorten the name to 64 characters or fewer.

### `Folder name "FOLDER" does not match skill name "NAME"`

The `name` is valid, but it is not identical to the name of the folder that contains `SKILL.md`. The comparison is exact, including case.

To fix this error, either rename the folder or change the `name` field so that the two match.

## Description errors

### `description: description is required and must be a string`

The frontmatter has no `description` field, the field is empty, or its value is not a string.

To fix this error, add a `description` field to the frontmatter with a text value.

### `description: description must be at least 10 characters`

The `description` is shorter than 10 characters.

To fix this error, expand the description to at least 10 characters.

### `description: description must not exceed 1024 characters`

The `description` is longer than 1,024 characters.

To fix this error, shorten the description to 1,024 characters or fewer.

## Bundled asset errors

The script checks each bundled asset listed in the skill's metadata. Asset paths are resolved relative to the skill folder.

### `Bundled asset "ASSET" exceeds maximum size of 5MB (SIZE MB)`

The asset file is larger than 5 MB (5,242,880 bytes). The message shows the file's actual size in megabytes.

To fix this error, reduce the file to 5 MB or smaller, or remove it from the skill.

### `Cannot access bundled asset "ASSET": MESSAGE`

The script could not read the asset file. The text after the colon is the error reported by the file system.

To fix this error, check that the file exists at the listed path inside the skill folder. If the file was moved or deleted, update or remove the reference to it.

## Duplicate name error

### `❌ Duplicate skill name "NAME" found in FOLDER`

Another skill folder that was validated earlier in the run already uses this `name`. This message appears after `✅ FOLDER is valid`, because the script checks for duplicates only in folders that passed every other check.

To fix this error, give each skill a unique `name`, and rename its folder to match.

## Unexpected script errors

### `Error during validation: MESSAGE`

The script hit an unexpected error that is not one of the validation checks above. The script prints the error message and a stack trace, then exits with a non-zero exit code.

To fix this error, read the message and stack trace to find the file or folder that caused the problem. Fix that file or folder, then run the script again.

## Quick reference

| Error message starts with | Field or item | Rule |
| --- | --- | --- |
| `Missing SKILL.md file` | Skill folder | Must contain `SKILL.md` |
| `Failed to parse SKILL.md frontmatter` | Frontmatter | Must be parseable |
| `name: name is required` | `name` | Required, must be a string |
| `name: name must contain only` | `name` | Only `a`–`z`, `0`–`9`, `-` |
| `name: name must be between` | `name` | 1–64 characters |
| `Folder name ... does not match` | Folder name | Must equal `name` exactly |
| `description: description is required` | `description` | Required, must be a string |
| `description: description must be at least` | `description` | 10 characters minimum |
| `description: description must not exceed` | `description` | 1,024 characters maximum |
| `Bundled asset ... exceeds` | Bundled asset | 5 MB maximum |
| `Cannot access bundled asset` | Bundled asset | Must exist and be readable |
| `❌ Duplicate skill name` | `name` | Must be unique across skills |
| `Error during validation` | Any | Unexpected error, see stack trace |
