#!/usr/bin/env python3
"""Build both editions of the guide from src/.
src/shell.html is the page; each /*NAME*/ placeholder is replaced by src/<name>.js
(/*PAPER*/ -> src/paper.css). Two editions come out of it:
  index.html     English            (lang e)
  zh/index.html  Traditional Chinese (lang z), same photos, its own fonts and type sizes
Run: python3 tools/build.py"""
import pathlib, re, sys, hashlib, json
root = pathlib.Path(__file__).resolve().parent.parent
src = root / "src"
shell = (src / "shell.html").read_text(encoding="utf-8")

def piece(m):
    name = m.group(1)
    f = src / ("paper.css" if name == "PAPER" else name.lower() + ".js")
    if not f.exists():
        sys.exit(f"missing {f}")
    return f.read_text(encoding="utf-8")

def used_chars(key):
    """Characters the title face must cover. The English edition only shows a few kanji."""
    latin = {chr(c) for c in range(0x20, 0x7f)} | set("·×–—‘’“”…−±›‹°")
    if key == "jp":
        return latin | set("写真手帖撮基構色本図思出作例其の済一二三四五六七八九十")
    text = "".join(f.read_text(encoding="utf-8") for f in [src / "shell.html", *src.glob("*.js")])
    return latin | {c for c in text if "\u3000" <= c <= "\u9fff" or "\uff00" <= c <= "\uffef"} | set("成")

body = re.sub(r"/\*([A-Z0-9]+)\*/", piece, shell)

# Body text comes from Google Fonts; the title face is our own small file (tools/fonts.py).
FONTS = {
    "e": "https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap",
    "z": "https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&display=swap",
}
def hanko(ch):
    return ('<svg viewBox="0 0 40 40" aria-hidden="true"><defs><filter id="hk" x="-5%" y="-5%" width="110%" height="110%">'
            '<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter>'
            '<mask id="hkm"><rect width="40" height="40" fill="#fff"/><text x="20" y="30.2" text-anchor="middle" font-size="29" '
            f'font-family="Lubri,serif" fill="#000">{ch}</text></mask></defs>'
            '<rect x="3.5" y="3.5" width="33" height="33" rx="2.5" fill="currentColor" mask="url(#hkm)" filter="url(#hk)"/></svg>')
ED = {
    "e": dict(HTMLLANG="en", LANG="e", TITLE="X-S20 Field Guide · 写真手帖", URL="https://keithlawlpy.github.io/Camera-use-guide/", LOCALE="en_GB", SHARE="share", SHAREALT="A snowy row of trees in Hokkaido beside a red paper cover lettered 写真手帖",
              DESC="Fujifilm X-S20 settings you can read outdoors: pick the light and the subject, then copy the numbers. For Japan, Hong Kong and the UK.", APPNAME="X-S20 Guide", HOME="Home", DFONT="fonts/display-jp.woff2", COVER="写真手帖", JACKET=hanko("写").replace("hk", "ok"),
              OTHER="zh/", OTHERLANG="zh-Hant", OTHERNAME="中文", PREFS="Settings", SOUND="Sound", SECTIONS="Sections", HANKO=hanko("写")),
    "z": dict(HTMLLANG="zh-Hant", LANG="z", TITLE="X-S20 拍攝手帖 · 写真手帖", URL="https://keithlawlpy.github.io/Camera-use-guide/zh/", LOCALE="zh_HK", SHARE="share-zh", SHAREALT="北海道雪地上的一排樹，旁邊是寫着「寫真手帖」的紅色封面",
              DESC="戶外都看得清的富士 X-S20 設定：揀光線和主體，照數字設定相機。適用於日本、香港和英國。", APPNAME="X-S20 手帖", HOME="主頁", DFONT="fonts/display-tc.woff2", COVER="寫真手帖", JACKET=hanko("寫").replace("hk", "ok"),
              OTHER="../?en", OTHERLANG="en", OTHERNAME="English", PREFS="設定", SOUND="聲音", SECTIONS="分頁", HANKO=hanko("寫")),
}
def main():
    for key in ("jp", "tc"):
        saved = root / "fonts" / f"display-{key}.txt"
        missing = used_chars(key) - set(saved.read_text(encoding="utf-8") if saved.exists() else "")
        if missing:
            print(f"note: run tools/fonts.py, the {key} title face lacks", "".join(sorted(missing)))
    for ed, out in (("e", root / "index.html"), ("z", root / "zh" / "index.html")):
        html = body.replace("__FONTS__", FONTS[ed])
        for k, v in ED[ed].items():
            html = html.replace(f"__{k}__", v)
        if ed == "z":  # one folder down: point shared files back up
            html = (html.replace("photos/", "../photos/").replace("fonts/display", "../fonts/display").replace('href="icons/', 'href="../icons/')
                        .replace('href="manifest.webmanifest"', 'href="../manifest.webmanifest"')
                        .replace("register('sw.js')", "register('../sw.js',{scope:'../'})")
                        .replace("location.href=(lang==='e'?'zh/':'./?en')", "location.href=(lang==='e'?'zh/':'../?en')")
                        .replace('href="./?en"', 'href="../?en"').replace("['./?en'", "['../?en'"))
        left = re.findall(r"__[A-Z]+__", html)
        if left:
            sys.exit(f"unfilled {set(left)}")
        out.parent.mkdir(exist_ok=True)
        out.write_text(html, encoding="utf-8")
        print(out.relative_to(root), len(html.encode()), "bytes")

    # Offline service worker: list every file to save, versioned by their content.
    files = ["./", "index.html", "zh/", "zh/index.html", "manifest.webmanifest"]
    files += sorted("icons/" + f.name for f in (root / "icons").iterdir() if f.suffix in (".png", ".svg"))
    files += sorted("fonts/" + f.name for f in (root / "fonts").glob("*.woff2"))
    files += sorted("photos/" + f.name for f in (root / "photos").glob("*.jpg"))
    h = hashlib.sha256()
    for f in files:
        if not f.endswith("/"):
            h.update((root / f).read_bytes())
    sw = (src / "sw.template.js").read_text(encoding="utf-8")
    sw = sw.replace("__VERSION__", h.hexdigest()[:10]).replace("__FILES__", json.dumps(files, indent=2))
    (root / "sw.js").write_text(sw, encoding="utf-8")
    print("sw.js", len(files), "files")

if __name__ == "__main__":
    main()
