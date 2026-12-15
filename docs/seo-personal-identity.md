# Personal website — SEO and positioning audit

Date: 2026-12-15. Framework: Marketing Skills SEO Audit, Schema Markup, Site Architecture and Product Marketing.

## Purpose and positioning

Adrian Villanueva Martinez is a software engineer working on data infrastructure, systems and developer tooling. This is a personal home, not a recruitment landing page. Preserve the current design and personal sections (Now, Music, Uses), and use verified professional and project information. metalops is the independent engineering publication; tecnofreak is client work, not Adrian's personal publication.

## Prioritized findings and implementation

- High: /blog and /writing render identical lists with separate canonical URLs. Consolidate to /writing/, retain the old URL via redirect, exclude it from sitemap, retain original article URLs on metalops.dev.
- High: BaseHead declared a new WebSite for each page and an unlinked Person. Use consistent person and website IDs, verified profile links, and page-specific types including ProfilePage on About and CollectionPage for Work/Writing. Do not use invented credentials or employer details.
- Medium: use descriptive homepage, résumé, projects and About metadata, social card dimensions and alt text. Remove obsolete meta keywords, geo tags and unverified Twitter handle signals.
- Medium: exclude redirects, errors and OG routes from sitemap, use noindex for 404, reduce cache lifetime on mutable social cards.
- Medium: update Zenthos to Liruma (public repo confirmed), distinguish client projects from personal work, add metalops to Work, and connect résumé, projects and writing.
- Add helper regression tests and built-output checks to the existing Docker build.

## Further work requiring owner input

- Verify résumé facts and synchronize the PDF and web sources. The education year differs: resume.yaml lists 2020 while resume/modules_en/education.typ lists 2022. Do not choose a date without confirmation.
- Develop one or two public case studies: problem, constraints, individual contribution, technical tradeoffs and verified impact. The selected-work.yaml template is still a placeholder; do not publish it as evidence.
- Review Now page freshness manually. Keep personal writing authentic; do not sanitize or rewrite it solely for SEO.
- Confirm whether public client sites should be listed and obtain permission where needed. Do not imply ownership of them.
- Maintain cross-links between the personal identity, metalops, public repositories and professional profile. Keep the digital garden and photography site distinct.
- Verify if public staging or other subdomains should be indexable; configure authentication or noindex at their own ingress, not globally on this site.

## Validation

Run pnpm test, pnpm build, node scripts/check-seo.mjs, pnpm exec astro check and the Docker build. Verify the live /blog redirect status, canonical and sitemap coverage, robots.txt, real OG dimensions and sharing previews, and structured data in a browser or Google's validation tools. Measure Search Console branded and professional queries, indexed URL counts, backlinks and mobile Core Web Vitals. No verified traffic or search volume data is available. Do not promise ranking gains.
