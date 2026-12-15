# Gera as páginas de solução do site (uma por busca que queremos ganhar no Google),
# o sitemap.xml e o robots.txt. Rodar na raiz do repositório:  python3 _fonte/gerar_paginas.py
# A pasta _fonte/ não é publicada pelo GitHub Pages.
import json, html, os, datetime

SITE = 'https://p2log.com.br'
WA = '5562981189378'
WA_MSG = 'Ol%C3%A1%21%20Vim%20pelo%20site%20da%20P2%20LOG%20e%20quero%20conhecer%20o%20sistema%20para%20a%20minha%20empresa.'
WA_URL = f'https://wa.me/{WA}?text={WA_MSG}'
HOJE = datetime.date.today().isoformat()

EMPRESA = {
    '@type': 'Organization', '@id': SITE + '/#empresa', 'name': 'P2 LOG Soluções',
    'legalName': 'P2 LOG Soluções LTDA', 'url': SITE + '/', 'logo': SITE + '/img/logo-p2log.png',
    'email': 'contato@p2log.com.br', 'telephone': '+55-62-98118-9378', 'taxID': '64.582.888/0001-09',
    'address': {'@type': 'PostalAddress', 'addressLocality': 'Rio Verde', 'addressRegion': 'GO', 'addressCountry': 'BR'},
    'areaServed': 'BR',
}

PAGINAS = [
  {
    'slug': 'sistema-para-transportadora',
    'menu': 'Sistema para transportadora',
    'title': 'Sistema para transportadora (TMS) com IA | P2 LOG',
    'desc': 'Sistema de gestão para transportadora: fretes, análise de risco, CT-e e MDF-e conferidos, rastreamento, financeiro e frota num só lugar, com IA e WhatsApp. Automatizado, sem planilha paralela.',
    'eyebrow': 'Sistema para transportadora',
    'h1': 'Sistema para transportadora que <em>trabalha sozinho.</em>',
    'intro': 'O frete entra uma vez e anda pelos setores com dono, prazo e histórico. O sistema confere risco, valores e documentos antes de emitir, acompanha a viagem pelo rastreador e avisa quem precisa agir. Sem planilha paralela e sem caça ao erro no fim do mês.',
    'blocos': [
      ('Gestão de fretes', 'Do pedido do cliente à entrega: cada frete com etapa, responsável e tempo em cada setor. Quem está parado aparece na hora.'),
      ('Análise de risco integrada', 'O resultado da gerenciadora de risco entra no frete. Aprovou, ele segue sozinho para a próxima etapa.'),
      ('CT-e e MDF-e conferidos', 'Antes de emitir, o sistema confere risco, valores combinados e piso mínimo da ANTT. Manifesto esquecido vira alerta.'),
      ('Rastreamento e mapa', 'Posição do rastreador no mapa, rota, pedágio e previsão. O embarcador acompanha a carga dele por um portal próprio.'),
      ('Financeiro ligado ao frete', 'Frete feito vira valor a receber e a pagar sem redigitar. Nenhum serviço fica sem fatura.'),
      ('IA e WhatsApp', 'Pergunte em português quantos fretes estão parados ou quanto entra na semana. O resumo do dia chega cedo no WhatsApp do gestor.'),
    ],
    'faq': [
      ('O que é um sistema para transportadora (TMS)?', 'É o sistema que organiza a operação de transporte: fretes, contratação de motoristas e agregados, documentos fiscais (CT-e e MDF-e), rastreamento, cobrança e pagamento. A P2 LOG junta tudo isso com frota, financeiro e painéis numa base só.'),
      ('O sistema da P2 LOG trabalha com planilhas?', 'Não. Os dados entram uma vez no sistema e são atualizados de forma automática por integrações com o ERP, o rastreador, a gerenciadora de risco e a SEFAZ. Planilhas só são usadas uma vez, na implantação, para trazer os cadastros que a empresa já tem.'),
      ('Serve para transportadora pequena?', 'Sim. A empresa liga só os módulos de que precisa e acrescenta os outros quando fizer sentido, sem nova implantação.'),
      ('Preciso trocar o ERP que já uso?', 'Não necessariamente. O sistema conversa com o ERP, o rastreador, a SEFAZ e a ANTT sem trocar o que já funciona.'),
    ],
  },
  {
    'slug': 'gestao-de-frota',
    'menu': 'Gestão de frota',
    'title': 'Sistema de gestão de frota de caminhões | P2 LOG',
    'desc': 'Gestão de frota de caminhões: manutenção preventiva com aviso, ordem de serviço, pneus, documentos, despesas e custo por km de cada veículo. Automatizado, no computador e no celular.',
    'eyebrow': 'Gestão de frota',
    'h1': 'Gestão de frota com o <em>custo real</em> de cada caminhão.',
    'intro': 'Manutenção no prazo, despesas por placa e custo por quilômetro calculado sozinho. O sistema avisa antes de vencer a revisão, o documento ou o pneu, e mostra quanto cada caminhão custa e quanto ele dá de resultado.',
    'blocos': [
      ('Manutenção preventiva com aviso', 'Revisão, óleo, filtros, pneus e freios controlados por km e por data. O aviso chega antes do vencimento, não depois da quebra.'),
      ('Ordem de serviço', 'Abertura da OS, orçamento da oficina aprovado pelo celular e histórico completo por placa.'),
      ('Despesas por caminhão', 'Manutenção, peças, abastecimento, pedágio e multas somados por veículo. Sem planilha de despesas no fim do mês.'),
      ('Custo por km e resultado', 'O sistema cruza despesas com os fretes rodados e mostra custo por km e resultado de cada caminhão.'),
      ('Documentos em dia', 'CRLV, tacógrafo, seguros e licenças com vencimento controlado e aviso automático.'),
      ('Oficina e peças ligadas', 'A peça usada na OS dá baixa no estoque e o custo entra direto na conta do caminhão.'),
    ],
    'faq': [
      ('O que um sistema de gestão de frota controla?', 'Manutenção preventiva e corretiva, ordens de serviço, pneus, documentos, abastecimento e todas as despesas de cada veículo, com custo por km e resultado por caminhão.'),
      ('Serve para frota própria de empresa que não é transportadora?', 'Sim. Agro, indústria e comércio com caminhões próprios usam o módulo de frota sozinho ou junto com os outros.'),
      ('O motorista lança alguma coisa?', 'Sim, pelo app gratuito P2 Driver: abastecimento, despesas de viagem e fotos de comprovantes, que entram no sistema depois de conferidos.'),
    ],
  },
  {
    'slug': 'controle-de-abastecimento',
    'menu': 'Controle de abastecimento',
    'title': 'Controle de abastecimento de caminhões e média de consumo | P2 LOG',
    'desc': 'Controle de abastecimento de frota: motorista lança pelo app com foto do cupom, o sistema calcula km por litro e custo por km de cada caminhão e avisa quando o consumo foge do normal.',
    'eyebrow': 'Controle de abastecimento',
    'h1': 'Controle de abastecimento <em>sem planilha.</em>',
    'intro': 'O motorista lança o abastecimento pelo celular, com a foto do cupom. O sistema confere, soma por veículo e calcula a média de consumo e o custo por quilômetro de cada caminhão, sozinho.',
    'blocos': [
      ('Lançamento pelo motorista', 'No app P2 Driver: litros, valor, posto e hodômetro, com a foto do cupom. A IA lê a foto e preenche, o motorista só confere.'),
      ('Média de consumo por caminhão', 'Km por litro calculado a cada abastecimento, por placa, por motorista e por período.'),
      ('Alerta de consumo fora do normal', 'Média caiu ou o valor do litro passou do combinado? O gestor recebe o aviso para conferir.'),
      ('Custo por km', 'O combustível entra na conta do caminhão junto com manutenção, pedágio e peças.'),
      ('Ligado à viagem', 'Cada abastecimento fica ligado ao frete em que foi feito, para saber o resultado real da viagem.'),
      ('Conferência no financeiro', 'O que foi abastecido aparece no contas a pagar, pronto para conferir com a fatura do posto.'),
    ],
    'faq': [
      ('Como funciona o controle de abastecimento da P2 LOG?', 'O motorista registra o abastecimento no app com a foto do cupom, o sistema confere e calcula automaticamente a média de km por litro e o custo por km de cada caminhão.'),
      ('Preciso de planilha para acompanhar o consumo?', 'Não. Média, custo e alertas são calculados pelo sistema a cada lançamento.'),
      ('O motorista paga pelo app?', 'Não. O app do motorista P2 Driver é gratuito.'),
    ],
  },
  {
    'slug': 'contas-a-pagar-e-receber',
    'menu': 'Contas a pagar e receber',
    'title': 'Contas a pagar e receber para transportadora | P2 LOG',
    'desc': 'Financeiro para transportadora: contas a pagar e a receber ligadas ao frete, cobrança do dia, conciliação bancária, despesas por caminhão, alertas fiscais e DRE do mês. Automatizado e com IA.',
    'eyebrow': 'Financeiro da transportadora',
    'h1': 'Contas a pagar e receber <em>ligadas ao frete.</em>',
    'intro': 'O frete feito vira valor a receber do cliente e a pagar ao motorista sem ninguém redigitar. O sistema mostra o que vence hoje, quem cobrar, o que foi pago e o resultado do mês, e encontra sozinho o serviço que ficou sem fatura.',
    'blocos': [
      ('Contas a receber', 'Faturas por cliente com vencimento, cobranças do dia e atrasados separados por faixa.'),
      ('Contas a pagar', 'Fretes de motoristas e agregados, fornecedores, oficina, peças e combustível num só lugar, com aprovação.'),
      ('Conciliação bancária', 'O extrato do banco é cruzado com o que estava previsto. Diferença aparece na hora.'),
      ('Controle de despesas', 'Cada despesa ligada ao caminhão, à viagem ou ao setor. Foto do recibo vira lançamento depois de conferida.'),
      ('Alertas fiscais', 'Manifesto esquecido, cobrança acima do combinado e documento com valor diferente da carta frete.'),
      ('DRE e resultado', 'Resultado do mês e margem por frete, por cliente e por caminhão, sem montar relatório.'),
    ],
    'faq': [
      ('O financeiro da P2 LOG é automático?', 'Sim. Os valores vêm do frete, dos documentos emitidos e das integrações com o ERP e o banco. A equipe confere e aprova, sem redigitar.'),
      ('Dá para controlar despesas por caminhão?', 'Sim. Combustível, manutenção, peças, pedágio e outras despesas ficam ligados à placa e à viagem.'),
      ('Funciona junto com o ERP que já tenho?', 'Sim. O sistema lê e envia dados ao ERP pelas integrações, sem trocar o que já funciona.'),
    ],
  },
  {
    'slug': 'app-do-motorista',
    'menu': 'App do motorista',
    'title': 'App do motorista de caminhão gratuito: P2 Driver | P2 LOG',
    'desc': 'P2 Driver: app gratuito para o motorista de caminhão. Cadastro com foto da CNH, cargas perto de você, viagem, documentos, abastecimento e conversa com a transportadora fora do WhatsApp.',
    'eyebrow': 'P2 Driver',
    'h1': 'O app do motorista, <em>gratuito.</em>',
    'intro': 'Um login só para trabalhar com várias transportadoras. O motorista se cadastra com a foto da CNH, encontra cargas perto dele, acompanha a viagem, envia documentos e fala com a transportadora com tudo registrado.',
    'blocos': [
      ('Cadastro com foto', 'Foto da CNH e do documento do veículo: o app lê e preenche, o motorista só confirma.'),
      ('Cargas por perto', 'Fretes no raio que o motorista escolher, das transportadoras com que ele trabalha.'),
      ('Viagem e documentos', 'Carregamento, entrega, fotos da nota e do canhoto direto pelo celular.'),
      ('Abastecimento e despesas', 'Lançados na hora, com foto do cupom, para a transportadora e para o controle do próprio motorista.'),
      ('Conversa registrada', 'Mensagens com a transportadora fora do WhatsApp, com histórico.'),
      ('Privacidade entre empresas', 'Cada transportadora vê só as viagens que são dela.'),
    ],
    'faq': [
      ('Quanto custa o app P2 Driver?', 'Para o motorista é gratuito.'),
      ('Posso usar com mais de uma transportadora?', 'Sim. É um login só, e cada transportadora vê apenas as viagens feitas com ela.'),
    ],
  },
]

CSS = open(os.path.join(os.path.dirname(__file__), 'pagina.css'), encoding='utf-8').read()

def jsonld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False) + '</script>'

def pagina(p):
    url = f"{SITE}/{p['slug']}/"
    blocos = ''.join(f'<div class="bloco"><h3>{html.escape(t)}</h3><p>{html.escape(d)}</p></div>' for t, d in p['blocos'])
    faq = ''.join(f'<details><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>' for q, a in p['faq'])
    outras = ''.join(f'<li><a href="/{o["slug"]}/">{o["menu"]}</a></li>' for o in PAGINAS if o is not p)
    atual = ' aria-current="page"'
    menu = ''.join(f'<li><a href="/{o["slug"]}/"{atual if o is p else ""}>{o["menu"]}</a></li>' for o in PAGINAS)
    dados = [
        {'@context': 'https://schema.org', '@type': 'WebPage', 'url': url, 'name': p['title'], 'description': p['desc'], 'inLanguage': 'pt-BR',
         'isPartOf': {'@type': 'WebSite', 'url': SITE + '/', 'name': 'P2 LOG Soluções'}, 'publisher': {'@id': SITE + '/#empresa'},
         'about': {'@type': 'SoftwareApplication', 'name': 'P2 LOG ' + p['menu'], 'applicationCategory': 'BusinessApplication',
                   'operatingSystem': 'Web, Android, iOS', 'provider': {'@id': SITE + '/#empresa'}}},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': SITE + '/'},
            {'@type': 'ListItem', 'position': 2, 'name': p['menu'], 'item': url}]},
        {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
            {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in p['faq']]},
        dict(EMPRESA, **{'@context': 'https://schema.org'}),
    ]
    return f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{html.escape(p['title'])}</title>
<meta name="description" content="{html.escape(p['desc'])}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="P2 LOG Soluções">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{html.escape(p['title'])}">
<meta property="og:description" content="{html.escape(p['desc'])}">
<meta property="og:image" content="{SITE}/img/og-p2log.jpg">
<meta name="theme-color" content="#0E2A2F">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>{CSS}</style>
{''.join(jsonld(d) for d in dados)}
</head>
<body>
<header class="topo">
  <div class="wrap">
    <a href="/" class="logo" aria-label="P2 LOG, página inicial"><b>P<span>2</span> LOG</b><i></i><small>Soluções em Logística</small></a>
    <a href="{WA_URL}" target="_blank" rel="noopener" class="btn btn-lima btn-sm">Agendar demonstração</a>
  </div>
  <nav class="solucoes wrap" aria-label="Soluções"><ul><li><a href="/">Início</a></li>{menu}</ul></nav>
</header>
<main>
  <section class="abre">
    <div class="wrap">
      <p class="trilha"><a href="/">Início</a> / {p['menu']}</p>
      <div class="eyebrow">{p['eyebrow']}</div>
      <h1>{p['h1']}</h1>
      <p class="lead">{html.escape(p['intro'])}</p>
      <div class="acoes"><a href="{WA_URL}" target="_blank" rel="noopener" class="btn btn-lima">Agendar uma demonstração</a><a href="/#modulos" class="btn btn-linha">Ver todos os módulos</a></div>
    </div>
  </section>
  <section class="claro">
    <div class="wrap">
      <h2>O que o sistema <em>faz por você</em></h2>
      <div class="blocos">{blocos}</div>
      <p class="nota">Tudo na mesma base dos outros módulos da P2 LOG, com um login só, no computador e no celular. A implantação traz os cadastros que a empresa já tem; depois disso o dia a dia é no sistema, sem planilha paralela.</p>
    </div>
  </section>
  <section>
    <div class="wrap estreito">
      <h2>Perguntas <em>frequentes</em></h2>
      <div class="faq">{faq}</div>
    </div>
  </section>
  <section class="cta">
    <div class="wrap">
      <h2>Quer ver funcionando na <em>sua empresa?</em></h2>
      <p class="lead">Conte como é a sua operação hoje. A gente mostra o sistema com o seu caso.</p>
      <a href="{WA_URL}" target="_blank" rel="noopener" class="btn btn-lima">Falar no WhatsApp</a>
    </div>
  </section>
</main>
<footer>
  <div class="wrap">
    <div class="rodape">
      <div><a href="/" class="logo"><b>P<span>2</span> LOG</b><i></i><small>Soluções em Logística</small></a>
        <p>Sistema de gestão com IA para transportadoras, frotas, oficinas, lojas de peças e motoristas.</p></div>
      <div><h4>Outras soluções</h4><ul>{outras}</ul></div>
      <div><h4>Contato</h4><ul><li><a href="https://wa.me/{WA}" target="_blank" rel="noopener">WhatsApp (62) 9 8118-9378</a></li><li><a href="mailto:contato@p2log.com.br">contato@p2log.com.br</a></li><li>Rio Verde · GO</li></ul></div>
    </div>
    <div class="base">© 2026 P2 LOG Soluções LTDA · CNPJ 64.582.888/0001-09</div>
  </div>
</footer>
<a href="{WA_URL}" target="_blank" rel="noopener" class="wa-float" aria-label="Falar no WhatsApp"><svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4z"/></svg></a>
</body>
</html>
'''

for p in PAGINAS:
    os.makedirs(p['slug'], exist_ok=True)
    with open(os.path.join(p['slug'], 'index.html'), 'w', encoding='utf-8') as f:
        f.write(pagina(p))

# sitemap e robots. As páginas de privacidade entram aqui quando estiverem publicadas.
urls = [('/', '1.0')] + [(f"/{p['slug']}/", '0.8') for p in PAGINAS]
for extra in ('privacidade', 'exclusao-de-dados'):
    if os.path.exists(os.path.join(extra, 'index.html')):
        urls.append((f'/{extra}/', '0.2'))
with open('sitemap.xml', 'w', encoding='utf-8') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for u, pr in urls:
        f.write(f'  <url><loc>{SITE}{u}</loc><lastmod>{HOJE}</lastmod><priority>{pr}</priority></url>\n')
    f.write('</urlset>\n')
with open('robots.txt', 'w', encoding='utf-8') as f:
    f.write(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
print('ok', len(PAGINAS), 'páginas,', len(urls), 'urls no sitemap')
