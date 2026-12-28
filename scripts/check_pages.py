#!/usr/bin/env python3
"""Smoke-test the generated portfolio and check relative page resources."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

DIST = Path(__file__).resolve().parents[1] / 'dist'


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()
        self.tags = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.add(tag)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        self.links.extend(attrs[k] for k in ('href', 'src') if k in attrs and attrs[k])


def main():
    html = (DIST / 'index.html').read_text(encoding='utf-8')
    page = Page()
    page.feed(html)
    assert 'form' not in page.tags and "fetch('/contact'" not in html
    assert 'Connect on LinkedIn' in html and 'Schedule a Meeting' in html
    assert '{{' not in html and '{%' not in html
    for link in page.links:
        if link.startswith('#'):
            assert link == '#' or link[1:] in page.ids, f'Missing anchor: {link}'
            continue
        url = urlsplit(link)
        if url.scheme or url.netloc:
            continue
        assert not url.path.startswith('/'), f'Nonportable URL: {link}'
        assert (DIST / unquote(url.path)).is_file(), f'Missing file: {link}'
    print(f'Passed: {len(page.links)} HTML links/assets; {len(page.ids)} anchor IDs; static contact links.')


if __name__ == '__main__':
    main()
