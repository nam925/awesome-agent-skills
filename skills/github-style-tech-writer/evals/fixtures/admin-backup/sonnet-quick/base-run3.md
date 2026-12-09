# Backing up and restoring Lumen Server

Configure backups as soon as possible after you install Lumen Server. Without backups, you risk data loss. Backup and restore functionality is provided by the `lumenctl` utility, which is installed with the server.

## Configuring backups

You configure backups in `/etc/lumen/backup.yaml`. For example:

```yaml
schedule: "0 2 * * *"
destination: /var/backups/lumen
retention_days: 14
compress: true
```

| Setting | Description |
| --- | --- |
| `schedule` | When backups run, in cron format. The example runs a backup every night at 02:00 server time. |
| `destination` | The directory where backups are stored. |
| `retention_days` | Backups older than this number of days are deleted automatically. |
| `compress` | Whether to compress backups. |

> [!TIP]
> Store backups on a different disk from the database.

After you change the configuration file, restart the backup service:

```shell
sudo systemctl restart lumen-backup
```

## Taking a manual backup

You can take a backup at any time. As the `lumen` user, run:

```shell
lumenctl backup --full --dest /var/backups/lumen
```

When `compress` is `true`, full backups are typically 2-3 times smaller than the database.

To take an incremental backup, use `--incremental` instead of `--full`. An incremental backup requires at least one existing full backup.

## Restoring from a backup

> [!WARNING]
> Restoring a backup is a destructive operation. It overwrites the current database.

1. Stop the Lumen service:

   ```shell
   sudo systemctl stop lumen
   ```

1. Restore the backup:

   ```shell
   lumenctl restore --from /var/backups/lumen/<backup-file>.tar.gz
   ```

1. Start the Lumen service:

   ```shell
   sudo systemctl start lumen
   ```

After a restore, users may need to sign in again.

## Verifying backups

To check that a backup is not corrupted, run:

```shell
lumenctl verify --file <backup-file>
```

Verify your backups regularly.

## Notes and limitations

* You cannot restore a backup to a Lumen version older than the version that created it.
* The `lumen` user must have write permission on the destination directory.
* Restoring a large database (over 50 GB) can take more than an hour.
