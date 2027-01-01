"""Add the shared 3D hero object to template-based previews that suit it."""
import json, os, re, sys

ROOT = "/home/claude/corner-pixel/previews"
MAP = {
    "andrewsmith": {"kind": "ring"},
    "howards": {"kind": "ring", "gem": "#9ec3ff"},
    "ssargento": {"kind": "ring", "metal": "#dfe3e8"},
    "fizzyrascal": {"kind": "jar"},
    "designerbeds": {"kind": "bed"},
    "simplybeds": {"kind": "bed"},
    "wellsbedshop": {"kind": "bed"},
    "foxhunters": {"kind": "bed"},
    "betterbedding": {"kind": "bed"},
    "clydebedcentre": {"kind": "bed"},
    "finline": {"kind": "sofa"},
    "shottons": {"kind": "sofa"},
    "oldmillantiques": {"kind": "sofa", "single": True, "a": "#6b3a26", "b": "#c49a5a"},
    "69aliverpool": {"kind": "sofa", "single": True},
    "botanybay": {"kind": "plant"},
    "raemoir": {"kind": "plant"},
    "chessingtongc": {"kind": "plant"},
    "finchleynurseries": {"kind": "plant", "flowers": "#f2c94c"},
    "glendoick": {"kind": "plant", "flowers": "#d8588a"},
    "higginsons": {"kind": "pie"},
    "gradans": {"kind": "handle"},
    "dockerills": {"kind": "key"},
    "celebrationsturriff": {"kind": "bed"},
    "cobhamfurniture": {"kind": "sofa"},
    "greensofthame": {"kind": "bed"},
    "webbhouse": {"kind": "sofa"},
    "davidsalmon": {"kind": "bed"},
    "killips": {"kind": "bed"},
    "jdlister": {"kind": "sofa"},
    "molloys": {"kind": "sofa"},
    "wickantiques": {"kind": "sofa", "single": True, "a": "#6b3a26", "b": "#c49a5a"},
    "gloucesterantiques": {"kind": "sofa", "single": True, "a": "#5a3a28", "b": "#a8884a"},
    "lichfieldantiques": {"kind": "sofa", "single": True, "a": "#6a2a2e", "b": "#c0924a"},
}
MARK = "<!--hero3d-->"


def inject(slug, opt):
    f = os.path.join(ROOT, slug, "index.html")
    h = open(f).read()
    if 'id="heroSvg"' not in h:
        return "skip: not template"
    h = re.sub(r"\n?<!--hero3d-->.*?<!--/hero3d-->", "", h, flags=re.S)
    block = (f'\n{MARK}<style>.has3d .prop{{display:none}}</style>'
             '<script type="importmap">{"imports":{"three":"../_3d/three.module.min.js"}}</script>'
             f'<script type="module">import {{mount}} from "../_3d/hero3d.js"; mount({json.dumps(opt)});</script><!--/hero3d-->\n')
    h = h.replace("</body>", block + "</body>", 1)
    open(f, "w").write(h)
    return "ok"


if __name__ == "__main__":
    only = sys.argv[1:]
    for slug, opt in MAP.items():
        if only and slug not in only:
            continue
        print(slug, inject(slug, opt))
