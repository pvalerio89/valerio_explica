"""Leitura (só leitura) dos números públicos do canal e de canais do mesmo nicho, para a análise do canal."""
# atualizado em 2026-12-30 (se o acesso venceu, lê só números públicos com chave de API)
import json, os, sys, urllib.parse, urllib.request, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from youtube import token, CANAL_CERTO

try:
    T = token()
except SystemExit as e:
    print("aviso:", e, "-> usando chave de API (só números públicos)")
    T = None
CHAVE = os.environ.get("YT_API_KEY") or os.environ.get("GEMINI_API_KEY")
def api(path, **q):
    if T is None:
        if q.get("mine") == "true":
            q.pop("mine"); q["id"] = CANAL_CERTO
        q["key"] = CHAVE
    url = "https://www.googleapis.com/youtube/v3/" + path + "?" + urllib.parse.urlencode(q)
    h = {"Authorization": f"Bearer {T}"} if T else {}
    return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=60))

out = {}
ch = api("channels", part="snippet,statistics,contentDetails,brandingSettings,status", mine="true")["items"][0]
assert ch["id"] == CANAL_CERTO, "canal errado"
out["canal"] = {"id": ch["id"], "titulo": ch["snippet"]["title"], "criado": ch["snippet"]["publishedAt"],
                "stats": ch["statistics"], "descricao": ch["snippet"].get("description", "")[:600],
                "keywords": ch.get("brandingSettings", {}).get("channel", {}).get("keywords", "")}
up = ch["contentDetails"]["relatedPlaylists"]["uploads"]
ids, tok = [], None
while True:
    q = dict(part="contentDetails", playlistId=up, maxResults=50)
    if tok: q["pageToken"] = tok
    r = api("playlistItems", **q)
    ids += [i["contentDetails"]["videoId"] for i in r["items"]]
    tok = r.get("nextPageToken")
    if not tok: break
vids = []
for k in range(0, len(ids), 50):
    for v in api("videos", part="snippet,statistics,contentDetails,status", id=",".join(ids[k:k+50]))["items"]:
        st = v["status"]
        if st.get("privacyStatus") != "public":
            vids.append({"privacidade": st.get("privacyStatus"), "agendado": st.get("publishAt")}); continue
        vids.append({"id": v["id"], "titulo": v["snippet"]["title"], "publicado": v["snippet"]["publishedAt"],
                     "duracao": v["contentDetails"]["duration"], "stats": v["statistics"]})
out["videos"] = vids

# nicho BR
consultas = ["como crescer no youtube", "como monetizar canal no youtube", "canal dark com inteligência artificial",
             "dicas para youtubers iniciantes", "youtube automatizado ia", "como ganhar inscritos no youtube 2026"]
canais = {}
recentes = []
desde = (datetime.datetime.utcnow() - datetime.timedelta(days=120)).strftime("%Y-%m-%dT00:00:00Z")
for c in consultas:
    r = api("search", part="snippet", q=c, type="video", regionCode="BR", relevanceLanguage="pt",
            order="viewCount", publishedAfter=desde, maxResults=25)
    for it in r["items"]:
        canais[it["snippet"]["channelId"]] = it["snippet"]["channelTitle"]
        recentes.append(it["id"]["videoId"])
recentes = list(dict.fromkeys(recentes))
vr = []
for k in range(0, len(recentes), 50):
    for v in api("videos", part="snippet,statistics,contentDetails", id=",".join(recentes[k:k+50]))["items"]:
        vr.append({"canal": v["snippet"]["channelTitle"], "canalId": v["snippet"]["channelId"], "titulo": v["snippet"]["title"],
                   "publicado": v["snippet"]["publishedAt"][:10], "duracao": v["contentDetails"]["duration"],
                   "views": int(v["statistics"].get("viewCount", 0)), "likes": int(v["statistics"].get("likeCount", 0)),
                   "coments": int(v["statistics"].get("commentCount", 0))})
vr.sort(key=lambda x: -x["views"])
out["nicho_videos_top"] = vr[:120]
cl = list(canais)
cs = []
for k in range(0, len(cl), 50):
    for c in api("channels", part="snippet,statistics", id=",".join(cl[k:k+50]))["items"]:
        s = c["statistics"]
        cs.append({"id": c["id"], "nome": c["snippet"]["title"], "pais": c["snippet"].get("country"), "criado": c["snippet"]["publishedAt"][:10],
                   "inscritos": int(s.get("subscriberCount", 0)), "videos": int(s.get("videoCount", 0)), "views": int(s.get("viewCount", 0))})
cs.sort(key=lambda x: -x["inscritos"])
out["nicho_canais"] = cs
os.makedirs("saida", exist_ok=True)
json.dump(out, open("saida/estatisticas.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("OK", len(vids), "videos do canal;", len(vr), "videos do nicho;", len(cs), "canais")
