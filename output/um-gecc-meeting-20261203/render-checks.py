from pathlib import Path
import json, shutil
from pdf2image import convert_from_path
import pdfplumber
from PIL import Image, ImageOps, ImageDraw
R=Path(__file__).resolve().parent
pop='C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/native/poppler/Library/bin'
out=R/'qa-final';out.mkdir(exist_ok=True)
report={}
for stem,label in [('UM_GECC_예상질문_한영답변','faq'),('UM_GECC_한영_발표대본','script')]:
    p=R/'rendered'/(stem+'.pdf')
    with pdfplumber.open(p) as pdf:
        texts=[(x.extract_text() or '') for x in pdf.pages]
    report[label]=dict(pages=len(texts),characters=[len(x) for x in texts],blankPages=[i+1 for i,t in enumerate(texts) if len(t.strip())<70])
    (out/(label+'-pages.txt')).write_text('\n\n'.join(f'PAGE {i+1}\n{t}' for i,t in enumerate(texts)),encoding='utf-8')
    for i,im in enumerate(convert_from_path(str(p),dpi=120,poppler_path=pop)):
        im.save(out/f'{label}-{i+1:02d}.png')
base=Path('C:/Users/golde/AppData/Local/Packages/OpenAI.Codex_2p2nqsd0c76g0/LocalCache/Roaming/Codex/web/Codex/artifact-sessions/exports/latest')
for lang,h in [('en','6877e0f38fba6e6f954a1cd2d46410ba8a324769c0f25c71e92ad3fe52bc5fe3'),('ko','9955f14ed2372e32b92a70f204f62a4d8feee2c97c302fd483a41b87638b98ab')]:
    dest=out/lang;dest.mkdir(exist_ok=True)
    for i in range(1,15):
        for ext in ['png','layout.json']:shutil.copy2(base/h/f'slide-{i}.{ext}',dest/f'slide-{i}.{ext}')
    for start in range(1,15,4):
        sheet=Image.new('RGB',(1280,780),'#DDE3EB');draw=ImageDraw.Draw(sheet)
        for j,i in enumerate(range(start,min(start+4,15))):
            im=Image.open(dest/f'slide-{i}.png').convert('RGB');im.thumbnail((630,355));x=(j%2)*640;y=(j//2)*390
            sheet.paste(im,(x,y));draw.text((x+8,y+362),f'{lang.upper()} {i}',fill='black')
        sheet.save(out/f'{lang}-overview-{start:02d}.jpg')
(out/'render-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(report,ensure_ascii=False))
