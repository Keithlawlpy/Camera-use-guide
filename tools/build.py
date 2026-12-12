#!/usr/bin/env python3
"""Assemble index.html from src/template2.html + src/*.js + src/style.css.
Each /*NAME*/ placeholder in the template is replaced by src/<name>.js
(/*CSS*/ -> src/style.css). Run: python3 tools/build.py"""
import pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent.parent
src = root / "src"
html = (src / "template2.html").read_text(encoding="utf-8")
def piece(m):
    name = m.group(1)
    f = src / ("style.css" if name == "CSS" else name.lower() + ".js")
    if not f.exists():
        sys.exit(f"missing {f}")
    return f.read_text(encoding="utf-8")
out = re.sub(r"/\*([A-Z0-9]+)\*/", piece, html)
(root / "index.html").write_text(out, encoding="utf-8")
print("index.html", len(out.encode()), "bytes")

# Offline service worker: list every file to save, versioned by their content.
import hashlib, json
files = ["./", "index.html", "manifest.webmanifest"]
files += sorted("icons/" + f.name for f in (root / "icons").glob("*.png"))
files += sorted("photos/" + f.name for f in (root / "photos").glob("*.jpg"))
h = hashlib.sha256()
for f in files[1:]:
    h.update((root / f).read_bytes())
sw = (src / "sw.template.js").read_text(encoding="utf-8")
sw = sw.replace("__VERSION__", h.hexdigest()[:10]).replace("__FILES__", json.dumps(files, indent=2))
(root / "sw.js").write_text(sw, encoding="utf-8")
print("sw.js", len(files), "files")
