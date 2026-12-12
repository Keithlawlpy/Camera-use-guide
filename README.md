# Camera-use-guide

Link: https://keithlawlpy.github.io/Camera-use-guide/

## Editing and publishing

The page is built from the files in `src/`:

- `src/template2.html` is the page shell. Each `/*NAME*/` placeholder is filled with `src/name.js` (`/*CSS*/` uses `src/style.css`).
- Run `python3 tools/build.py`. It writes `index.html` and `sw.js` (the offline copy list, versioned by file contents).
- Commit `src/`, `index.html`, `sw.js` and any new photos, then push to `main`. GitHub Pages publishes it.

## Offline

On iPhone, open the site in Safari, tap Share, then Add to Home Screen. After one visit online, the guide and all its photos open with no signal.

## Photos

Photos in `photos/` are at most 1080 px wide, JPEG quality 80, progressive, with metadata removed:
`convert in.jpg -resize '1080x>' -strip -sampling-factor 4:2:0 -interlace JPEG -quality 80 photos/name.jpg`
