# StitchLens

[StitchLens for iPhone and iPad](https://emiralpseniz0316.github.io/stitchlens-site/) · [App Store](https://apps.apple.com/app/id6850268985)

The repository contains the public website and three preview lessons. GitHub Pages serves the checked-in HTML directly. No backend, analytics, cookies, third-party scripts or web font requests are required.

## Editing

Run `node _src/build.mjs` and `node _src/test.mjs` with Node 20 or newer after updating the copy. Commit both the source changes and generated pages. The build uses only the Node standard library.

- `_src/copy.mjs` contains the five sets of interface copy and lesson slugs.
- `_src/info.json` contains support and privacy content. Review all language versions when policies change.
- `_src/lessons.json` uses start times in seconds for the three silent Blender clips. Keep the instructions, times and video files in sync.
- `assets/` holds first-party app images, an AI-generated still life, social previews, video, CSS, JavaScript and local fonts. Playfair Display and Poppins are distributed with the SIL Open Font License in `assets/fonts/`.

Turkish uses the existing root. English, German, Spanish and Japanese have /en/, /de/, /es/ and /ja/ paths. Existing index.html, support.html and privacy.html links with a lang parameter remain supported. The sitemap is [sitemap.xml](https://emiralpseniz0316.github.io/stitchlens-site/sitemap.xml). The host-level robots.txt and app-ads.txt live outside this project.

## References

[Google Search on localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) and [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
