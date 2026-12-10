"""Atualiza a descrição e as palavras-chave do canal (diagnóstico de 10/12/2026)."""
import json, os, sys, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from youtube import token, CANAL_CERTO

DESC = """Um canal de YouTube feito com inteligência artificial, do zero, mostrando tudo: os números reais, o que deu certo, o que deu errado e quanto custa.

Aqui você acompanha o experimento e aprende junto: algoritmo, títulos, thumbnails, Shorts e como usar IA no YouTube sem cara de IA.

Vídeo novo toda terça, quinta e sábado ao meio-dia."""
KW = '"canal com IA" "youtube com ia" "canal feito com ia" "como crescer no youtube" "canal sem aparecer" "monetizar youtube" "algoritmo do youtube" "dicas para youtubers" "canal pequeno" "valerio explica"'

T = token()
H = {"Authorization": f"Bearer {T}", "Content-Type": "application/json"}
URL = "https://www.googleapis.com/youtube/v3/channels?part=brandingSettings"
ch = json.load(urllib.request.urlopen(urllib.request.Request(URL + "&mine=true", headers=H), timeout=60))["items"][0]
assert ch["id"] == CANAL_CERTO, "canal errado"
b = ch["brandingSettings"]
print("ANTES:", json.dumps(b.get("channel", {}), ensure_ascii=False))
b.setdefault("channel", {})["description"] = DESC
b["channel"]["keywords"] = KW
r = urllib.request.urlopen(urllib.request.Request(URL, data=json.dumps({"id": ch["id"], "brandingSettings": b}).encode(),
                                                  headers=H, method="PUT"), timeout=60)
print("DEPOIS:", json.dumps(json.load(r)["brandingSettings"]["channel"], ensure_ascii=False))
