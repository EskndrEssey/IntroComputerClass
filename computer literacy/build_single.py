"""Inline style.css and js/*.js into one self-contained file: Computer Literacy.html"""
import pathlib, re

here = pathlib.Path(__file__).parent
html = (here / 'index.html').read_text(encoding='utf-8')
css = (here / 'style.css').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>')

def inline(m):
    js = (here / m.group(1)).read_text(encoding='utf-8')
    return '<script>\n' + js.replace('</script', '<\\/script') + '\n</script>'

html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
(here / 'Computer Literacy.html').write_text(html, encoding='utf-8')
print('wrote Computer Literacy.html', len(html), 'bytes')
