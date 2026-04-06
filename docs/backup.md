# Backup procedure

## Purpose

This document defines the backup strategy for the NF project.

## Backup strategy

Since NF is a static website, the most important assets for backup are:
- source code repository contents;
- deployed website files;
- Nginx configuration;
- SSL certificates if HTTPS is enabled;
- documentation files in `docs/`.

## Backup types

### Full backup
A complete archive of the deployed website and server configuration.

### Incremental backup
Only files changed since the previous backup. This can be implemented with tools such as `rsync`.

### Differential backup
Files changed since the last full backup.

For a small static project, full backups are usually enough and easiest to maintain.

## Backup frequency

Recommended schedule:
- full backup before every production update;
- daily backup of deployment files;
- weekly backup of Nginx configuration and certificates;
- monthly archived snapshot stored separately.

## Retention and rotation

Recommended retention:
- daily backups: keep 7 copies;
- weekly backups: keep 4 copies;
- monthly backups: keep 6 copies.

Old backups should be deleted automatically after expiration.

## What must be backed up

### 1. Application files

```bash
sudo tar -czf /var/backups/nf/site-$(date +%F-%H%M).tar.gz /var/www/nf
```

### 2. Nginx configuration

```bash
sudo tar -czf /var/backups/nf/nginx-config-$(date +%F-%H%M).tar.gz /etc/nginx/sites-available /etc/nginx/sites-enabled
```

### 3. SSL certificates

```bash
sudo tar -czf /var/backups/nf/certs-$(date +%F-%H%M).tar.gz /etc/letsencrypt
```

### 4. Logs

```bash
sudo tar -czf /var/backups/nf/logs-$(date +%F-%H%M).tar.gz /var/log/nginx
```

## Integrity verification

After backup creation:
- verify that the archive file exists;
- check archive contents;
- periodically test restore to a temporary directory.

Examples:

```bash
ls -lh /var/backups/nf
tar -tzf /var/backups/nf/site-YYYY-MM-DD-HHMM.tar.gz
```

## Automation

Example backup script:

```bash
#!/bin/bash
set -e

BACKUP_DIR="/var/backups/nf"
TIMESTAMP=$(date +%F-%H%M)

mkdir -p "$BACKUP_DIR"

tar -czf "$BACKUP_DIR/site-$TIMESTAMP.tar.gz" /var/www/nf
tar -czf "$BACKUP_DIR/nginx-$TIMESTAMP.tar.gz" /etc/nginx/sites-available /etc/nginx/sites-enabled

find "$BACKUP_DIR" -type f -mtime +30 -delete
```

This script creates backup archives and removes files older than 30 days.

## Full restore

To restore the full site:

```bash
sudo rm -rf /var/www/nf/*
sudo tar -xzf /var/backups/nf/site-YYYY-MM-DD-HHMM.tar.gz -C /
sudo nginx -t
sudo systemctl reload nginx
```

## Selective restore

You can also restore only configuration or only site files by unpacking the required archive.

## Restore testing

At least once in a defined period:
- restore the backup to a temporary test directory;
- verify that `index.html`, styles and scripts are present;
- verify that Nginx configuration can pass syntax check.

## Notes

- The GitHub repository is an additional logical backup of source code.
- Production server backups are still required because they also include server configuration and deployment state.