# Tira o agendamento de TUDO que ainda ia sair no canal Valerio Explica e deixa PRIVADO. Não apaga nada.
# Patrick pediu em 01/01/2027: "Não deixa nada agendado!" (pausa de 10 dias; os vídeos voltam depois).
import json, os, sys, urllib.request
sys.path.insert(0, os.path.dirname(__file__))
import youtube
CERTO = "UCpt3lpOipp-lWumvdIUD9jg"
tk = youtube.token()
H = {"Authorization": f"Bearer {tk}", "Content-Type": "application/json"}
def get(u):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=30))
ch = get("https://www.googleapis.com/youtube/v3/channels?part=id,contentDetails&mine=true")["items"][0]
if ch["id"] != CERTO:
    sys.exit("ERRO: o token não é do canal Valerio Explica; não mexi em nada.")
up = ch["contentDetails"]["relatedPlaylists"]["uploads"]
ids, tok = [], ""
while True:
    r = get(f"https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId={up}&pageToken={tok}")
    ids += [i["contentDetails"]["videoId"] for i in r["items"]]
    tok = r.get("nextPageToken")
    if not tok:
        break
agendados = []
for k in range(0, len(ids), 50):
    r = get("https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=" + ",".join(ids[k:k + 50]))
    agendados += [it for it in r["items"] if it["status"].get("publishAt")]
print(len(ids), "vídeos no canal;", len(agendados), "agendados")
for it in agendados:
    if it["snippet"]["channelId"] != CERTO:
        continue
    body = json.dumps({"id": it["id"], "status": {"privacyStatus": "private", "publishAt": None, "selfDeclaredMadeForKids": False}}).encode()
    out = json.load(urllib.request.urlopen(urllib.request.Request(
        "https://www.googleapis.com/youtube/v3/videos?part=status", data=body, headers=H, method="PUT"), timeout=30))
    print(it["id"], it["status"]["publishAt"], it["snippet"]["title"][:60], "->", out["status"]["privacyStatus"], out["status"].get("publishAt", "sem agendamento"))
# confere de novo
sobra = []
for k in range(0, len(ids), 50):
    r = get("https://www.googleapis.com/youtube/v3/videos?part=status&id=" + ",".join(ids[k:k + 50]))
    sobra += [it["id"] for it in r["items"] if it["status"].get("publishAt")]
print("AINDA AGENDADOS:", sobra or "nenhum")
