# Backing up and restoring the Lumen database

You can schedule backups, take manual backups, verify backups and restore the Lumen database with the `lumenctl` utility.

The system administrator should configure backups as soon as possible after installation is complete.

## About Lumen backups

Data loss may occur if backups are not configured. The `lumenctl` utility provides the backup functionality and is installed along with the server.

## Prerequisites

The `lumen` user needs write permission on the destination folder.

## Configuring scheduled backups

You configure backups in the `/etc/lumen/backup.yaml` file. The following example configuration runs a backup every night at 02:00 server time and automatically deletes backups older than `retention_days`.

```yaml
schedule: "0 2 * * *"
destination: /var/backups/lumen
retention_days: 14
compress: true
```

| Key | Description |
| --- | --- |
| `schedule` | When backups run, in cron format. |
| `destination` | Where backups are saved. A destination on a different disk from the database is recommended. |
| `retention_days` | Backups older than this are deleted automatically. |
| `compress` | When set to `true`, full backups are typically around 2-3x smaller than the database. |

1. Edit `/etc/lumen/backup.yaml`.
1. Restart the backup service. You must restart the service after you change the file.

   ```shell
   sudo systemctl restart lumen-backup
   ```

## Taking a manual backup

You can take a manual backup at any time.

1. As the `lumen` user, run the following command.

   ```shell
   lumenctl backup --full --dest /var/backups/lumen
   ```

To take an incremental backup, use `--incremental` instead of `--full`. At least one full backup must exist first.

## Verifying a backup

Check regularly that your backups are not corrupted. In the following command, replace BACKUP-FILE with the backup file you want to check.

```shell
lumenctl verify --file BACKUP-FILE
```

## About the effects of restoring

When you restore a backup:

* The current database is overwritten.
* Users may need to sign in again.
* Restores of large databases (over 50 GB) can take more than an hour.

You cannot restore a backup to a Lumen version older than the one that created it.

## Restoring the Lumen database

> [!CAUTION]
> Restoring is a destructive operation. The current database will be overwritten.

1. Stop the Lumen service.

   ```shell
   sudo systemctl stop lumen
   ```

1. Restore the backup. Replace BACKUP-FILE with the name of the backup file.

   ```shell
   lumenctl restore --from /var/backups/lumen/BACKUP-FILE.tar.gz
   ```

1. After the restore is complete, start the Lumen service.

   ```shell
   sudo systemctl start lumen
   ```
