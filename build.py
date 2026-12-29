"""Assemble src/ en index.html. Lancer : python3 build.py
Avec un chemin en argument, produit aussi un aperçu autonome (tout dans un fichier)."""
import base64, pathlib, sys
R = pathlib.Path(__file__).parent
S = R / 'src'
lire = lambda f: (S / f).read_text(encoding='utf8')
uri = lambda p, t: f'data:{t};base64,' + base64.b64encode((R / p).read_bytes()).decode()

def page(autonome):
    lien = uri if autonome else (lambda p, t: p)
    fonts = "@font-face{font-family:'Host Grotesk';src:url(%s) format('woff2');font-weight:300 800;font-display:swap}" % lien('src/polices/host-grotesk-latin-wght-normal.woff2', 'font/woff2')
    css = lire('style.css').replace('/*GRAIN*/', 'url(%s)' % uri('relief/grain.png', 'image/png')).replace('/*POSTER*/', lien('relief/secours.jpg', 'image/jpeg'))
    js = "const RELIEF=['%s','%s'];\n" % (lien('relief/haut.png', 'image/png'), lien('relief/coul.jpg', 'image/jpeg'))
    js += '\n'.join(lire(f) for f in ('data.js', 'scenes.js', 'articles.js', 'relief.js', 'carte.js', 'app.js'))
    return lire('index.src.html').replace('/*FAVICON*/', lien('favicon.svg', 'image/svg+xml')).replace('/*FONTS*/', fonts).replace('/*CSS*/', css).replace('/*JS*/', js)

(R / 'index.html').write_text(page(False), encoding='utf8')
if len(sys.argv) > 1:
    pathlib.Path(sys.argv[1]).write_text(page(True), encoding='utf8')
print('ok')
