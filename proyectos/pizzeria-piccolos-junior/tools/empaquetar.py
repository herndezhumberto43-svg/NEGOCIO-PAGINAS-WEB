"""Genera un HTML único con imágenes y fuentes incrustadas: python3 tools/empaquetar.py"""
import base64, re, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
html = (raiz / "index.html").read_text(encoding="utf-8")
html = re.sub(r'<link rel="preload"[^>]*>\n', "", html)
tipos = {".jpg": "image/jpeg", ".woff2": "font/woff2"}
def incrustar(m):
    ruta = raiz / m.group(0)
    return f"data:{tipos[ruta.suffix]};base64," + base64.b64encode(ruta.read_bytes()).decode()
html = re.sub(r'(?:img|fonts)/[\w.-]+\.(?:jpg|woff2)', incrustar, html)
salida = raiz / "pizzeria-piccolos-junior.html"
salida.write_text(html, encoding="utf-8")
print(salida, round(salida.stat().st_size / 1024), "KB")
