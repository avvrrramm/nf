# Update procedure

## Purpose

This document describes how to safely update the NF project in production.

## Scope

The procedure applies to a static frontend deployment on an Nginx server without database migrations.

## Preparation

Before updating:
- review the list of changed files;
- verify compatibility with current Nginx configuration;
- check whether external URLs or assets were changed;
- choose a low-traffic maintenance window if needed.

## Backup before update

Create a backup of:
- deployed project files;
- Nginx site configuration;
- SSL certificates if used;
- environment-specific custom files.

Example:

```bash
sudo mkdir -p /var/backups/nf
sudo tar -czf /var/backups/nf/nf-backup-$(date +%F-%H%M).tar.gz /var/www/nf
sudo cp /etc/nginx/sites-available/nf /var/backups/nf/nf-nginx-$(date +%F-%H%M).conf
```

## Compatibility check

Before applying the update:
- ensure that `index.html`, `style.css` and `script.js` still match each other;
- run lint locally if JavaScript has changed;
- confirm that the project still works as a static site;
- verify that the domain and document root stay unchanged.

## Update process

### Option 1: update with Git

```bash
cd /var/www/nf
sudo git pull origin main
npm install
npm run lint
sudo chown -R www-data:www-data /var/www/nf
sudo nginx -t
sudo systemctl reload nginx
```

### Option 2: replace files from prepared release archive

1. Upload the new release archive to the server.
2. Extract it into a temporary directory.
3. Replace current site files.
4. Reload Nginx.

Example:

```bash
cd /tmp
tar -xzf nf-release.tar.gz
sudo rsync -av --delete nf-release/ /var/www/nf/
sudo chown -R www-data:www-data /var/www/nf
sudo nginx -t
sudo systemctl reload nginx
```

## Downtime planning

For a static site the downtime is usually minimal. In most cases the update can be performed in a few seconds during file synchronization and Nginx reload.

## Post-update verification

After update:
- open the website in a browser;
- verify styles and scripts are loaded;
- test navigation, buttons and interactive sections;
- check browser console for JavaScript errors;
- check Nginx service status.

Commands:

```bash
curl -I http://your-domain.com
sudo systemctl status nginx
```

## Rollback procedure

If the update fails:
1. stop further changes;
2. restore the last backup archive;
3. restore the previous Nginx configuration if it was changed;
4. reload Nginx;
5. re-check website availability.

Example:

```bash
sudo rm -rf /var/www/nf/*
sudo tar -xzf /var/backups/nf/nf-backup-YYYY-MM-DD-HHMM.tar.gz -C /
sudo nginx -t
sudo systemctl reload nginx
```

## Notes

- This project does not require database migration.
- This project does not require backend service restart.
- The main risk area is static file mismatch or incorrect Nginx configuration.