# Troubleshooting skill validation

Find the cause of each error that `npm run skill:validate` prints and fix your skill folder so validation passes.

## Reading the validation output

The validator checks every folder in the skills directory, which `SKILLS_DIR` sets in `lib/constants.mjs`. For each folder that fails, it prints the folder name and one line per error:

```text
Validating my-skill...
❌ Validation errors in my-skill:
   - description: description must be at least 10 characters
```

If any folder fails, the run ends with `❌ Skill validation failed` and exits with code 1. That final line only tells you that at least one earlier error exists. Scroll up to the `❌ Validation errors in FOLDER:` lines, where FOLDER is the name of the failing skill folder.

The validator reports all errors for a folder in one run, with these exceptions:

* If `SKILL.md` is missing or its frontmatter cannot be parsed, the validator stops checking that folder.
* The validator compares the folder name to the skill name only after the `name` field passes its own checks. After you fix a `name` error, a folder name error can appear on the next run.
* The validator checks for duplicate skill names only in folders that have no other errors.

Run `npm run skill:validate` again after each fix until the run ends with `🎉 Skill validation passed`.

## Errors about the SKILL.md file

These errors stop all other checks for the folder, so fix them first.

### Error: `Missing SKILL.md file`

The skill folder has no file named `SKILL.md` at its top level. Every folder in the skills directory is treated as a skill, so this error also appears for a folder that is not meant to be a skill.

To fix the error, add a `SKILL.md` file to the folder, or move the folder out of the skills directory.

### Error: `Failed to parse SKILL.md frontmatter`

The `parseSkillMetadata` function in `lib/yaml-parser.mjs` could not read metadata from your `SKILL.md` file.

To fix the error, check the frontmatter at the top of `SKILL.md` against the format that `lib/yaml-parser.mjs` expects, then run the validator again.

## Errors in the name field

The `name` field in the `SKILL.md` frontmatter must be 1 to 64 characters long, use only lowercase letters, numbers and hyphens, and match the skill folder name.

### Error: `name: name is required and must be a string`

The frontmatter has no `name` field, the field is empty, or its value is not a string.

To fix the error, add a `name` field with a value such as `pdf-tools`.

### Error: `name: name must contain only lowercase letters, numbers, and hyphens`

The `name` value contains a character other than `a` to `z`, `0` to `9` or `-`. Uppercase letters, spaces, underscores and dots all cause this error.

To fix the error, change the value. For example, change `PDF_Tools` to `pdf-tools`.

### Error: `name: name must be between 1 and 64 characters`

The `name` value is longer than 64 characters. An empty `name` value causes the "name is required" error instead.

To fix the error, shorten the name to 64 characters or fewer, then rename the skill folder to match.

### Error: `Folder name "FOLDER" does not match skill name "NAME"`

The `name` value in the frontmatter (NAME) is different from the name of the folder that contains `SKILL.md` (FOLDER). The comparison is exact and case-sensitive.

To fix the error, rename the folder or change the `name` value so that both are identical. For example, a skill with `name: pdf-tools` must be in a folder named `pdf-tools`.

## Errors in the description field

The `description` field in the `SKILL.md` frontmatter must be a string of 10 to 1,024 characters.

### Error: `description: description is required and must be a string`

The frontmatter has no `description` field, the field is empty, or its value is not a string.

To fix the error, add a `description` field that says what the skill does, for example `Extracts tables from PDF files into CSV.`

### Error: `description: description must be at least 10 characters`

The `description` value has fewer than 10 characters.

To fix the error, write a description of 10 characters or more.

### Error: `description: description must not exceed 1024 characters`

The `description` value has more than 1,024 characters.

To fix the error, shorten the description to 1,024 characters or fewer.

## Errors about bundled assets

The validator checks each bundled asset that `parseSkillMetadata` returns for the skill. It resolves each asset path relative to the skill folder.

### Error: `Bundled asset "ASSET" exceeds maximum size of 5MB (SIZEMB)`

The file ASSET is larger than 5 MB (5,242,880 bytes). SIZE is the file's actual size in megabytes, rounded to two decimal places.

To fix the error, reduce the file to 5 MB or less, or remove the file from the skill.

### Error: `Cannot access bundled asset "ASSET": MESSAGE`

The validator could not read the file ASSET. MESSAGE is the error that Node.js returned when it tried to read the file.

To fix the error, make sure the file exists at that path relative to the skill folder, or remove the asset from the skill.

## Errors across skills

These errors are not tied to the fields of one skill.

### Error: `Duplicate skill name "NAME" found in FOLDER`

A folder that passed every other check uses the same `name` as a skill the validator already checked. FOLDER is the second folder that uses NAME.

To fix the error, give each skill a unique `name`, and rename its folder to match.

### Error: `Error during validation: MESSAGE`

The validator stopped because of an unexpected exception, not a validation rule. It prints MESSAGE and a stack trace, then exits with code 1.

To fix the error, use the stack trace to find the file and line that threw the exception.
