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

body = re.sub(r"/\*([A-Z0-9]+)\*/", piece, shell)

FONTS = {
    "e": "https://fonts.googleapis.com/css2?family=Zen+Old+Mincho:wght@500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap",
    "z": "https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;600;700&family=Noto+Sans+TC:wght@400;500;700&display=swap",
}
def hanko(ch):
    return ('<svg viewBox="0 0 40 40" aria-hidden="true"><defs><filter id="hk" x="-5%" y="-5%" width="110%" height="110%">'
            '<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter>'
            '<mask id="hkm"><rect width="40" height="40" fill="#fff"/><text x="20" y="28.6" text-anchor="middle" font-size="23" font-weight="700" '
            f'font-family="Zen Old Mincho,Noto Serif TC,serif" fill="#000">{ch}</text></mask></defs>'
            '<rect x="3.5" y="3.5" width="33" height="33" rx="2.5" fill="currentColor" mask="url(#hkm)" filter="url(#hk)"/></svg>')
ED = {
    "e": dict(HTMLLANG="en", LANG="e", TITLE="X-S20 Field Guide · 写真手帖", APPNAME="X-S20 Guide", HOME="Home",
              OTHER="zh/", OTHERLANG="zh-Hant", OTHERNAME="中文", PREFS="Settings", SECTIONS="Sections", HANKO=hanko("写")),
    "z": dict(HTMLLANG="zh-Hant", LANG="z", TITLE="X-S20 拍攝手帖 · 写真手帖", APPNAME="X-S20 手帖", HOME="主頁",
              OTHER="../?en", OTHERLANG="en", OTHERNAME="English", PREFS="設定", SECTIONS="分頁", HANKO=hanko("寫")),
}
for ed, out in (("e", root / "index.html"), ("z", root / "zh" / "index.html")):
    html = body.replace("__FONTS__", FONTS[ed])
    for k, v in ED[ed].items():
        html = html.replace(f"__{k}__", v)
    if ed == "z":  # one folder down: point shared files back up
        html = (html.replace("photos/", "../photos/").replace('href="icons/', 'href="../icons/')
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
files += sorted("icons/" + f.name for f in (root / "icons").glob("*.png"))
files += sorted("photos/" + f.name for f in (root / "photos").glob("*.jpg"))
h = hashlib.sha256()
for f in files:
    if not f.endswith("/"):
        h.update((root / f).read_bytes())
sw = (src / "sw.template.js").read_text(encoding="utf-8")
sw = sw.replace("__VERSION__", h.hexdigest()[:10]).replace("__FILES__", json.dumps(files, indent=2))
(root / "sw.js").write_text(sw, encoding="utf-8")
print("sw.js", len(files), "files")
