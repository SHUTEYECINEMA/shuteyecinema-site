# SHUT-EYE CINEMA — original-theme Astro migration

This is a faithful static migration of the **live** public website at
shuteyecinema.com (which redirected to shuteyecinema.wordpress.com at the time
of the capture), not a redesign. Captured December 29, 2026.

## Contents

- Astro 7.5.4, pinned exactly with its lockfile.
- 645 published posts and 22 published WordPress pages, including the newest
  December 28 post. The original Rebalance theme markup, typography, colors,
  five-column homepage, mobile layout, post templates, previous/next navigation,
  tag clouds and category/archive pagination are preserved.
- 1,242 live public routes, an older moved-article redirect, local search and a
  custom 404 page (1,245 HTML outputs), plus a sitemap and robots.txt.
- 679 successfully preserved WordPress media source URLs; previously archived
  originals are reused where verified against the WordPress export, and four
  otherwise unavailable originals are represented by their accessible resized
  WordPress variants. Six source media references remain remote; see the
  migration report. Third-party images and embeds retain their source links.
- 28 original CSS bundles built from the corresponding public WordPress
  stylesheets, 37 theme font/icon assets, and the original Rebalance theme
  navigation/masonry JavaScript. No WordPress PHP server is required.
- Publicly published comments and the visible contact form are retained where
  present. WordPress-only submission, account, likes, subscription, dynamic
  embeds, tracking and service UI cannot operate natively on GitHub Pages.
  Forms that require WordPress point at the WordPress subdomain; their
  end-to-end submission behavior has not been verified.
- No private drafts, credentials, original WXR export, or administrative
  attachment metadata are included.

## Run locally

Use Node.js 24 or a compatible version.

```sh
npm ci
npm run dev
npm run build
npm run check
npm run preview
```

The source is organized in SSG page records in src/data. Each record contains the
source path, original theme classes, document head style references and rendered
content. Use src/page-index.json to locate the file associated with any path.
The shared Astro layout is src/layouts/WordPressSnapshot.astro. The static theme,
fonts, JavaScript and public media live under public/. The search index is
public/theme/search.json.

## Deploy to GitHub Pages

1. Create or select a GitHub repository under the S.E.C. alias. Publish only
   this source project. Do not include node_modules, dist or unpublished export
   files; .gitignore already excludes generated build outputs.
2. In the repository settings, set Pages > Build and deployment > Source to
   GitHub Actions.
3. Push the project to the main branch. The included deployment workflow
   installs the locked dependencies, builds Astro, checks local references and
   uploads the static build.
4. Test the new github.io address, homepage, older posts, archive pages,
   search, images and mobile layout.
5. In GitHub account settings, verify the custom domain with its supplied DNS
   TXT record, then set the repository Pages custom domain to shuteyecinema.com.
   WordPress.com can remain the domain registrar and DNS provider. Only after
   verifying the deployed site, update the web A/AAAA and www CNAME records.
   Preserve any existing MX, TXT and other records required by email.
6. Enable HTTPS after GitHub Pages provisions its certificate. Keep domain
   registration active. Do not cancel WordPress hosting before the
   new site and all required functions have been verified.

The deployment workflow uses GitHub Pages' configured origin and path. To
simulate a project repository path locally:

```sh
SITE_URL=https://example.github.io BASE_PATH=/shuteyecinema/ npm run build
BASE_PATH=/shuteyecinema/ npm run check
```

## Verification and limitations

Both desktop and mobile rendering were checked in Chromium, including a published
article. The page geometry, original typography and theme layout were preserved.
Automated validation checks all generated local page and asset references.
The live site is a dynamic WordPress application; the replica is not a native
WordPress installation. Exact pixel-for-pixel identity across every page and
external embed, and the complete behavior of WordPress-specific services, are
not guaranteed. The full archive reflects the date of the public capture,
not future edits; this package does not automatically sync new WordPress posts.

See migration-report.json for assets not obtainable during the migration.
Original Rebalance theme and third-party assets retain their respective
licenses and notices. The user-authored content remains under its original
ownership; this migration does not change those rights.
