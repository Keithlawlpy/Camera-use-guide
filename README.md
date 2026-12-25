# Camera-use-guide

English: https://keithlawlpy.github.io/Camera-use-guide/
繁體中文: https://keithlawlpy.github.io/Camera-use-guide/zh/

## Editing and publishing

The page is built from the files in `src/`:

- `src/shell.html` is the page shell. Each `/*NAME*/` placeholder is filled with `src/name.js` (`/*PAPER*/` uses `src/paper.css`, the whole look).
- Run `python3 tools/build.py`. It writes two editions, `index.html` (English) and `zh/index.html` (Traditional Chinese, its own fonts and type sizes), plus `sw.js` (the offline copy list, versioned by file contents).
- `src/hang.js` is the little string in the corner of the cover. It drops a paper; pulled and let go, that opens https://keithlawlpy.github.io/. The plant notebook uses the same file.
- Titles and settings use WDXL Lubrifont (OFL), stored in `fonts/` and cut down to the characters in use so it works offline. If the build prints a note about missing characters, run `python3 tools/fonts.py` (needs `pip install fonttools brotli`) and build again. The slashed zero in camera settings (`fonts/display-zero.woff2`) comes from the same script.
- Commit `src/`, `fonts/`, `index.html`, `zh/`, `sw.js` and any new photos, then push to `main`. GitHub Pages publishes it. `icons/share.jpg` and `icons/share-zh.jpg` are the pictures that show when a link is shared.

## Offline

On iPhone, open the site in Safari, tap Share, then Add to Home Screen. After one visit online, the guide and all its photos open with no signal.

## Photos

Photos in `photos/` are at most 1080 px wide, JPEG quality 80, progressive, with metadata removed:
`convert in.jpg -resize '1080x>' -strip -sampling-factor 4:2:0 -interlace JPEG -quality 80 photos/name.jpg`
