"""Assemble src/ en index.html. Lancer : python3 build.py
Avec un chemin en argument, produit aussi un aperçu autonome (tout dans un fichier)."""
import base64, json, pathlib, sys
R = pathlib.Path(__file__).parent
S = R / 'src'
lire = lambda f: (S / f).read_text(encoding='utf8')
uri = lambda p, t: f'data:{t};base64,' + base64.b64encode((R / p).read_bytes()).decode()
HORS = ('carte', 'volcan', 'fumee')
photos = sorted(p.stem for p in (R / 'photos').glob('*.webp') if not p.stem.endswith('-m') and p.stem not in HORS)

def page(seul):
    lien = uri if seul else (lambda p, t: p)
    ph = lambda n: lien(f'photos/{n}.webp', 'image/webp')
    fonts = "@font-face{font-family:'Hanken Grotesk';src:url(%s) format('woff2');font-weight:100 900;font-display:swap}" % lien('src/polices/hanken-grotesk.woff2', 'font/woff2')
    src = {k: [ph(k), ph(k + '-m')] for k in photos}
    js = 'const SEUL=%s,CARTE=%s,SRC=%s;\n' % (json.dumps(seul), json.dumps(ph('carte-m')), json.dumps(src)) + '\n'.join(lire(f) for f in ('data.js', 'photos.js', 'carte.js', 'articles.js', 'app.js'))
    r = {'/*FAVICON*/': lien('favicon.svg', 'image/svg+xml'), '/*VOLCAN-M*/': ph('volcan-m'), '/*VOLCAN*/': ph('volcan'),
         '/*CARTE*/': ph('carte-m'), '/*CARTE-SET*/': '' if seul else 'photos/carte-m.webp 1240w, photos/carte.webp 2496w',
         '/*FONTS*/': fonts, '/*CSS*/': lire('style.css').replace('/*FUMEE*/', ph('fumee')), '/*JS*/': js}
    h = lire('index.src.html')
    for a, b in r.items():
        h = h.replace(a, b)
    return h

(R / 'index.html').write_text(page(False), encoding='utf8')
if len(sys.argv) > 1:
    pathlib.Path(sys.argv[1]).write_text(page(True), encoding='utf8')
print('ok')
