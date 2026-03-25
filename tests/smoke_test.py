# Smoke test simples para rodar enquanto o servidor está ativo
import requests

BASE = "http://127.0.0.1:5000"
paths = ["/", "/bolos", "/personalizados", "/sobre", "/contato"]
failed = []

for p in paths:
    try:
        r = requests.get(BASE + p, timeout=5)
        if r.status_code != 200:
            failed.append((p, r.status_code))
    except Exception as e:
        failed.append((p, str(e)))

if failed:
    print("Falhas:", failed)
    raise SystemExit(1)
print("Smoke test OK")