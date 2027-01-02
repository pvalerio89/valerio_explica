"""Envio ao canal BR Curiosão (@brcuriosao) pela API oficial, sem guardar token.

Mesmo app do Google (YT_CLIENT_ID / YT_CLIENT_SECRET) com autorização feita na hora pela conta
do BR Curiosão (Google quizpalito -> escolher o canal BR Curiosão). Nenhum token é impresso nem salvo.

  python brcuriosao/youtube_brcuriosao.py link
  python brcuriosao/youtube_brcuriosao.py enviar <endereço 127.0.0.1 com code | evento | token> brcuriosao/fila.json
  python brcuriosao/youtube_brcuriosao.py guardar evento   -> troca o código e salva o acesso CIFRADO em brcuriosao/acesso.enc
O acesso guardado (refresh token) é cifrado com uma chave tirada do Secret YT_CLIENT_SECRET: no repositório
público só fica texto cifrado, inútil sem esse Secret. Nada é impresso.
Cada item da fila: nome, url (mp4), titulo, descricao, tags, agendar ("" = público já; ISO com fuso = agendado).
Pula o item se o canal já tem um vídeo com o mesmo título (não envia duas vezes).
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
        "prompt": "select_account consent", "access_type": "offline", "state": "brcuriosao"}))


ARQ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "acesso.enc")


def _chave():
    import hashlib
    (cs,) = env("YT_CLIENT_SECRET")
    return hashlib.sha256(("brcuriosao-acesso:" + cs).encode()).digest()


def _troca(dados):
    try:
        return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token",
                                                urllib.parse.urlencode(dados).encode(), timeout=30))
    except urllib.error.HTTPError as e:
        sys.exit(f"ERRO na troca com o Google (HTTP {e.code}). Autorize de novo.")


def guardar(endereco):
    import base64
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    if endereco == "evento":
        endereco = json.load(open(os.environ["GITHUB_EVENT_PATH"]))["inputs"]["endereco"]
    cid, cs = env("YT_CLIENT_ID", "YT_CLIENT_SECRET")
    q = urllib.parse.parse_qs(urllib.parse.urlparse(endereco.strip()).query)
    code = (q.get("code") or [endereco.strip()])[0]
    r = _troca({"code": code, "client_id": cid, "client_secret": cs, "redirect_uri": REDIRECT,
                "grant_type": "authorization_code"})
    if "refresh_token" not in r:
        sys.exit("ERRO: o Google não devolveu acesso permanente. Use o link novo (com access_type=offline).")
    print("::add-mask::" + r["refresh_token"])
    canal = json.load(api("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", r["access_token"]))
    nomes = [c["snippet"]["title"] for c in canal.get("items", [])]
    if len(nomes) != 1 or "curios" not in nomes[0].lower():
        sys.exit("PARADO: a conta autorizada não é o canal BR Curiosão. Nada foi salvo.")
    nonce = os.urandom(12)
    cifra = AESGCM(_chave()).encrypt(nonce, r["refresh_token"].encode(), b"brcuriosao")
    open(ARQ, "w").write(base64.b64encode(nonce + cifra).decode() + "\n")
    print("OK: acesso do canal", nomes[0], "guardado cifrado em brcuriosao/acesso.enc")


def acesso_guardado():
    import base64
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    if not os.path.exists(ARQ):
        sys.exit("ERRO: ainda não há acesso guardado. Rode o workflow com acao=autorizar.")
    b = base64.b64decode(open(ARQ).read().strip())
    rt = AESGCM(_chave()).decrypt(b[:12], b[12:], b"brcuriosao").decode()
    print("::add-mask::" + rt)
    cid, cs = env("YT_CLIENT_ID", "YT_CLIENT_SECRET")
    return _troca({"client_id": cid, "client_secret": cs, "refresh_token": rt,
                   "grant_type": "refresh_token"})["access_token"]


def acesso(endereco):
    if endereco == "token":
        return acesso_guardado()
    if endereco == "evento":
        endereco = json.load(open(os.environ["GITHUB_EVENT_PATH"]))["inputs"]["endereco"]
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


def titulos_do_canal(tk, uploads):
    vistos, pagina = set(), ""
    while True:
        r = json.load(api("https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId="
                          + uploads + (f"&pageToken={pagina}" if pagina else ""), tk))
        vistos |= {i["snippet"]["title"] for i in r.get("items", [])}
        pagina = r.get("nextPageToken")
        if not pagina:
            return vistos


def enviar(endereco, fila):
    tk = acesso(endereco)
    canal = json.load(api("https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails&mine=true", tk))
    itens = canal.get("items", [])
    nomes = [c["snippet"]["title"] for c in itens]
    print("Canal autorizado:", ", ".join(nomes) or "(nenhum)")
    if len(itens) != 1 or "curios" not in nomes[0].lower():
        sys.exit("PARADO: a conta autorizada não é o canal BR Curiosão. Nada foi enviado.")
    ja = titulos_do_canal(tk, itens[0]["contentDetails"]["relatedPlaylists"]["uploads"])
    for v in json.load(open(fila, encoding="utf-8")):
        titulo = v["titulo"][:100]
        if titulo in ja:
            print(f"- {v['nome']}: já está no canal, pulado.")
            continue
        mp4 = urllib.request.urlopen(v["url"], timeout=600).read()
        status = {"privacyStatus": "public", "selfDeclaredMadeForKids": False}
        if v.get("agendar"):
            status = {"privacyStatus": "private", "publishAt": v["agendar"], "selfDeclaredMadeForKids": False}
        meta = {"snippet": {"title": titulo, "description": v["descricao"][:5000], "tags": v.get("tags", []),
                            "categoryId": "25", "defaultLanguage": "pt-BR", "defaultAudioLanguage": "pt-BR"},
                "status": status}
        destino = api("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", tk,
                      json.dumps(meta).encode(), "POST", {"Content-Type": "application/json; charset=UTF-8",
                      "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(len(mp4))}).headers["Location"]
        r = json.load(api(destino, tk, mp4, "PUT", {"Content-Type": "video/mp4"}))
        quando = f", agendado para {r['status'].get('publishAt')}" if v.get("agendar") else ""
        print(f"- {v['nome']}: OK https://youtube.com/shorts/{r['id']} ({r['status']['privacyStatus']}{quando})")


if __name__ == "__main__":
    if sys.argv[1] == "link":
        link()
    elif sys.argv[1] == "guardar":
        guardar(sys.argv[2])
    else:
        enviar(sys.argv[2], sys.argv[3])
