from html import escape
from string import Template
from pathlib import Path
import json

T = Path(__file__).parent / 'templates'


def render(pages, projects, contacts):
    cards, tiles, names = [], [], {}
    for project in projects:
        i = int(project['id'])
        if i in names:
            raise ValueError('ID de projeto repetido')
        names[i] = project['name']
        name, desc, detail, category = (escape(project[key]) for key in
                                        ('name', 'description', 'details', 'category'))
        if project.get('image'):
            style = "app-screen" if i == 5 else "project-image"
            image = f'<img class="{style}" src="/assets/{escape(project["image"])}" alt="{name}" decoding="async">'
            visual = f'<button class="visual" data-big="{i}" aria-label="Ampliar imagem de {name}">{image}<b>⤢</b></button>'
        else:
            icon = T / f'icon{i}.svg'
            visual = '<div class="symbol" aria-hidden="true">' + (icon.read_text() if icon.exists() else '') + '</div>'
            image = '<div class="tile-placeholder" aria-hidden="true">' + (icon.read_text() if icon.exists() else '') + '</div>'
        tiles.append(f'<a class="tile" href="/portfolio/?ver={i}">{image}<div>'
                     f'<span class="index">{escape(project.get("label", project["category"]))}</span>'
                     f'<h3>{name} ↗︎</h3><p>{desc}</p></div></a>')
        href, label = f'/contato/?p={i}', 'Quero um projeto semelhante'
        if i == 8:
            href, label = '/recursos-premium/metodo-vdi/', 'Conhecer o Método VDI'
        if project.get('url'):
            href, label = escape(project['url']), 'Conhecer projeto'
        cards.append(f'<article id="work{i}" class="work" data-category="{category}">{visual}'
                     f'<div><span class="index">{category.upper()}</span><h3>{name}</h3><p>{desc}</p>'
                     '<details class="extra"><summary><span>Ver detalhes</span><span>Fechar detalhes</span></summary>'
                     f'<p>{detail}</p><a class="link" href="{href}">{label} ↗︎</a></details></div></article>')
    channels = ''.join(contacts) or '<p class="note">Baixe ou copie seu briefing. Nenhuma mensagem será enviada automaticamente.</p>'
    for slug in ('', 'portfolio', 'contato'):
        template = Template((T / ((slug or 'home') + '.html')).read_text())
        pages[slug]['body'] = template.substitute(cards=''.join(cards), count=len(cards),
                                                  tiles=''.join(tiles), channels=channels)
    return escape(json.dumps(names, ensure_ascii=False))
