# Backing up and restoring Lumen Server

Configure backups as soon as possible after installation. Without backups, you may lose data.

Backup functionality is provided by the `lumenctl` utility, which is installed with the server.

## Configure backups

Configure backups in `/etc/lumen/backup.yaml`. For example:

```yaml
schedule: "0 2 * * *"
destination: /var/backups/lumen
retention_days: 14
compress: true
```

| Setting | Description |
| --- | --- |
| `schedule` | When backups run, in cron format. The example runs a backup every night at 02:00 server time. |
| `destination` | Where backups are stored. Use a different disk from the database. |
| `retention_days` | Backups older than this number of days are deleted automatically. |
| `compress` | Whether to compress backups. |

After you change the file, restart the backup service:

```shell
sudo systemctl restart lumen-backup
```

## Take a manual backup

You can take a backup at any time. As the `lumen` user, run:

```shell
lumenctl backup --full --dest /var/backups/lumen
```

When `compress` is `true`, full backups are typically 2-3x smaller than the database.

To take an incremental backup, use `--incremental` instead of `--full`. An incremental backup requires at least one existing full backup.

## Verify a backup

To check that a backup is not corrupted, run:

```shell
lumenctl verify --file <backup-file>
```

Verify backups regularly.

## Restore a backup

> [!WARNING]
> Restoring overwrites the current database. This can't be undone.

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

## Limitations and requirements

- You can't restore a backup to a Lumen version older than the version that created it.
- The `lumen` user needs write permission on the destination folder.
- Restoring a large database (over 50 GB) can take more than an hour.
