"""Camada editorial Slim: mantém o original em disclosures, sem alterar os metadados."""
import re
from html import escape


def fold(title, content):
    return '<details class="disclosure"><summary>'+title+'</summary><div class="disclosure-body">'+content+'</div></details>'


def refine(pages, config):
    # Encurtar somente as peças editoriais, preservar texto original em contexto adicional.
    heads={
      'institucional':('Quem somos','Tecnologia, educação e mentoria para transformar necessidades em projetos digitais.'),
      'produtos':('Soluções digitais','Aprenda, desenvolva um projeto ou organize seu negócio.'),
      'metodo-vdi':('Método VDI','Nosso treinamento em desenvolvimento digital, comercializado na Hotmart.'),
      'tecnologia':('Desenvolvimento digital','Sites, temas, sistemas e aplicativos para resolver necessidades reais.'),
      'portfolio':('Portfólio de projetos','Conheça nossas iniciativas e seus estágios de desenvolvimento.'),
      'depoimentos':('Depoimentos','Experiências reais, identificadas por produto e publicadas com autorização.'),
      'parcerias':('Parcerias','Colabore em projetos de tecnologia, educação e negócios digitais.'),
      'conteudos':('Conteúdos práticos','Três guias para decidir antes de investir.'),
      'perguntas-frequentes':('Perguntas frequentes','Informações sobre nossos produtos, serviços e condições.'),
      'contato':('Vamos conversar?','Conte o que você precisa resolver e qual resultado deseja alcançar.'),
      'area-do-aluno':('Área do aluno','Acesse seu treinamento Método VDI pela Hotmart.'),
      '404':('Página não encontrada','O endereço pode ter mudado. Volte ao início ou explore nossas soluções.')}
    short_titles={
      'Uma marca. Diferentes caminhos para evoluir.':'Escolha sua solução',
      'Método VDI: aprenda com direção, avance com propósito.':'Método VDI',
      'Tecnologia que nasce de necessidades reais.':'Nossos projetos',
      'Decida com mais segurança.':'Perguntas frequentes',
      'O próximo passo começa com clareza.':'Pronto para avançar?',
      'Tecnologia com visão de negócio.':'Quem somos',
      'Construir antes de prometer.':'Nossa história',
      'O que orienta nossas escolhas.':'Missão, visão e valores',
      'Você não precisa dominar tudo para dar o próximo passo.':'Aprenda e aplique',
      'Para quem busca aprender e aplicar.':'Conhecimento em prática',
      'O que você precisa saber.':'Antes de contratar',
      'Conte o que está impedindo seu projeto de avançar.':'Conte sobre seu projeto',
      'Tem um problema parecido?':'Tem um projeto em mente?',
      'O que consideramos uma prova social responsável.':'Nossa política de depoimentos',
      'Qual é seu objetivo?':'Seu briefing',
      'Entenda o que entregamos.':'Nossas soluções',
    }
    text_map={
      'Treinamento para quem busca desenvolver competências digitais e avançar com orientação, método e aplicação prática.':'Desenvolva competências digitais com método e orientação.',
      'Sites, temas, plataformas e ferramentas para simplificar processos, melhorar a experiência e apoiar a evolução do negócio.':'Sites, temas e sistemas para simplificar processos e melhorar a experiência.',
      'Orientação em desenvolvimento digital e avaliação de modelos de renda extra, com foco em decisões conscientes e execução.':'Mentoria digital e avaliação de oportunidades de renda extra.',
      'Conte o que você quer construir ou aprender. Organize seu objetivo e identifique o caminho mais adequado.':'Organize sua necessidade e descubra o próximo passo.',
      'Código Lucrativo reúne desenvolvimento de temas, plataformas, soluções digitais, educação e mentoria. O trabalho conta com Marcelo R. Souza, desenvolvedor e mentor em desenvolvimento digital.':'Desenvolvimento, educação e mentoria com Marcelo R. Souza.',
    }
    for slug,p in pages.items():
        body=p['body']; archive=[]
        def preserve(t):
            if t and t not in archive:archive.append(t)
        if slug in heads:
            preserve(p['head']);preserve(p['intro']);p['head'],p['intro']=heads[slug]
        if slug=='':
            old='Seu próximo passo no digital <span>não precisa começar do zero.</span>'
            preserve('Seu próximo passo no digital não precisa começar do zero.')
            body=body.replace(old,'Transforme ideias em <span>soluções digitais.</span>')
            old='Está cansado de informações soltas, ferramentas complicadas e projetos que nunca saem do papel? A Código Lucrativo reúne conhecimento, desenvolvimento de soluções digitais e orientação para transformar intenção em um plano de ação.'
            preserve(old);body=body.replace(old,'Projetos parados ou sem direção? Aprenda com o Método VDI, desenvolva soluções digitais e avalie oportunidades com orientação.')
            # A imagem e suas legendas são preservadas; a faixa repete os três serviços.
            m=re.search(r'<div class="strip">.*?</div></div>',body,re.S)
            if m:
                preserve(re.sub('<[^>]+>',' ',m.group()).strip());body=body[:m.start()]+body[m.end():]
        def compress_section(m):
            sec=m.group();
            # Recolher blocos que repetem uma oferta ou explicam detalhes complementares.
            targets={
              '':['O custo de continuar tentando sozinho.','Decida com mais segurança.'],
              'produtos':['Menos dispersão. Mais foco.'],
              'tecnologia':['Do problema ao projeto.'],
              'depoimentos':['O que consideramos uma prova social responsável.'],
            }
            for title in targets.get(slug,[]):
                if '<h2>'+title+'</h2>' in sec:
                    inner=re.sub(r'^<section[^>]*><div class="shell">|</div></section>$','',sec)
                    label={'O custo de continuar tentando sozinho.':'O que está impedindo seu avanço?', 'Decida com mais segurança.':'Dúvidas frequentes', 'Menos dispersão. Mais foco.':'Como escolher sua solução', 'Do problema ao projeto.':'Como desenvolvemos seu projeto', 'O que consideramos uma prova social responsável.':'Como verificamos os depoimentos'}[title]
                    return '<section class="section compact-section"><div class="shell">'+fold(label,inner)+'</div></section>'
            # Sem depoimentos autorizados: não mostrar uma vitrine vazia na home e na oferta.
            if slug in ('','metodo-vdi') and not any(t.get('approved') and t.get('quote') and t.get('name') and t.get('product') for t in config['testimonials']) and 'MÉTODO VDI / EXPERIÊNCIAS' in sec:
                inner=re.sub(r'^<section[^>]*><div class="shell">|</div></section>$','',sec)
                return '<section class="section compact-section"><div class="shell">'+fold('Experiências dos alunos do Método VDI',inner)+'</div></section>'
            return sec
        body=re.sub(r'<section class="section[^>]*>.*?</section>',compress_section,body,flags=re.S)
        for old,new in short_titles.items():
            # Preserve original copy for each shortened headline.
            for tag in ('h2','h3'):
                target=f'<{tag}>{old}</{tag}>'
                if target in body:preserve(old);body=body.replace(target,f'<{tag}>{new}</{tag}>')
        for old,new in text_map.items():
            if old in body:preserve(old);body=body.replace(old,new)
        # Section descriptions that only restate the cards; commercial limitations remain visible.
        redundant=[
           'Escolha a frente que atende seu momento, sem precisar contratar o que não faz sentido para você.',
           'A confiança é construída com transparência — não com promessas ou depoimentos genéricos.',
        ]
        for old in redundant:
            if '<p>'+old+'</p>' in body:preserve(old);body=body.replace('<p>'+old+'</p>','')
        if archive:
            body+='<section class="section compact-section supplementary"><div class="shell">'+fold('Contexto adicional', ''.join('<p>'+escape(t)+'</p>' for t in archive))+'</div></section>'
        p['body']=body
