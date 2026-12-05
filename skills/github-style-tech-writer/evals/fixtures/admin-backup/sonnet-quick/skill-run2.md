# Backing up and restoring Lumen Server

Use the `lumenctl` utility to back up the Lumen database on a schedule or on demand, check backups, and restore the database from a backup.

System administrators configure backups of the Lumen database.

## About backups

The `lumenctl` utility provides the backup functionality and is installed along with the server. Configure backups as soon as possible after installation. Data loss may be experienced if backups are not configured.

## Prerequisites

* The `lumen` user must have write permission on the destination folder.
* Before you take an incremental backup, at least one full backup must exist.
* A backup cannot be restored to a Lumen version older than the one that created it.

## Configuring scheduled backups

Configure backups in the `/etc/lumen/backup.yaml` file.

1. In `/etc/lumen/backup.yaml`, set the backup options. For example:

   ```yaml
   schedule: "0 2 * * *"
   destination: /var/backups/lumen
   retention_days: 14
   compress: true
   ```

1. Restart the backup service.

   ```shell
   sudo systemctl restart lumen-backup
   ```

The example runs a backup every night at 02:00 server time.

| Option | Description |
| --- | --- |
| `schedule` | When backups run, in cron format. |
| `destination` | Where backups are stored. Using a different disk from the database is recommended. |
| `retention_days` | Backups older than this number of days are deleted automatically. |
| `compress` | Whether backups are compressed. When `true`, full backups are typically around 2-3x smaller than the database. |

## Taking a manual backup

You can take a manual backup at any time.

1. As the `lumen` user, run the following command.

   ```shell
   lumenctl backup --full --dest /var/backups/lumen
   ```

1. Optionally, to take an incremental backup, use `--incremental` instead of `--full`.

## Verifying a backup

To check that a backup is not corrupted, run the following command. Verify backups regularly. Replace BACKUP-FILE with the name of the backup file.

```shell
lumenctl verify --file BACKUP-FILE
```

## Restoring a backup

> [!CAUTION]
> Restoring is a destructive operation. The current database will be overwritten.

Restoring a large database (over 50 GB) can take more than an hour.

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
