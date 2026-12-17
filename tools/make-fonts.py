# python3 tools/make-fonts.py : makes the game's two fonts, small enough for phones, and css/fonts.css.
#   Nunito (English and numbers) and M PLUS Rounded 1c (Japanese): rounded, friendly and easy to read, and the same on
#   every phone and computer. Both are free (SIL Open Font License, css/fonts/OFL-*.txt).
# Japanese comes in two parts for each weight: "core" has every character the game itself shows and always loads;
# "extra" has the rest of the everyday kanji (JIS level 1), and a browser only fetches it when a message from a teacher
# uses one of them. Run this again after adding Japanese text, so new characters go into "core".
# Needs: pip install fonttools brotli. Downloads the fonts from github.com/google/fonts.
import glob, os, subprocess, sys, tempfile, urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'css', 'fonts')
SRC = 'https://raw.githubusercontent.com/google/fonts/main/ofl/'
LATIN = 'U+0020-007E,U+00A0-00FF,U+2010-2027,U+2030-203A,U+2190-2193,U+2212,U+2022'
JP = {500: 'MPLUSRounded1c-Medium.ttf', 800: 'MPLUSRounded1c-ExtraBold.ttf'}  # text up to 650 uses 500, bolder 800

def get(name, into):
    path = os.path.join(into, os.path.basename(name).replace('%5B', '[').replace('%5D', ']'))
    if not os.path.exists(path):
        urllib.request.urlretrieve(SRC + name, path)
    return path

def ranges(chars):
    # "U+3041-3096,U+4E00,..." for a set of characters, joining neighbours
    cps, out, i = sorted(ord(c) for c in chars), [], 0
    while i < len(cps):
        j = i
        while j + 1 < len(cps) and cps[j + 1] == cps[j] + 1:
            j += 1
        out.append('U+%X' % cps[i] if i == j else 'U+%X-%X' % (cps[i], cps[j]))
        i = j + 1
    return ','.join(out)

def subset(src, dest, chars=None, unicodes=None):
    with tempfile.NamedTemporaryFile('w', encoding='utf8', suffix='.txt', delete=False) as f:
        f.write(''.join(chars or ''))
    arg = '--text-file=' + f.name if chars else '--unicodes=' + unicodes
    subprocess.run([sys.executable, '-m', 'fontTools.subset', src, arg, '--flavor=woff2', '--layout-features=*',
                    '--output-file=' + dest], check=True)
    os.unlink(f.name)

def main():
    os.makedirs(OUT, exist_ok=True)
    tmp = os.path.join(tempfile.gettempdir(), 'eigo-fonts')
    os.makedirs(tmp, exist_ok=True)
    # every character the game shows
    used = set()
    for f in glob.glob(os.path.join(ROOT, 'js', '**', '*.js'), recursive=True) + [os.path.join(ROOT, 'index.html')]:
        used |= set(open(f, encoding='utf8').read())
    kana = {chr(i) for i in range(0x3000, 0x3100)} | {chr(i) for i in range(0xFF01, 0xFF9F)}
    core = {c for c in used if 0x2000 < ord(c) < 0x1F000 and not 0x2190 <= ord(c) <= 0x2193 and c not in '\u2212\u2022'} | kana
    level1 = set()
    for hi in range(0x88, 0x99):
        for lo in list(range(0x40, 0x7F)) + list(range(0x80, 0xFD)):
            try:
                c = bytes([hi, lo]).decode('shift_jis')
            except UnicodeDecodeError:
                continue
            if 0x4E00 <= ord(c) <= 0x9FFF:
                level1.add(c)
    extra = level1 - core

    subset(get('nunito/Nunito%5Bwght%5D.ttf', tmp), os.path.join(OUT, 'nunito.woff2'), unicodes=LATIN)
    css = ['/* Made by tools/make-fonts.py. Do not edit by hand. */',
           "@font-face{font-family:'Eigo';src:url(fonts/nunito.woff2) format('woff2');font-weight:200 1000;font-display:swap;unicode-range:%s}" % LATIN]
    for weight, name in JP.items():
        src = get('mplusrounded1c/' + name, tmp)
        span = '100 650' if weight == 500 else '651 1000'
        for part, chars in (('core', core), ('extra', extra)):
            file = 'mplus-%d-%s.woff2' % (weight, part)
            subset(src, os.path.join(OUT, file), chars=chars)
            css.append("@font-face{font-family:'Eigo JP';src:url(fonts/%s) format('woff2');font-weight:%s;font-display:swap;unicode-range:%s}" % (file, span, ranges(chars)))
    open(os.path.join(ROOT, 'css', 'fonts.css'), 'w', encoding='utf8').write('\n'.join(css) + '\n')
    for f in sorted(os.listdir(OUT)):
        print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, 'KB')

main()
