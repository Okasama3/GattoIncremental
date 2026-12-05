# Gatto Incremental

Node 22.12+ and npm. Run `npm install` (initial lockfile bootstrap), then `npm run dev`. Once the lockfile is committed, use `npm ci`. Run `npm run check` and `npx playwright install chromium` followed by `npm run test:e2e`. Production requires PO acceptance. See docs/requirements/GI-001.md.