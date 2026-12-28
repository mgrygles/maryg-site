#!/usr/bin/env python3
"""Render the existing portfolio templates into static GitHub Pages files."""
from __future__ import annotations

import ast
from pathlib import Path, PurePosixPath
import shutil
import tempfile
from urllib.parse import quote

from jinja2 import Environment, FileSystemLoader, StrictUndefined, select_autoescape

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / 'app'
OUTPUT = ROOT / 'dist'
MARKER = '.maryg-pages-build'


def personal_info() -> dict[str, str]:
    """Read only literal public PersonalInfo defaults; don't run app config."""
    tree = ast.parse((APP / 'config.py').read_text(encoding='utf-8'))
    info = next(node for node in tree.body if isinstance(node, ast.ClassDef)
                and node.name == 'PersonalInfo')
    fields = {}
    for node in info.body:
        if isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name):
            if node.value is not None:
                value = ast.literal_eval(node.value)
                if isinstance(value, str):
                    fields[node.target.id] = value
    return fields


def asset_url(endpoint: str, *, filename: str) -> str:
    path = PurePosixPath(filename)
    if endpoint != 'static' or path.is_absolute() or '..' in path.parts:
        raise ValueError(f'Unsupported asset: {filename}')
    if not (APP / 'static' / path).is_file():
        raise FileNotFoundError(filename)
    return 'static/' + quote(path.as_posix(), safe='/')


def main() -> None:
    if OUTPUT.is_symlink() or (OUTPUT.exists() and not (OUTPUT / MARKER).is_file()):
        raise RuntimeError(f'Refusing to replace unrecognized output: {OUTPUT}')
    env = Environment(loader=FileSystemLoader(APP / 'templates'),
                      autoescape=select_autoescape(['html']), undefined=StrictUndefined)
    env.globals['url_for'] = asset_url
    html = env.get_template('index.html').render(personal_info=personal_info(), static_site=True)
    with tempfile.TemporaryDirectory(prefix='.pages-', dir=ROOT) as staging:
        directory = Path(staging) / 'dist'
        directory.mkdir()
        shutil.copytree(APP / 'static', directory / 'static',
                        ignore=shutil.ignore_patterns('.DS_Store', '__pycache__', '*.pyc', 'contact.form.js'))
        (directory / 'index.html').write_text(html, encoding='utf-8')
        (directory / '.nojekyll').touch()
        (directory / MARKER).touch()
        if OUTPUT.exists():
            shutil.rmtree(OUTPUT)
        directory.rename(OUTPUT)
    print(f'Static portfolio created at {OUTPUT / "index.html"}')


if __name__ == '__main__':
    main()
