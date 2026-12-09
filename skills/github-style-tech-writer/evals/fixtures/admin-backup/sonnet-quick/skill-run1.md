# Backing up and restoring Lumen Server

Configure scheduled backups of the Lumen database with the `lumenctl` utility, and restore the database from a backup.

System administrators configure backups. Configure backups as soon as possible after installation. Data loss may occur if backups are not configured.

## About backups

The `lumenctl` utility provides the backup functionality. It is installed along with the server.

## Configuring scheduled backups

Prerequisite: The `lumen` user needs write permission on the destination folder.

1. Open `/etc/lumen/backup.yaml` and set the options. For example:

   ```yaml
   schedule: "0 2 * * *"
   destination: /var/backups/lumen
   retention_days: 14
   compress: true
   ```

1. Restart the backup service:

   ```shell
   sudo systemctl restart lumen-backup
   ```

In the example, backups run every night at 02:00 server time.

| Option | Description |
| --- | --- |
| `schedule` | When backups run, in cron format. |
| `destination` | Where backups are stored. A destination on a different disk from the database is recommended. |
| `retention_days` | How long backups are kept. Backups older than this value are deleted automatically. |
| `compress` | When `true`, full backups are typically around 2-3x smaller than the database. |

## Taking a manual backup

You can take a manual backup at any time. A manual incremental backup requires at least one full backup to exist first.

1. As the `lumen` user, run the backup command:

   ```shell
   lumenctl backup --full --dest /var/backups/lumen
   ```

1. Optionally, to take an incremental backup, use `--incremental` instead of `--full`.

## Verifying a backup

Verify backups regularly to check that they are not corrupted. Replace BACKUP-FILE with the path of the backup file.

```shell
lumenctl verify --file BACKUP-FILE
```

## Restoring a backup

> [!CAUTION]
> Restoring is a destructive operation. The current database is overwritten.

Backups cannot be restored to a Lumen version older than the one that created them. Restores of large databases (over 50 GB) can take more than an hour.

In the following steps, replace BACKUP-FILE with the name of your backup file.

1. Stop the Lumen service:

   ```shell
   sudo systemctl stop lumen
   ```

1. Restore the backup:

   ```shell
   lumenctl restore --from /var/backups/lumen/BACKUP-FILE.tar.gz
   ```

1. Start the Lumen service:

   ```shell
   sudo systemctl start lumen
   ```

After the restore, people may need to sign in again.
