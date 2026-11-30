"""DinoHUD 0.4 creative layer. Run after 0.3. GPL-3.0."""
from pathlib import Path
import sys, json, shutil, re
root=Path(sys.argv[1]).resolve()
here=Path(__file__).resolve().parent
for name in ['pixel-core.js','creative.js']:
    shutil.copyfile(here/name,root/'ui/js'/name)
shutil.copyfile(here/'creative.css',root/'ui/css/creative.css')
for name in ['index.html','gui.html']:
    p=root/'ui'/name
    s=p.read_text(encoding='utf-8')
    assert 'js/dinohud-pro.js' in s
    s=s.replace('</head>','  <link rel="stylesheet" href="css/creative.css" />\n</head>')
    s=s.replace('</body>','  <script src="js/pixel-core.js"></script>\n  <script src="js/creative.js"></script>\n</body>')
    s=s.replace('DinoHUD Studio 0.3','DinoHUD Studio 0.4')
    p.write_text(s,encoding='utf-8')
p=root/'ui/js/dinohud-pro.js'
s=p.read_text(encoding='utf-8').replace('DinoHUD Studio 0.3','DinoHUD Studio 0.4')
p.write_text(s,encoding='utf-8')
p=root/'src-tauri/tauri.conf.json'
c=json.loads(p.read_text(encoding='utf-8'))
assert c['version']=='1.1.1'
c['version']='1.1.2'
p.write_text(json.dumps(c,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
for name in ['Cargo.toml','Cargo.lock']:
    p=root/'src-tauri'/name
    s=p.read_text(encoding='utf-8')
    old='name = "kaizerhud"\nversion = "1.1.1"'
    assert old in s
    p.write_text(s.replace(old,'name = "kaizerhud"\nversion = "1.1.2"',1),encoding='utf-8')
print('DinoHUD Studio 0.4: creative UI installed; local MCP adapter included as separate companion.')
