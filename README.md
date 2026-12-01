# Paul Shephard — Portfolio

A local-first portfolio built with React, TypeScript and Vite. LogicLab is the featured independent project; professional work is grouped under Remynt's four-application ecosystem.

## Development

Use Node.js 24.9 or later.

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run format:check
```

`npm run build` checks TypeScript and produces static files in `dist/`. No backend or environment variables are required. Hosting preparation is in place; the first deployment is pending AWS/GitHub setup.

## Structure

- `src/components/`: shared layout, interactive truth-table illustration and product screenshot gallery.
- `src/content/`: verified profile links, product summaries and LogicLab case-study content.
- `public/images/logiclab/`: real local-build screenshots of curated practice examples. These contain sample work rather than student or account data.
- `src/pages/`: home, LogicLab, Remynt, about and not-found pages.
- `src/styles.css`: visual tokens, shared styles and responsive layouts.

## Next slices

1. Review the visual foundation and expanded LogicLab case study.
2. The live LogicLab practice sandbox is linked at https://logiclab.paulshephard.com. Current screenshots were captured from the local practice build; the broader instructor/student workflows remain outside the public sandbox.
3. Review the Remynt contribution draft against the supplied source brief before publication. Add any approved imagery; About, contact links and the downloadable résumé are now populated from Paul’s supplied material.
4. Review content, then complete hosting metadata/performance setup and hosted checks. The focused local [visual/accessibility review](docs/visual-accessibility-review.md) is complete; its limitations and remaining checks are recorded there.

Do not invent professional metrics or publish private project materials. Remynt copy is drafted from Paul’s supplied source brief, with public-safe application summaries and first-person contributions. Unconfirmed metrics and unfinished projects are omitted; publication/disclosure review remains pending. The embedded truth table is a portfolio illustration, not a LogicLab screenshot.

The public résumé is `public/resume/Paul-Shephard-Resume.pdf`, copied from Paul’s supplied PDF. Profile links and public email live in `src/content/portfolio.ts`; About content lives in `src/content/about.ts`. Replace the PDF in place when updating the résumé.

## Hosting

Static AWS hosting templates and manual GitHub release workflows are prepared. Follow [the deployment guide](docs/deployment.md) for the certificate, private S3/CloudFront site, scoped OIDC role, Namecheap DNS and later feedback releases. The portfolio root domain and LogicLab subdomain remain separate deployments. Google Fonts load remotely with system fallbacks.

Deployment checks: `npm run test:deployment`. Main pushes run CI; publishing requires manually running **Release portfolio** after CI passes.
