# Shared public identity

The personal site owns the versioned public identity at `src/data/identity.v1.json`, published as https://adrianvillanueva.com/identity/v1.json. Only public name, alternate name, stable Person ID, canonical personal URL, professional title and profile URLs are shared. Personal biographies, contact details, employer information and site branding remain local. The Person ID is stable across both domains; their WebSite IDs and canonical page URLs remain independent.

Update this file and increment its revision when any public identity value changes. For incompatible schema changes create a new versioned endpoint. Review and deploy the personal site first. Metalops keeps a checked-in snapshot, can refresh it via its sync script, and does not require a live identity endpoint during normal builds or page loads. Changes are reviewed through the metalops repository. Do not change the stable ID just because a display name or professional title changes.

Validation: run pnpm test and build; scripts/check-seo.mjs compares the published JSON artifact and rendered Person markup. The identity document is deliberately not a second profile page.
