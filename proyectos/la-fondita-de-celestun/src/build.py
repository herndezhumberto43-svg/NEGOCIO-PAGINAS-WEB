import base64, pathlib, re
root = pathlib.Path(__file__).parent
html = (root / "template.html").read_text(encoding="utf-8")
html = html.replace("<!--LEGAL-->", (root / "legal.html").read_text(encoding="utf-8"))
html = html.replace("/*MENU_DATA*/", (root / "menu_data.js").read_text(encoding="utf-8"))
def sub(m):
    p = root / "img" / (m.group(1) + ".jpg")
    return "data:image/jpeg;base64," + base64.b64encode(p.read_bytes()).decode()
out = re.sub(r"\{\{(\w+)\}\}", sub, html)
(root.parent / "index.html").write_text(out, encoding="utf-8")
print("index.html", len(out)//1024, "KB")
