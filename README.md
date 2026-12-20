# Camera-use-guide

English: https://keithlawlpy.github.io/Camera-use-guide/
繁體中文: https://keithlawlpy.github.io/Camera-use-guide/zh/

## Editing and publishing

The page is built from the files in `src/`:

- `src/shell.html` is the page shell. Each `/*NAME*/` placeholder is filled with `src/name.js` (`/*PAPER*/` uses `src/paper.css`, the whole look).
- Run `python3 tools/build.py`. It writes two editions, `index.html` (English) and `zh/index.html` (Traditional Chinese, its own fonts and type sizes), plus `sw.js` (the offline copy list, versioned by file contents).
- Commit `src/`, `index.html`, `zh/`, `sw.js` and any new photos, then push to `main`. GitHub Pages publishes it.

## Offline

On iPhone, open the site in Safari, tap Share, then Add to Home Screen. After one visit online, the guide and all its photos open with no signal.

## Photos

Photos in `photos/` are at most 1080 px wide, JPEG quality 80, progressive, with metadata removed:
`convert in.jpg -resize '1080x>' -strip -sampling-factor 4:2:0 -interlace JPEG -quality 80 photos/name.jpg`
