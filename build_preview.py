#!/usr/bin/env python3
# Build a self-contained preview from index.html, style.css, script.js and assets.
from pathlib import Path
import base64, mimetypes, re
root=Path(__file__).resolve().parent
index=(root/'index.html').read_text()
css=(root/'style.css').read_text()
js=(root/'script.js').read_text()
def embedded(path):
    name=path.name
    mimetype={'ttf':'font/ttf','webp':'image/webp','jpg':'image/jpeg'}[name.rsplit('.',1)[1]]
    return 'data:'+mimetype+';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
for p in (root/'assets').rglob('*'):
    if p.is_file():
        rel=p.relative_to(root).as_posix()
        data=embedded(p)
        index=index.replace(rel,data)
        css=css.replace(rel,data)
        js=js.replace(rel,data)
index=index.replace('<link rel="stylesheet" href="style.css">','<style>\n'+css+'</style>')
index=index.replace('<script src="script.js"></script>','<script>\n'+js+'</script>')
target=root/'Moe_Wai_Kyaw_Customer_Mobile_App_V1.6.html'
target.write_text(index)
print(target)
