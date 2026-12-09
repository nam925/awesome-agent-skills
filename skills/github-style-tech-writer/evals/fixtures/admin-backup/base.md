---
title: Backing up and restoring Lumen Server
intro: 'You can use the `lumenctl` utility to back up the Lumen database and restore it from a backup.'
---

## About backups

As a system administrator, you should configure backups of the Lumen database as soon as possible after you install Lumen Server. If you don't configure backups, you may lose data.

The `lumenctl` utility provides the backup functionality. `lumenctl` is installed with the server.

## Prerequisites

* The `lumen` user must have write permission on the backup destination folder.

## Configuring scheduled backups

1. Edit the `/etc/lumen/backup.yaml` file. For example:

   ```yaml
   schedule: "0 2 * * *"
   destination: /var/backups/lumen
   retention_days: 14
   compress: true
   ```

   * `schedule`: When backups run, in cron format. The example runs backups every night at 02:00 server time.
   * `destination`: Where backups are stored. We recommend a destination on a different disk from the database.
   * `retention_days`: Backups older than this number of days are deleted automatically.
   * `compress`: When set to `true`, full backups are typically 2–3 times smaller than the database.

1. Restart the backup service.

   ```shell
   sudo systemctl restart lumen-backup
   ```

## Taking a manual backup

You can take a manual backup at any time.

1. As the `lumen` user, run:

   ```shell
   lumenctl backup --full --dest /var/backups/lumen
   ```

To take an incremental backup, use `--incremental` instead of `--full`. Incremental backups require at least one existing full backup.

## Verifying a backup

You should regularly check that your backups are not corrupted.

```shell
lumenctl verify --file BACKUP-FILE
```

Replace `BACKUP-FILE` with the backup file to check.

## Restoring from a backup

> [!WARNING]
> Restoring is destructive. The restore overwrites the current database.

You can't restore a backup to a Lumen version older than the version that created the backup. Restores of large databases (over 50 GB) can take more than an hour.

1. Stop the Lumen service.

   ```shell
   sudo systemctl stop lumen
   ```

1. Restore the backup.

   ```shell
   lumenctl restore --from /var/backups/lumen/BACKUP-FILE.tar.gz
   ```

   Replace `BACKUP-FILE` with the name of the backup file.

1. Start the Lumen service.

   ```shell
   sudo systemctl start lumen
   ```

After a restore, users may need to sign in again.
