# Redwood Cleaning Service

This is an unsolicited demonstration pending Fern’s approval. The notice and robots directive in index.html identify its status and ask search engines to avoid indexing it. Noindex does not make a page private. Use fictional details for testing. Only the visitor’s email app can send the draft. Fern must confirm appointment changes.

## Possible future tools

Ask Fern how she organizes visits, records preferences and handles schedule changes before designing anything. A private client dashboard could show recurring appointments and cleaning notes. Appointment reminders and a workload overview could help Fern plan her week. None of these features is implemented.

Keep real customer information out of GitHub, public files and browser storage. Any private system will need authentication, access controls per client, encrypted transport and storage, and clear retention and deletion rules.

## Local preview

Static homepage. Serve this directory with a local HTTP server. No build step.

- [Drive sources](https://drive.google.com/drive/folders/1Isakqg2VKjbgcOZx5o09eB8LjBl-QSMW) include the original Facebook JPEGs in assets/. The logo (1080 × 992) is framed with CSS. The cover (1080 × 502) is reference material only.
- [Brief](https://docs.google.com/document/d/12zP7_7K4Z2I0ZOhUmsT9qPEPu62a3zsLd4_qnXdMDy4/edit) supplies contact details, Google Maps place link and rating. Verify rating, review count, artwork permission and LLC status before launch.
- valley.svg is original decorative artwork. Fraunces Bold is a Latin WOFF subset from Google Fonts, licensed under assets/OFL.txt.

## Gallery and reviews

Keep comparisons empty until Fern confirms website publication rights for both images of the same space. Store optimized, uncropped files stripped of private metadata under assets/gallery/. Add one object per pair to comparisons in gallery.js with approved set to true and before and after objects. Each needs file (local WebP, AVIF or JPEG filename), alt (describe the visible result), width and height (original pixel dimensions of the exported file). Verify the rendered pairs on mobile and desktop.

The brief documents 5.0 from 11 Google reviews. Recheck the Google listing before launch and update both the credibility strip and Reviews section together. No excerpts have been approved.

## Release after approval

1. Complete [Fern’s checklist](APPROVAL.md). Keep the signed copy private. Check both the desktop and phone previews.
2. **Build command: none.** No package installation or bundler is required. Run `python3 -m http.server 3000` from the project root for local checks. From the parent directory, the same command lets you test the repository path at `http://localhost:3000/redwood-cleaning-services-/`.
3. Only after Fern approves publication, remove the demonstration notice and noindex directive, revise the title and descriptions, and confirm the public address before restoring social image URLs and business metadata. Runtime resources use relative paths.
4. After publication is authorized, publish the static files from an approved release branch. In GitHub Settings → Pages choose Deploy from a branch, the release branch and /(root). Include index.html, styles.css, menu.js, inquiry.js, gallery.js, motion.js, the local font and license, both SVGs, favicon.png, logo.webp and redwood-logo-original.jpg for social sharing. Include gallery files only with permission. Keep the original reference cover, private documentation and signed approvals out of the public release.
5. Once Pages finishes, check HTTPS, the homepage, direct entry and refresh at #contact, social card image, Google and Facebook destinations, and phone and email actions on a real device. If needed, restore the last approved static files on the release branch.

The favicon and WebP derive from the unaltered Drive logo. redwoods.svg is decorative landscape artwork. The site has no submission server, storage or analytics. A mail handler is required for the prepared draft. If it is unavailable, the customer can use the displayed email or call Fern.
