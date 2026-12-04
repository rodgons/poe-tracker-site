"""Writes the latest poe-tracker release into a copy of the page at deploy time.

Fills every `<span data-version>` with the release tag and points each `data-asset` download
button at that file's direct link, so the page is current even when the visitor's browser can't
reach GitHub's API (rate limit, script blocked). site.js still refreshes both at runtime.
If the release can't be read, the page is left as written (release-page links still work).
Usage: python3 -I scripts/stamp_release.py _site/index.html
"""
import json, os, re, sys, urllib.request

page = sys.argv[1]
req = urllib.request.Request('https://api.github.com/repos/rodgons/poe-tracker/releases/latest',
                             headers={'Accept': 'application/vnd.github+json'})
if os.environ.get('GITHUB_TOKEN'):
    req.add_header('Authorization', 'Bearer ' + os.environ['GITHUB_TOKEN'])
try:
    rel = json.load(urllib.request.urlopen(req, timeout=20))
except Exception as e:
    print(f'::warning::latest release not read ({e}); page left unstamped')
    sys.exit(0)

tag = rel['tag_name']
html = open(page, encoding='utf-8').read()
html, n_ver = re.subn(r'(<span data-version>)[^<]*(</span>)', lambda m: m[1] + tag + m[2], html)

def link(m):
    asset = next((a for a in rel['assets'] if a['name'].endswith(m[2])), None)
    return f'href="{asset["browser_download_url"]}"{m[1]}' if asset else m[0]

html, n_dl = re.subn(r'href="[^"]*"(\s+data-asset="([^"]+)")', link, html)
open(page, 'w', encoding='utf-8').write(html)
print(f'stamped {tag}: {n_ver} version labels, {n_dl} download buttons')
