"""Assemble src/ en un seul fichier index.html. Lancer : python3 build.py"""
import base64, pathlib
R = pathlib.Path(__file__).parent
S = R / 'src'
lire = lambda f: (S / f).read_text(encoding='utf8')
police = lambda f: base64.b64encode((S / 'polices' / f).read_bytes()).decode()
FONTS = (
    "@font-face{font-family:'Anybody';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:100 900;font-stretch:50%% 150%%;font-display:swap}"
    "@font-face{font-family:'Atkinson Hyperlegible Next';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:200 800;font-display:swap}"
) % (police('anybody-latin-standard-normal.woff2'), police('atkinson-hyperlegible-next-latin-wght-normal.woff2'))
js = 'const GEO=' + lire('geo.json') + ';\n' + ''.join(lire(f) for f in ('data.js', 'scenes.js', 'articles.js', 'map.js', 'app.js'))
html = lire('index.src.html').replace('/*FONTS*/', FONTS).replace('/*CSS*/', lire('style.css')).replace('/*JS*/', js)
(R / 'index.html').write_text(html, encoding='utf8')
print('index.html :', len(html) // 1024, 'Ko')
