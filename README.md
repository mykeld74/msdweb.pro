# msdweb.pro

The MSD Web Pros site: SvelteKit 3, TypeScript, deployed to Netlify.

```bash
pnpm install
pnpm dev
```

- Page copy and the portfolio list live in `src/lib/data/`.
- `pnpm screenshots` re-captures the portfolio images from the live client sites.
- The contact form sends through Gmail. Set the variables in `.env.example`.
- Errors report to Sentry; `SENTRY_AUTH_TOKEN` enables source map upload at build time.
