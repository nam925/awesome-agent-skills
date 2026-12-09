# Backing up and restoring Lumen Server

Configure backups for your Lumen database as soon as possible after you install Lumen Server. If you don't configure backups, you risk losing data.

Backups are provided by the `lumenctl` utility, which is installed with the server.

## Configuring scheduled backups

You configure backups in the `/etc/lumen/backup.yaml` file.

1. Open `/etc/lumen/backup.yaml` and set your backup options. For example:

   ```yaml
   schedule: "0 2 * * *"
   destination: /var/backups/lumen
   retention_days: 14
   compress: true
   ```

   | Option | Description |
   | --- | --- |
   | `schedule` | When backups run, in cron format. In the example, backups run every night at 02:00 server time. |
   | `destination` | The directory where backups are stored. Use a different disk from the one that hosts the database. |
   | `retention_days` | How long backups are kept. Lumen automatically deletes backups older than this value. |
   | `compress` | Whether backups are compressed. When set to `true`, full backups are typically 2-3x smaller than the database. |

1. Restart the backup service.

   ```shell
   sudo systemctl restart lumen-backup
   ```

> [!NOTE]
> The `lumen` user must have write permission on the destination folder.

## Taking a manual backup

You can take a backup at any time.

1. Sign in as the `lumen` user.
1. Run the following command.

   ```shell
   lumenctl backup --full --dest /var/backups/lumen
   ```

To take an incremental backup, use `--incremental` instead of `--full`. An incremental backup requires at least one existing full backup.

## Verifying a backup

Regularly check that your backups are not corrupted. To verify a backup, run the following command, replacing `BACKUP-FILE` with the path to the backup file.

```shell
lumenctl verify --file BACKUP-FILE
```

## Restoring from a backup

> [!WARNING]
> Restoring overwrites the current database. This operation is destructive.

Before you restore, note the following:

* You can't restore a backup to a version of Lumen older than the version that created it.
* Restoring a large database (over 50 GB) can take more than an hour.

To restore from a backup:

1. Stop the Lumen service.

   ```shell
   sudo systemctl stop lumen
   ```

1. Run the restore command, replacing `BACKUP-FILE` with the name of your backup file.

   ```shell
   lumenctl restore --from /var/backups/lumen/BACKUP-FILE.tar.gz
   ```

1. Start the Lumen service.

   ```shell
   sudo systemctl start lumen
   ```

After the restore completes, users may need to sign in again.
