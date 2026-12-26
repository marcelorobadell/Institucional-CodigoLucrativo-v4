"""Execute após python3 build.py."""
from pathlib import Path
from urllib.parse import urlsplit
import json, re, html

preview = Path('preview.html').read_text()
data = json.loads(preview.split('id="offline-data">')[1].split('</script>')[0])
pages = data['pages']
assert len(pages) == 17 and '/404.html' in pages
links = 0
for route, page in pages.items():
    body = page['body']
    assert body.count('<h1') == 1, route
    for href in re.findall('href="#(/[^"]*)"', body):
        assert urlsplit(href).path in pages, (route, href)
        links += 1
    for image in re.findall('OFFLINE_ASSET:([^"]+)', body):
        assert image in data['assets'], image
    dest = Path('dist') / route.lstrip('/')
    source = (dest / 'index.html' if dest.is_dir() else dest).read_text()
    for asset in re.findall('(?:src|href)="(/assets/[^"]+)"', source):
        assert (Path('dist') / urlsplit(asset).path[1:]).is_file(), asset
    assert 'href="#/' not in source
portfolio = pages['/portfolio/']['body']
names = json.loads(html.unescape(re.search('data-projects="([^"]+)"', pages['/contato/']['body'])[1]))
assert len(names) == portfolio.count('class="work"') == 5
for i, name in names.items():
    assert f'id="work{i}"' in portfolio and html.escape(name) in portfolio
    if i != '8':
        assert f'#/contato/?p={i}"' in portfolio
assert set(re.findall(r'ver=(\d+)', pages['/']['body'])) == {'0','2','5','6','8'}
print(len(pages), 'rotas,', links, 'links internos,', len(names), 'projetos')
