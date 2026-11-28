#!/usr/bin/env python3
"""Add the site analytics script (/assets/cg-analytics.js) to every page.

Runs in `npm run prerender` after inject_global_footer.py:

    python3 scripts/inject_analytics.py

Idempotent: removes any earlier copy of the tag, then adds one before </body>.
"""
from __future__ import annotations

import re

from inject_global_footer import pages, ROOT

TAG = '<script defer src="/assets/cg-analytics.js" data-cognis-analytics></script>'
OLD_RE = re.compile(r'<script [^>]*data-cognis-analytics[^>]*></script>\n?')


def main() -> int:
    for p in pages():
        html = OLD_RE.sub("", p.read_text(encoding="utf-8"))
        end = html.rfind("</body>")
        if end == -1:
            print(f"skipped (no </body>) {p.relative_to(ROOT).as_posix()}")
            continue
        html = html[:end] + TAG + "\n" + html[end:]
        p.write_text(html, encoding="utf-8")
        print(f"analytics          {p.relative_to(ROOT).as_posix()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
