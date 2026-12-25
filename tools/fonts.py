#!/usr/bin/env python3
"""Make fonts/display-jp.woff2 and fonts/display-tc.woff2: the title face (WDXL Lubrifont, OFL),
cut down to the characters the guide uses so it is small enough to save offline.
Also makes fonts/display-zero.woff2: the same face's 0 with a slash, because its 0 and O are the same shape.
Run after adding new words to titles or settings: tools/build.py says when it is needed.
Needs: pip install fonttools brotli"""
import io, pathlib, re, urllib.request
from fontTools import subset
from fontTools.ttLib import TTFont
from build import used_chars
root = pathlib.Path(__file__).resolve().parent.parent
FACES = {"jp": "WDXL+Lubrifont+JP+N", "tc": "WDXL+Lubrifont+TC"}
get = lambda u: urllib.request.urlopen(u, timeout=60).read()
(root / "fonts").mkdir(exist_ok=True)
for key, fam in FACES.items():
    css = get(f"https://fonts.googleapis.com/css2?family={fam}").decode()
    font = TTFont(io.BytesIO(get(re.search(r"url\((\S+?\.ttf)\)", css).group(1))))
    want, have = used_chars(key), set(font.getBestCmap())
    opt = subset.Options(); opt.flavor = "woff2"; opt.layout_features = ["*"]
    s = subset.Subsetter(opt); s.populate(unicodes=[ord(c) for c in want if ord(c) in have]); s.subset(font)
    out = root / "fonts" / f"display-{key}.woff2"
    subset.save_font(font, out, opt)
    (root / "fonts" / f"display-{key}.txt").write_text("".join(sorted(want)), encoding="utf-8")
    print(out.name, out.stat().st_size, "bytes; not in the face:", "".join(c for c in sorted(want) if ord(c) not in have))

def slashed_zero():
    from fontTools.pens.ttGlyphPen import TTGlyphPen
    font = TTFont(root / "fonts" / "display-jp.woff2")
    name = font.getBestCmap()[ord("0")]
    pen = TTGlyphPen(font.getGlyphSet())
    font.getGlyphSet()[name].draw(pen)
    pen.moveTo((125, 185)); pen.lineTo((125, 275)); pen.lineTo((383, 515)); pen.lineTo((383, 425)); pen.closePath()
    font["glyf"][name] = pen.glyph()
    opt = subset.Options(); opt.flavor = "woff2"; opt.layout_features = []; opt.hinting = False
    s = subset.Subsetter(opt); s.populate(unicodes=[ord("0")]); s.subset(font)
    out = root / "fonts" / "display-zero.woff2"
    subset.save_font(font, out, opt)
    print(out.name, out.stat().st_size, "bytes")
slashed_zero()
