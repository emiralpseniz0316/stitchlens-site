# StitchLens

[StitchLens for iPhone and iPad](https://emiralpseniz0316.github.io/stitchlens-site/) · [App Store](https://apps.apple.com/app/id6850268985)

The public website includes 19 step-by-step knitting guides in each of five languages. The first nine include full videos. The ten advanced guides include video previews and complete written instructions. GitHub Pages serves the checked-in HTML directly. No backend, analytics, cookies, third-party scripts or web font requests are required.

## Editing

Run `node _src/build.mjs` and `node _src/test.mjs` with Node 20 or newer after updating the copy. Commit both the source changes and generated pages. The build uses only the Node standard library.

- `_src/copy.mjs` contains the general interface copy. `_src/academy.json` and `_src/academy.mjs` contain the localized Academy labels and templates.
- `_src/info.json` contains support and privacy content. Review all language versions when policies change.
- `_src/lessons.json` contains the localized slugs, headings, summaries and instructions. Keep all five language versions in the same lesson order. The times in `steps` are seconds from the start of each silent Blender clip. For advanced lessons, end the public MP4 at a step boundary and put all remaining instructions in `textSteps`. Full advanced videos stay in the app.
- `assets/` holds first-party app images, an AI-generated still life, social previews, video, CSS, JavaScript and local fonts. Playfair Display and Poppins are distributed with the SIL Open Font License in `assets/fonts/`.

Turkish uses the existing root. English, German, Spanish and Japanese have /en/, /de/, /es/ and /ja/ paths. Existing index.html, support.html and privacy.html links with a lang parameter remain supported. The generated [sitemap.xml](https://emiralpseniz0316.github.io/stitchlens-site/sitemap.xml) lists 95 guides and 15 home, support and privacy pages. The host-level [robots.txt](https://emiralpseniz0316.github.io/robots.txt) points to it and lives alongside app-ads.txt outside this project.

## References

[Google Search on localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) and [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
