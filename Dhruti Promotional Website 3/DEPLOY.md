# Deploying Dhruti

The site is a **static export**. `npm run build` writes a complete, self-contained
site to `out/`. There is no server runtime, no Node process on the VPS, and
nothing to keep alive — nginx serves files off disk.

## Before the first deploy

Two things must be filled in or the site ships with placeholders.

### 1. Real contact details — `src/config/site.ts`

```ts
url:      'https://dhruti.example.com',   // canonical URL, OG tags, sitemap, JSON-LD
email:    'hello@dhruti.example.com',
phone:    '+91 00000 00000',
location: 'India',
```

Everything that renders a URL or a contact detail reads from this one object, so
this is the only file to edit. `url` in particular leaks into the canonical tag,
the sitemap and the Open Graph metadata if it is left as the placeholder.

### 2. The enquiry form key — `.env.local`

```
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
```

Get a free key at <https://web3forms.com> — it needs no backend. Without it the
form renders a clearly-marked notice and points visitors at the email address
instead of silently failing.

> The key is public by design. A static site has no server to hide it behind, and
> it ships in the client bundle. Web3Forms keys only permit submissions to the
> inbox they were issued for, so this is how the service is meant to be used. If
> you ever need a secret handler, that means dropping `output: 'export'` and
> running Node on the VPS.

Also update `server_name`, the `ssl_certificate` paths and the domain in
`deploy/nginx.conf.example`.

## Build and upload

```bash
npm ci
npm run build          # -> out/

rsync -avz --delete out/ user@your-vps:/var/www/dhruti/
```

`--delete` removes files from previous builds. Because Next fingerprints every
asset under `/_next/static/`, a half-finished upload can leave visitors on an
HTML file referencing assets that aren't there yet — upload to a staging
directory and swap symlinks if you want deploys to be atomic.

## nginx

Copy `deploy/nginx.conf.example` to `/etc/nginx/sites-available/dhruti`, adjust
the domain and certificate paths, then:

```bash
sudo ln -s /etc/nginx/sites-available/dhruti /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

TLS via certbot:

```bash
sudo certbot --nginx -d dhruti.example.com -d www.dhruti.example.com
```

### Two config details that matter

- **`try_files $uri $uri/ =404`** — the build uses `trailingSlash: true`, so
  `/privacy/` resolves to `privacy/index.html`.
- **`location = /opengraph-image`** — Next emits the social preview image with no
  file extension. Without the explicit `default_type image/png`, nginx serves it
  as `application/octet-stream` and every social crawler rejects it.

## Verifying a deploy

```bash
curl -I https://dhruti.example.com/                     # 200, text/html
curl -I https://dhruti.example.com/privacy/             # 200
curl -I https://dhruti.example.com/opengraph-image      # 200, image/png  <- check this
curl -s  https://dhruti.example.com/robots.txt
curl -s  https://dhruti.example.com/sitemap.xml | head
```

Then paste the URL into any social-preview debugger and confirm the card renders.

## Testing the production build locally

```bash
npm run build
npm start          # serves out/ on http://localhost:3000
```

This serves the real static output rather than the dev server, which is the only
way to catch export-specific problems before they reach the VPS.
