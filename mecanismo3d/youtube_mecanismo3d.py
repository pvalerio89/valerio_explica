"""Envio ao canal Mecanismo 3D (@mecanismo3d) pela API oficial, sem guardar token.

Usa o mesmo app do Google (Secrets YT_CLIENT_ID / YT_CLIENT_SECRET) com uma autorização feita na hora
pela conta do Mecanismo 3D. Nenhum token é impresso nem salvo.

  python mecanismo3d/youtube_mecanismo3d.py link
  python mecanismo3d/youtube_mecanismo3d.py enviar <endereço 127.0.0.1 com code> <pasta> <arquivo.mp4> <publico|privado>
A pasta tem titulo.txt, descricao.txt e tags.txt.
"""
import json, os, sys, urllib.error, urllib.parse, urllib.request

ESCOPOS = "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly"
REDIRECT = "http://127.0.0.1:8765"


def env(*n):
    falta = [x for x in n if not os.environ.get(x)]
    if falta:
        sys.exit("ERRO: faltam " + ", ".join(falta))
    return [os.environ[x] for x in n]


def link():
    (cid,) = env("YT_CLIENT_ID")
    print("https://accounts.google.com/o/oauth2/v2/auth?" + urllib.parse.urlencode({
        "client_id": cid, "redirect_uri": REDIRECT, "response_type": "code", "scope": ESCOPOS,
        "prompt": "select_account consent", "state": "mecanismo3d"}))


def acesso(endereco):
    cid, cs = env("YT_CLIENT_ID", "YT_CLIENT_SECRET")
    q = urllib.parse.parse_qs(urllib.parse.urlparse(endereco.strip()).query)
    code = (q.get("code") or [endereco.strip()])[0]
    try:
        r = json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", urllib.parse.urlencode({
            "code": code, "client_id": cid, "client_secret": cs, "redirect_uri": REDIRECT,
            "grant_type": "authorization_code"}).encode(), timeout=30))
    except urllib.error.HTTPError as e:
        sys.exit(f"ERRO na troca do código (HTTP {e.code}). Gere o link de novo.")
    return r["access_token"]


def api(url, tk, data=None, metodo=None, extra=None):
    h = {"Authorization": f"Bearer {tk}"}
    h.update(extra or {})
    req = urllib.request.Request(url, data=data, headers=h, method=metodo)
    try:
        return urllib.request.urlopen(req, timeout=600)
    except urllib.error.HTTPError as e:
        sys.exit(f"ERRO YouTube (HTTP {e.code}): {e.read().decode(errors='replace')[:400]}")


def enviar(endereco, pasta, mp4, priv):
    tk = acesso(endereco)
    canal = json.load(api("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", tk))
    nomes = [c["snippet"]["title"] for c in canal.get("items", [])]
    print("Canal autorizado:", ", ".join(nomes) or "(nenhum)")
    if not any("mecanismo" in n.lower() for n in nomes):
        sys.exit("PARADO: a conta autorizada não é o canal Mecanismo 3D. Nada foi enviado.")
    ler = lambda n: open(os.path.join(pasta, n), encoding="utf-8").read().strip()
    tags = [t.strip() for t in ler("tags.txt").replace("\n", ",").split(",") if t.strip()]
    meta = {"snippet": {"title": ler("titulo.txt")[:100], "description": ler("descricao.txt")[:5000], "tags": tags,
                        "categoryId": "27", "defaultLanguage": "pt-BR", "defaultAudioLanguage": "pt-BR"},
            "status": {"privacyStatus": "public" if priv == "publico" else "private",
                       "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}}
    tam = os.path.getsize(mp4)
    destino = api("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", tk,
                  json.dumps(meta).encode(), "POST", {"Content-Type": "application/json; charset=UTF-8",
                  "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(tam)}).headers["Location"]
    with open(mp4, "rb") as f:
        r = json.load(api(destino, tk, f.read(), "PUT", {"Content-Type": "video/mp4"}))
    print(f"OK: https://youtube.com/shorts/{r['id']} ({r['status']['privacyStatus']})")


if __name__ == "__main__":
    if sys.argv[1] == "link":
        link()
    else:
        enviar(*sys.argv[2:6])
