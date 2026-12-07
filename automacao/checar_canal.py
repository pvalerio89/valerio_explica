# Só leitura: confere em qual canal o token atual está e onde caíram os envios recentes.
import json, os, sys, urllib.request
sys.path.insert(0, os.path.dirname(__file__))
import youtube
CERTO = "UCpt3lpOipp-lWumvdIUD9jg"
tk = youtube.token()
def get(u):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"Authorization": f"Bearer {tk}"}), timeout=30))
ch = get("https://www.googleapis.com/youtube/v3/channels?part=id&mine=true")
for c in ch.get("items", []):
    print("TOKEN ->", c["id"], "VALERIO" if c["id"] == CERTO else "OUTRO CANAL")
doc = json.load(open("publicados.json", encoding="utf-8"))["videos"]
ids = []
for pasta, e in doc.items():
    if any(pasta.startswith(f"video-{n}") for n in ("15", "16", "17", "18", "19")):
        for k, v in e.items():
            if isinstance(v, dict) and v.get("id"):
                ids.append((pasta[:8] + " " + k, v["id"]))
r = get("https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=" + ",".join(i for _, i in ids))
achou = {it["id"]: it for it in r.get("items", [])}
for nome, i in ids:
    it = achou.get(i)
    if not it:
        print(nome, i, "NAO VISIVEL COM ESTE TOKEN"); continue
    cid = it["snippet"]["channelId"]
    print(nome, i, cid, "VALERIO" if cid == CERTO else "OUTRO CANAL", it["status"]["privacyStatus"], it["status"].get("publishAt", ""))
