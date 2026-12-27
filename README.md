# krishguhan.com

Personal website of Krish Guhan: a static site (HTML, CSS, vanilla JS, no build step, no third-party requests).

## Hosting
Served from a Raspberry Pi running Apache, proxied by Cloudflare (SSL mode **Full (strict)** with a Cloudflare Origin CA certificate).
- `deploy/apache/` holds the Apache vhosts. Certificates and keys are **never** committed.
- Strict Content-Security-Policy: no inline scripts or styles, no external assets.

## Deploy
```sh
tar czf - --exclude=deploy --exclude=.git --exclude=README.md --exclude=.gitignore . | ssh <user>@<pi> 'sudo tar xzf - -C /var/www/krishguhan.com'
```
