"""Assemble src/ en index.html. Lancer : python3 build.py
Avec un chemin en argument, produit aussi un aperçu autonome (tout dans un fichier)."""
import base64, json, pathlib, sys
R = pathlib.Path(__file__).parent
S = R / 'src'
lire = lambda f: (S / f).read_text(encoding='utf8')
uri = lambda p, t: f'data:{t};base64,' + base64.b64encode((R / p).read_bytes()).decode()
photos = sorted(p.stem for p in (R / 'photos').glob('*.jpg') if not p.stem.endswith('-m'))

def page(seul):
    lien = uri if seul else (lambda p, t: p)
    police = lambda n, f, e: "@font-face{font-family:'%s';src:url(%s) format('woff2');%s;font-display:swap}" % (n, lien('src/polices/' + f, 'font/woff2'), e)
    fonts = police('Archivo', 'archivo.woff2', 'font-weight:100 900;font-stretch:62% 125%') + police('Source Serif 4', 'source-serif.woff2', 'font-weight:200 900')
    src = {k: [uri(f'photos/{k}.jpg', 'image/jpeg')] if seul else [f'photos/{k}.jpg', f'photos/{k}-m.jpg'] for k in photos}
    js = 'const SRC=' + json.dumps(src) + ';\n' + '\n'.join(lire(f) for f in ('data.js', 'photos.js', 'carte.js', 'articles.js', 'app.js'))
    return lire('index.src.html').replace('/*FAVICON*/', lien('favicon.svg', 'image/svg+xml')).replace('/*FONTS*/', fonts).replace('/*CSS*/', lire('style.css')).replace('/*JS*/', js)

(R / 'index.html').write_text(page(False), encoding='utf8')
if len(sys.argv) > 1:
    pathlib.Path(sys.argv[1]).write_text(page(True), encoding='utf8')
print('ok')
