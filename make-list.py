# Génère images/list.json à partir des images numérotées du dossier images/
import json, os, re
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), "images")
fs = [f for f in os.listdir(d) if re.match(r"^\d+\.(png|webp|jpg|jpeg|gif)$", f, re.I)]
fs.sort(key=lambda f: int(f.split(".")[0]))
json.dump({"files": fs}, open(os.path.join(d, "list.json"), "w"))
print(len(fs), "images listées dans images/list.json")
