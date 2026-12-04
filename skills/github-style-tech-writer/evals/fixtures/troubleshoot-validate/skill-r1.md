# Troubleshooting skill validation

If `npm run skill:validate` fails, find the error message the script printed and follow the fix for that error.

## How the validation script reports errors

The script checks every directory inside the skills directory (`SKILLS_DIR`) and treats each one as a skill. For each skill folder that has a problem, the script prints the folder name, then one line for each error. After it checks all folders, it prints `❌ Skill validation failed` and exits with code 1.

```text
Validating 2 skill folder(s)...

Validating pdf-tools...
✅ pdf-tools is valid

Validating Report_Writer...
❌ Validation errors in Report_Writer:
   - name: name must contain only lowercase letters, numbers, and hyphens

❌ Skill validation failed
```

Some errors stop the checks for a folder. After you fix one error, run `npm run skill:validate` again, because the next run can show errors that the first run did not check for.

## Error: `Missing SKILL.md file`

The skill folder has no file named `SKILL.md`. The script checks nothing else in that folder until the file exists.

Every directory in the skills directory counts as a skill, so this error also appears for a directory that is not a skill.

1. Add a file named `SKILL.md` to the folder.
1. If the directory is not a skill, move it out of the skills directory.

## Error: `Failed to parse SKILL.md frontmatter`

The script found `SKILL.md` but could not read the frontmatter at the top of the file. The script checks nothing else in that folder until it can read the frontmatter.

1. Open `SKILL.md` and check that the frontmatter is valid YAML and contains the `name` and `description` fields.
1. Run `npm run skill:validate` again.

## Error: `name: name is required and must be a string`

The frontmatter has no `name` field, the `name` field is empty, or its value is not a string.

To fix the error, add a `name` field with a text value to the frontmatter.

```yaml
---
name: pdf-tools
description: Extract text and tables from PDF files.
---
```

## Error: `name: name must contain only lowercase letters, numbers, and hyphens`

The `name` value contains a character other than `a`–`z`, `0`–`9` or `-`. Uppercase letters, spaces and underscores all cause this error.

To fix the error, change the name to use only lowercase letters, numbers and hyphens. For example, change `Report_Writer` to `report-writer`. Rename the folder to match. See [Error: `Folder name "FOLDER" does not match skill name "NAME"`](#error-folder-name-folder-does-not-match-skill-name-name), later in this article.

## Error: `name: name must be between 1 and 64 characters`

The `name` value is longer than 64 characters.

To fix the error, shorten the name to 64 characters or fewer, and rename the folder to match.

## Error: `Folder name "FOLDER" does not match skill name "NAME"`

The `name` value in `SKILL.md` is different from the name of the folder that contains the file. In the message, FOLDER is the folder name and NAME is the `name` value. The script runs this check only after the name passes the other name checks.

To fix the error, make the two values identical. Either rename the folder to NAME, or change the `name` field to FOLDER.

## Error: `description: description is required and must be a string`

The frontmatter has no `description` field, the `description` field is empty, or its value is not a string.

To fix the error, add a `description` field with a text value of 10 to 1,024 characters.

## Error: `description: description must be at least 10 characters`

The `description` value is shorter than 10 characters.

To fix the error, write a description of at least 10 characters that says what the skill does.

## Error: `description: description must not exceed 1024 characters`

The `description` value is longer than 1,024 characters.

To fix the error, shorten the description to 1,024 characters or fewer.
## Error: `Bundled asset "ASSET" exceeds maximum size of 5MB (SIZEMB)`

A bundled asset is larger than 5 MB (5,242,880 bytes). In the message, ASSET is the asset path relative to the skill folder, and SIZE is the file size in megabytes.

To fix the error, reduce the file to 5 MB or less, or remove the file from the skill's bundled assets.

## Error: `Cannot access bundled asset "ASSET": MESSAGE`

The skill lists a bundled asset that the script cannot read. The script looks for ASSET relative to the skill folder. MESSAGE is the error that the file system returned.

1. Check that the file exists at ASSET inside the skill folder, and that the path matches the file name exactly.
1. If the file was removed on purpose, remove ASSET from the skill's list of bundled assets.

## Error: `Duplicate skill name "NAME" found in FOLDER`

Two skill folders use the same `name` value. The script reports the duplicate in the second folder it checks, FOLDER. Skill names must be unique.

To fix the error, give one of the two skills a different name, and rename its folder to match.

## Error: `Error during validation: MESSAGE`

The script stopped because of an unexpected error instead of a validation failure, and it printed a stack trace after the message. For example, this error appears if the script cannot read the skills directory or a folder inside it.

1. Read MESSAGE and the stack trace to find the file or folder that caused the error.
1. Fix the file or folder, then run `npm run skill:validate` again.

## Error: `Skill validation failed`

This message is a summary, not a separate error. It appears after one or more of the errors in this article. Scroll up in the output and fix each error listed under `❌ Validation errors in FOLDER:` or `❌ Duplicate skill name`.
