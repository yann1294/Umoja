# Talent and Work preview deployment check

Before promoting a candidate deployment, run `node scripts/check-public-preview.mjs https://CANDIDATE_PREVIEW_URL`. The command requires HTTP 200, HTML, the expected locale and page heading for `/en/talent`, `/fr/talent`, `/en/work`, and `/fr/work`. Exit code 1 blocks promotion. Open all four pages in a browser as well, and follow any profile or case-study links shown.

For a failure, record the URL, route, response status, and deployment ID. Inspect that deployment's function logs for the matching request and compare the last working deployment's commit and environment variable names. Check the page loaders, Supabase project configuration, public read policies, CMS queries, and locale routing. Keep the failed deployment out of promotion. Restore the last verified deployment through the hosting provider's normal rollback or alias operation, then rerun this check against the restored URL. Do not alter database policies or content as a shortcut.

The repository's historical Vercel preview URL is not automatically the candidate deployment. Pass the exact URL under review. This check does not replace authenticated, visual, or launch checks.
