import sys
import re
import json
import xml.etree.ElementTree as ET
from pathlib import Path

root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path.cwd()
html_files = sorted(root.rglob("*.html"))
print(f"HTML pages found: {len(html_files)}")

errors = []
stats = []

for f in html_files:
    text = f.read_text(encoding="utf-8")
    rel = f.relative_to(root).as_posix()

    t_m = re.search(r"<title>(.*?)</title>", text, re.S)
    d_m = re.search(r'<meta name="description" content="(.*?)"', text, re.S)
    c_m = re.search(r'<link rel="canonical" href="(.*?)"', text, re.S)

    title = t_m.group(1).strip() if t_m else ""
    desc = d_m.group(1).strip() if d_m else ""

    if not title: errors.append(f"{rel}: missing <title>")
    if len(title) > 60: errors.append(f"{rel}: title > 60 chars ({len(title)}): {title}")
    if not desc: errors.append(f"{rel}: missing meta description")
    if len(desc) > 155: errors.append(f"{rel}: desc > 155 chars ({len(desc)}): {desc}")
    if not c_m: errors.append(f"{rel}: missing canonical")
    if 'property="og:image"' not in text: errors.append(f"{rel}: missing og:image")
    if 'href="#main"' not in text or '<main id="main">' not in text:
        errors.append(f"{rel}: missing skip-link or <main id='main'>")
    if "googlesyndication.com" in text:
        errors.append(f"{rel}: AdSense ad script must NOT be enabled!")

    schemas = []
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', text, re.S):
        try:
            obj = json.loads(m.group(1))
            if "@graph" in obj:
                schemas.extend(n.get("@type") for n in obj["@graph"])
            else:
                schemas.append(obj.get("@type"))
        except Exception as e:
            errors.append(f"{rel}: invalid JSON-LD: {e}")

    h_levels = [int(h) for h in re.findall(r"<h([1-6])\b", text)]
    for prev, cur in zip(h_levels, h_levels[1:]):
        if cur > prev + 1:
            errors.append(f"{rel}: skipped heading H{prev}->H{cur}")

    for attr, val in re.findall(r'(href|src)="(/[^"#?]*)(?:[#?][^"]*)?"', text):
        if val == "/":
            target = root / "index.html"
        elif val.endswith("/"):
            target = root / val.lstrip("/") / "index.html"
        else:
            target = root / val.lstrip("/")
        if not target.exists():
            errors.append(f'{rel}: broken {attr}="{val}"')

    m_main = re.search(r'<main id="main">(.*?)</main>', text, re.S)
    main_words = len(re.sub(r"<[^>]+>", " ", m_main.group(1)).split()) if m_main else 0
    stats.append((rel, main_words, len(title), len(desc), schemas))

tree = ET.parse(root / "sitemap.xml")
ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
locs = [el.text for el in tree.findall(".//sm:loc", ns)]
print(f"Sitemap URLs: {len(locs)}")
for loc in locs:
    path = loc.replace("https://cybercityhelp.in", "")
    target = (root / "index.html") if path == "/" else (root / path.lstrip("/") / "index.html")
    if not target.exists():
        errors.append(f"sitemap.xml: missing target for {loc}")

redir_lines = [
    ln.strip() for ln in (root / "_redirects").read_text(encoding="utf-8").splitlines()
    if ln.strip() and not ln.strip().startswith("#")
]
print(f"_redirects rules: {len(redir_lines)}")
for ln in redir_lines:
    parts = ln.split()
    if len(parts) != 3 or parts[2] != "301":
        errors.append(f"_redirects invalid rule: {ln}")
    else:
        src, dst, _ = parts
        if dst == "/":
            errors.append(f"_redirects redirects to homepage (forbidden): {ln}")
        target = (root / dst.lstrip("/") / "index.html") if dst.endswith("/") else (root / dst.lstrip("/"))
        if not target.exists():
            errors.append(f"_redirects broken target {dst} in: {ln}")

print("\n--- PAGE STATS ---")
for rel, w, tl, dl, sc in stats:
    print(f"  {rel:56s} | words={w:4d} | title={tl:2d}c | desc={dl:3d}c | schema={sc}")

if errors:
    print("\nFAILURES:")
    for e in errors:
        print("  -", e)
    raise SystemExit(1)

print("\nALL AUTOMATED CHECKS PASSED: 0 errors across 24 HTML pages, sitemap.xml, and _redirects!")
