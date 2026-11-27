# Houston Manufacturing Business Brokers

Static site for https://sellmanufacturingbusinesshouston.shop — served by Cloudflare Worker `houston-business-brokers` (static assets from `public/`).

Deploys on push to `main` via GitHub Actions (`.github/workflows/deploy.yml`, secret `CLOUDFLARE_API_TOKEN`). Never run `wrangler deploy` with an asset directory other than `public/`.

Photo credits: `public/credits.html`.
