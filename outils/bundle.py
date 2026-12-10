import base64, sys
src, out = sys.argv[1], sys.argv[2]
import os
P = os.environ.get('PKGS', 'pkgs').rstrip('/') + '/'
h = open(src, encoding='utf8').read()
def rep(o, n):
    global h
    assert h.count(o) == 1, o[:80]
    h = h.replace(o, n)
# fonts: embedded (SIL OFL 1.1), latin subset
fonts = [('Barlow', 400, 'x_fontsource-barlow-5.3.1/package/files/barlow-latin-400-normal.woff2'),
         ('Barlow', 500, 'x_fontsource-barlow-5.3.1/package/files/barlow-latin-500-normal.woff2'),
         ('Barlow', 600, 'x_fontsource-barlow-5.3.1/package/files/barlow-latin-600-normal.woff2'),
         ('Barlow Condensed', 500, 'x_fontsource-barlow-condensed-5.3.1/package/files/barlow-condensed-latin-500-normal.woff2'),
         ('Barlow Condensed', 600, 'x_fontsource-barlow-condensed-5.3.1/package/files/barlow-condensed-latin-600-normal.woff2'),
         ('IBM Plex Mono', 400, 'x_fontsource-ibm-plex-mono-5.3.2/package/files/ibm-plex-mono-latin-400-normal.woff2'),
         ('IBM Plex Mono', 500, 'x_fontsource-ibm-plex-mono-5.3.2/package/files/ibm-plex-mono-latin-500-normal.woff2')]
ff = '<style>/* Polices intégrées : Barlow, Barlow Condensed (The Barlow Project Authors) et IBM Plex Mono (IBM Corp.), licence SIL Open Font License 1.1 */\n'
for fam, w, p in fonts:
    b = base64.b64encode(open(P + p, 'rb').read()).decode()
    ff += "@font-face{font-family:'%s';font-style:normal;font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}\n" % (fam, w, b)
ff += '</style>'
rep('<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">', ff)
three = open(P + 'x_three-0.147.0/package/build/three.min.js', encoding='utf8').read()
orb = open(P + 'x_three-0.147.0/package/examples/js/controls/OrbitControls.js', encoding='utf8').read()
assert '</script' not in three and '</script' not in orb
rep('<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js"></script>',
    '<script>/* three.js r147, intégré au fichier (licence MIT, © 2010-2022 three.js authors) */\n' + three + '\n</script>')
rep('<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js"></script>',
    '<script>/* three.js OrbitControls r147 (licence MIT) */\n' + orb + '\n</script>')
if h.startswith('<!doctype html><html><head>'):
    h = '<!doctype html><html lang="fr"><head>' + h[len('<!doctype html><html><head>'):]
open(out, 'w', encoding='utf8').write(h)
print(len(h.encode('utf8')))
