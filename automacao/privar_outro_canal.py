# Coloca como PRIVADO (sem agendamento) os envios que caíram no outro canal por engano. Não apaga nada.
# Patrick autorizou em 08/12/2026 ("Pode privar os 6").
import json, os, sys, urllib.request
sys.path.insert(0, os.path.dirname(__file__))
import youtube
OUTRO = "UCerGMTooT9vl4yVgW7Ggd3A"
IDS = ["aDMX8zFq0FQ", "R4Ww0uPZlHc", "kOaFIpMHDbg", "_-2OH6EQM4o", "PPbqh2Dt6OU", "zVH1tVoe2yA"]
tk = youtube.token()
H = {"Authorization": f"Bearer {tk}", "Content-Type": "application/json"}
r = json.load(urllib.request.urlopen(urllib.request.Request(
    "https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=" + ",".join(IDS), headers=H), timeout=30))
for it in r.get("items", []):
    if it["snippet"]["channelId"] != OUTRO:
        print(it["id"], "não é do outro canal, pulei"); continue
    body = json.dumps({"id": it["id"], "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": False}}).encode()
    out = json.load(urllib.request.urlopen(urllib.request.Request(
        "https://www.googleapis.com/youtube/v3/videos?part=status", data=body, headers=H, method="PUT"), timeout=30))
    print(it["id"], "->", out["status"]["privacyStatus"], out["status"].get("publishAt", "sem agendamento"))
