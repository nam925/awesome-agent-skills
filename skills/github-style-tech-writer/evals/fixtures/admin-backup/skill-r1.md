# Backing up and restoring the Lumen database

Configure scheduled backups, take manual backups, and restore the Lumen database with the `lumenctl` utility.

System administrators configure backups for the Lumen database.

## About Lumen backups

Configure backups as soon as possible after you install Lumen Server. If backups are not configured, data loss is possible.

The `lumenctl` utility provides the backup functionality. It is installed along with the server.

## Prerequisites

The `lumen` user needs write permission on the backup destination folder.

## Configuring scheduled backups

You configure backups in the `/etc/lumen/backup.yaml` file. We recommend that you put the destination on a different disk from the database.

1. Edit `/etc/lumen/backup.yaml`. For example:

   ```yaml
   schedule: "0 2 * * *"
   destination: /var/backups/lumen
   retention_days: 14
   compress: true
   ```

   These settings control backups:

   * `schedule`: When backups run, in cron format. The example runs backups every night at 02:00 server time.
   * `destination`: The folder where backups are saved.
   * `retention_days`: Backups older than this number of days are deleted automatically.
   * `compress`: When `true`, full backups are typically 2–3 times smaller than the database.

1. To apply your changes, restart the backup service.

   ```shell
   sudo systemctl restart lumen-backup
   ```

## Taking a manual backup

You can take a manual backup at any time.

1. As the `lumen` user, run:

   ```shell
   lumenctl backup --full --dest /var/backups/lumen
   ```

To take an incremental backup, use `--incremental` instead of `--full`. Incremental backups require at least one full backup to exist first.

## Verifying a backup

Check regularly that your backups are not corrupted. In the following command, replace BACKUP-FILE with the backup file to check.

```shell
lumenctl verify --file BACKUP-FILE
```

## Restoring from a backup

Before you restore, review these limits:

* Backups cannot be restored to a Lumen version older than the one that created them.
* Restores of large databases (over 50 GB) can take more than an hour.

> [!CAUTION]
> Restoring is destructive. The restore overwrites the current database.

1. Stop the Lumen service.

   ```shell
   sudo systemctl stop lumen
   ```

1. Restore the backup. Replace BACKUP-FILE with the name of the backup file.

   ```shell
   lumenctl restore --from /var/backups/lumen/BACKUP-FILE.tar.gz
   ```

1. After the restore completes, start the Lumen service.

   ```shell
   sudo systemctl start lumen
   ```

After a restore, people may need to sign in again.
