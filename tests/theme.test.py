"""Prove a color-only revision against V1.5, using normalized hashes.
Run python tests/theme.test.py (baseline hashes embedded in the source package).
"""
from pathlib import Path
from hashlib import sha256
import re

ROOT=Path(__file__).resolve().parent.parent
COLORS={
    'espresso':'211816','burgundy':'913B3D','gold':'D6B477','ivory':'F3E9D9',
    'mocha':'302522','secondary':'B9AAA0','border':'5A4034','divider':'49382F',
    'success':'6F9975','error':'C65B55'
}
OLD_COLORS={'cream','espresso','red','gold','white','secondary'}
ALL_COLORS=OLD_COLORS|set(COLORS)
def digest(x):
    return sha256(x.encode() if isinstance(x,str) else x).hexdigest()
def css_structure(css):
    css=css.split('/* V1.6 Dark Luxury — semantic foregrounds')[0]
    css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
    css=re.sub(r'(?m)^[ \t]*--(?:'+'|'.join(ALL_COLORS)+r'):[ \t]*#[0-9a-fA-F]+;[ \t]*$','\n',css)
    css=re.sub(r'(?m)^[ \t]*color-scheme:dark;[ \t]*$','\n',css)
    css=re.sub(r'color-mix\(in srgb,var\(--secondary\) \d+%,transparent\)', 'COLOR',css)
    css=re.sub(r'rgba\(\d+,\d+,\d+,([.\d]+)\)',r'COLOR_ALPHA(\1)',css)
    css=re.sub(r'var\(--(?:'+'|'.join(ALL_COLORS)+r')\)', 'COLOR',css)
    return re.sub(r'\s+','',css)
def script_structure(js):
    # Only the two existing QR SVG fill literals may change, never the path or token.
    return js.replace('#FFFCF7','LIGHT_COLOR').replace('#F3E9D9','LIGHT_COLOR').replace('#261A17','DARK_COLOR').replace('#211816','DARK_COLOR')
def html_structure(html):
    return html.replace('#F5EFE5','THEME_COLOR').replace('#211816','THEME_COLOR').replace('v1.5','VERSION').replace('v1.6','VERSION')
# Values generated from the byte-matched, approved V1.5 Library source.
EXPECTED = {'css': '57dee89682130f9a7ea3bbb5398e9a0013cf58ef85da8343df452aa2d165fcda', 'script': '7d03a6883d0936e53fa32d605230e4c249d48a2e6a322463564b0ae1d14c6853', 'index': '63b57fe71d79d013276534837e2b0f9c3225ba37c41c1e79545b2a2e749b4252', 'assets': {'assets/fonts/dm-sans-400.ttf': '20ccb90498d8ca511bb0be31a74eccd5f29fbe1161852ef72781b703929e98ec', 'assets/fonts/dm-sans-700.ttf': '3764a2ce62fa95596c3315c1a0ca379e7cf827ed397c97fc036925b9b20b74dc', 'assets/fonts/noto-sans-myanmar-400.ttf': '3fe9a4babc12081adc979e0313433e6ec85bb3ad069681c23ee8d8ea8b91332b', 'assets/fonts/noto-sans-myanmar-700.ttf': 'e37e2ef189431020b1eaf4fb8d43252666dc24265d628145fff119613afea174', 'assets/logo.webp': 'd793cb44d41ed39927e1a8b5a8797ad82275f74689314ddbef5f202442f594a8', 'assets/photos/branch.jpg': '42fb5d23bccbe5f0f6a3a5b1eef89f7ba8bf8808432e8665f1f9473d7b3a98ed', 'assets/photos/cafe2.jpg': 'b2d2e74868009bef65942de098968e00fd88e81188b7a1e8f2d4dbb6b3dff87e', 'assets/photos/coffee.jpg': '2ca77a2c45818589f6d549aff252c1496653d23907115890e2a39289b1a058eb', 'assets/photos/hero.jpg': '68df227b0d792e42187f09a76a46b459e8b89d59fa2b288305efbb4137a88780', 'assets/photos/man.jpg': 'f0fd7c75e16ae1e91e6c07e9f068b0883b976e9913e30a8aaa9385c89f18b9d8', 'assets/photos/noodle.jpg': '891d5895e964ea53ef299ec0a8152089f523beab37951e92fd0852f5d2b15b95', 'assets/photos/noodle2.jpg': 'db215fa8c9999caeaba8baba17eb182c11bae7c337e8385f8bfce9aab27b45c6', 'assets/photos/pastry.jpg': 'cfa6c2bddf78909302d8208c3e2451a2a1caaf55b6cd68bf98ab30d88f951fc3', 'assets/photos/rice.jpg': '38dfa92d4dcc243809a587b01e154fcbccc6de8d216eb1f15a477e8c06faadfc', 'assets/photos/tea.jpg': 'b9ba80b47179f8f7911aa94dd62528d7e862ff6608dc74caaac326666de5de6c', 'assets/photos/woman.jpg': '1b3acaefb35067868a851d3668adc67d693283d3842a6cdea24bbde52dabf98a'}}
if __name__=='__main__':
    css=(ROOT/'style.css').read_text()
    assert digest(css_structure(css))==EXPECTED['css'], 'Non-color CSS differs from baseline'
    assert digest(script_structure((ROOT/'script.js').read_text()))==EXPECTED['script'], 'JS markup/behavior differs'
    assert digest(html_structure((ROOT/'index.html').read_text()))==EXPECTED['index'], 'HTML markup differs'
    for name,val in COLORS.items():
        assert re.search(r'--'+name+r':\s*#'+val+r'\s*;',css),name
    assert {x.upper() for x in re.findall(r'#[0-9a-fA-F]{6}\b',css)} == {'#'+v for v in COLORS.values()}
    extra=css.split('/* V1.6 Dark Luxury — semantic foregrounds')[1]
    assert all(prop in {'color','background','fill','stroke'} for prop in re.findall(r'(?<=[{;])\s*([a-z-]+)\s*:',extra))
    for rel,expected in EXPECTED['assets'].items():
        assert digest((ROOT/rel).read_bytes())==expected,rel
    assert {'assets/'+p.relative_to(ROOT/'assets').as_posix() for p in (ROOT/'assets').rglob('*') if p.is_file()}==set(EXPECTED['assets'])
    print('PASS: exact 10-color palette; all original CSS geometry, typography, layout, motion, HTML structure, JS behavior/QR matrix, logo, photo and font bytes preserved.')
