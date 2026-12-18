# SEO

## Site
- Origin: https://allegedlyskilled.dev (www redirects here, set in the Vercel project)
- Who searches for this and what they want when they land: people who use Claude Code and want plugins or skills to install. Inferred, not from search data.
- What it offers: free, open source plugins and skills for Claude Code, plus the `ws` command-line tool.
- Facts we can use: what each tool's README says. The tools are GPL-3.0 and the research is CC0. The org is https://github.com/allegedlyskilled.

## Pages

| Path | Intent | Title | H1 | Schema type |
|---|---|---|---|---|
| / | Find and install Claude Code plugins and skills; look up Allegedly Skilled by name | Claude Code plugins and skills \| Allegedly Skilled | Plugins and skills for Claude Code | WebSite, Organization |

```pages
site  https://allegedlyskilled.dev
/  index
```

## Deliberately out of Search
- Preview deployments, which need `X-Robots-Tag: noindex` from the host.

## Structured data
- WebSite and Organization on `/`: the name, URL, logo and GitHub org, all shown on the page.
- Never ratings, reviews or install counts.

## Decisions log
- 2026-12-18: The title leads with "Claude Code plugins and skills", since search results show the site name separately.
- 2026-12-18: GitHub serves the research wiki with `x-robots-tag: none`, so search engines don't index the reports there. Open: publish them on this site once they are reviewed.
- 2026-12-18: No llms.txt, FAQ markup, ratings or keywords tag. None of them helps a site like this.
- 2026-12-18: The site's name is "Allegedly Skilled". `allegedlyskilled` stays in commands, URLs and the GitHub org, and is the alternate name in the markup.
- 2026-12-18: The research wiki gets its own section on `/`, not a page. It links only the topics that have a report, since the rest are stubs.
- 2026-12-18: One page. The READMEs on GitHub are each tool's own page, and a copy here would compete with them.
- 2026-12-18: All crawlers are allowed, AI training bots included.
- 2026-12-18: The sitemap has no `lastmod`, because nothing keeps it accurate.
