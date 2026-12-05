# Backing up and restoring the Lumen database

Configure scheduled backups, take manual backups, and restore the Lumen database with the `lumenctl` utility.

## About backups

As system administrator, configure backups of the Lumen database as soon as possible after installation. If backups are not configured, data loss may occur.

The `lumenctl` utility provides the backup functionality. It is installed along with the server.

## Backup configuration options

You configure backups in the `/etc/lumen/backup.yaml` file.

| Option | Description | Example value |
| --- | --- | --- |
| `schedule` | Backup schedule, in cron format. | `"0 2 * * *"` |
| `destination` | Where backups are stored. The recommended location is on a different disk from the database. | `/var/backups/lumen` |
| `retention_days` | Backups older than this number of days are deleted automatically. | `14` |
| `compress` | When set to `true`, full backups are typically around 2-3x smaller than the database. | `true` |

In the example values, the schedule runs backups every night at 02:00 server time.

## Configuring backups

1. Edit `/etc/lumen/backup.yaml`. For example:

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

## Taking a manual backup

You can take a manual backup at any time. The `lumen` user needs write permission on the destination folder.

1. As the `lumen` user, run the following command to take a full backup:

   ```shell
   lumenctl backup --full --dest /var/backups/lumen
   ```

1. Optionally, to take an incremental backup, use `--incremental` instead of `--full`. An incremental backup requires at least one full backup to exist first.

## Verifying a backup

To check that a backup is not corrupted, run the following command, replacing BACKUP-FILE with the name of the backup file. Verify backups regularly.

```shell
lumenctl verify --file BACKUP-FILE
```

## Restoring the database

> [!CAUTION]
> Restoring is a destructive operation. The current database is overwritten.

Before you restore, note the following:

* You cannot restore a backup to a Lumen version older than the one that created it.
* The `lumen` user needs write permission on the destination folder.
* Restores of large databases (over 50 GB) can take more than an hour.

1. Stop the Lumen service:

   ```shell
   sudo systemctl stop lumen
   ```

1. Run the restore command, replacing BACKUP-FILE with the name of the backup file:

   ```shell
   lumenctl restore --from /var/backups/lumen/BACKUP-FILE.tar.gz
   ```

1. After the restore completes, start the Lumen service:

   ```shell
   sudo systemctl start lumen
   ```

After a restore, people may need to sign in again.
