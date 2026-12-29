"""Embed the fonts: python3 tools/build.py <dir holding @fontsource packages>"""
import base64,pathlib,sys
r=pathlib.Path(__file__).parent.parent;f=pathlib.Path(sys.argv[1]);s=(r/"src/game.html").read_text()
for k,p in {"BUNGEE":"bungee/files/bungee-latin-400-normal.woff2","BC600":"barlow-condensed/files/barlow-condensed-latin-600-normal.woff2","BC800":"barlow-condensed/files/barlow-condensed-latin-800-normal.woff2"}.items():
    s=s.replace(f"@@{k}@@",base64.b64encode((f/p).read_bytes()).decode())
(r/"index.html").write_text(s)
