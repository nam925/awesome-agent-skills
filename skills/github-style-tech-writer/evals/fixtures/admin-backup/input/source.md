Lumen Server - Backups and Restores (Admin Guide)
=================================================

Backups of the Lumen database are something that should be configured by the system administrator as soon as possible after installation has been completed. Data loss may be experienced if backups are not configured. The backup functionality is provided by the `lumenctl` utility, which is installed along with the server.

Backup configuration
--------------------
Configuration of the backups is done in the file /etc/lumen/backup.yaml. An example configuration is shown below:

    schedule: "0 2 * * *"
    destination: /var/backups/lumen
    retention_days: 14
    compress: true

The schedule is in cron format, so the example above means backups are run every night at 02:00 server time. Backups older than retention_days will be deleted automatically. It is recommended that the destination be on a different disk to the database itself. After the file is changed, the service must be restarted, this is done with `sudo systemctl restart lumen-backup`.

A manual backup can also be taken at any time. This is achieved by running lumenctl backup --full --dest /var/backups/lumen as the lumen user. Full backups are typically around 2-3x smaller than the database when compress is set to true. Incremental backups can be taken with --incremental instead of --full but these require at least one full backup to exist first.

Restoring
---------
Restoring is a destructive operation. The current database will be overwritten. The Lumen service should be stopped before a restore is attempted (`sudo systemctl stop lumen`). The restore is then performed via `lumenctl restore --from /var/backups/lumen/<backup-file>.tar.gz`. Once the restore has been completed the service can be started again with sudo systemctl start lumen. Users may need to sign in again after a restore has been done.

Things to note:
* Backups cannot be restored to a Lumen version older than the one which created them.
* The lumen user needs write permission on the destination folder.
* Restores of large databases (over 50 GB) can take more than an hour.
* lumenctl verify --file <backup-file> can be used to check that a backup is not corrupted, this should be done regularly.
