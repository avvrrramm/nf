# Production deployment

## Purpose

This document describes how to deploy the NF project to a production environment.

## System overview

NF is a static web application. It does not require a database server, application server or caching service for standard deployment.

## Architecture

```text
Source repository -> Build/validation workstation -> Nginx web server -> End users
```

## Hardware requirements

Minimum recommended server requirements:
- Architecture: x86_64
- CPU: 1 vCPU
- RAM: 1 GB
- Disk space: 5 GB

Recommended for more stable hosting:
- CPU: 2 vCPU
- RAM: 2 GB
- Disk space: 10 GB

## Required software

Install:
- Ubuntu Server 22.04 LTS or another Linux server
- Nginx
- Git
- Node.js LTS and npm

Optional:
- Certbot for HTTPS
- UFW firewall

## Network configuration

Required ports:
- 80/tcp for HTTP
- 443/tcp for HTTPS
- 22/tcp for SSH administration

Example with UFW:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

## Server preparation

Update server packages:

```bash
sudo apt update
sudo apt upgrade -y
```

Install required software:

```bash
sudo apt install -y nginx git nodejs npm
```

Check Nginx status:

```bash
sudo systemctl status nginx
```

Enable Nginx on boot:

```bash
sudo systemctl enable nginx
```

## Code deployment

Clone the repository to the server:

```bash
cd /var/www
sudo git clone <YOUR_REPOSITORY_URL> nf
cd nf
```

Install project dependencies:

```bash
npm install
```

Optional validation before release:

```bash
npm run lint
npm run docs
```

Set proper permissions:

```bash
sudo chown -R www-data:www-data /var/www/nf
sudo chmod -R 755 /var/www/nf
```

## Nginx configuration

Create a server configuration file:

```bash
sudo nano /etc/nginx/sites-available/nf
```

Use this configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    root /var/www/nf;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(css|js|jpg|jpeg|png|gif|svg|ico|webp)$ {
        expires 7d;
        add_header Cache-Control "public, no-transform";
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/nf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## HTTPS setup

If the project is published on a real domain, install HTTPS:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## Verification

Deployment is considered successful if:
- the website opens in a browser;
- `index.html` is served correctly;
- CSS and JavaScript files are loaded;
- navigation and interactive elements work;
- Nginx configuration test passes without errors.

Useful commands:

```bash
curl -I http://your-domain.com
sudo nginx -t
sudo systemctl status nginx
```

## Production notes

- Keep the repository synchronized with the deployed version.
- Re-run deployment steps after major updates.
- Store deployment changes in documentation.
- Use HTTPS in public environments.