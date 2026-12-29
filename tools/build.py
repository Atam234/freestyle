"""Embed the fonts: python3 tools/build.py <dir holding @fontsource packages>"""
import base64,json,pathlib,sys
r=pathlib.Path(__file__).parent.parent;f=pathlib.Path(sys.argv[1]);s=(r/"src/game.html").read_text()
for k,p in {"BUNGEE":"bungee/files/bungee-latin-400-normal.woff2","BC600":"barlow-condensed/files/barlow-condensed-latin-600-normal.woff2","BC800":"barlow-condensed/files/barlow-condensed-latin-800-normal.woff2"}.items():
    s=s.replace(f"@@{k}@@",base64.b64encode((f/p).read_bytes()).decode())
sets=[]
for l in (r/"src/rhymes.txt").read_text().splitlines():
    if l and l[0]!="#":
        h,p=l.split("|");e=h.split();sets.append({"end":int(e[0]),**({"r":1} if e[1:] else {}),"p":p.split("/")})
js=(r/"tools/syllables.js").read_text().split("if(typeof module")[0].strip()
s=s.replace("@@SYLLABLES@@",js).replace("@@SETS@@","[\n"+",\n".join(" "+json.dumps(x,ensure_ascii=False) for x in sets)+"\n]")
for o in ("index.html","android/app/src/main/assets/index.html"):
    (r/o).parent.mkdir(parents=True,exist_ok=True);(r/o).write_text(s)
