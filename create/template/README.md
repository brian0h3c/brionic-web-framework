# {{PROJECT_NAME}}

A fast, secure website built with the [Brionic Web Framework](https://github.com/brian0h3c/brionic-web-framework).

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output → dist/
```

## Next steps

- Edit `src/pages/index.astro` and add your content.
- Set your domain in `astro.config.mjs` (`site`) and `public/robots.txt`.
- To enable analytics, add the `Analytics` component with your domain.
- For payments/contact, add server routes (see the framework's `examples/server`).

Deploy `dist/` to any static host (Netlify, Cloudflare Pages, etc.).
The `public/_headers` file applies a hardened security baseline.
