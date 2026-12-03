from pathlib import Path
import json
from pdf2image import convert_from_path
import pdfplumber
R=Path(__file__).resolve().parent
pop='C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/native/poppler/Library/bin'
out=R/'.reframe-build/word';report={}
for stem,label in [('UM_GECC_예상질문_한영답변_수정본','faq'),('UM_GECC_한영_발표대본_수정본','script')]:
 p=out/(stem+'.pdf')
 with pdfplumber.open(p) as pdf:texts=[x.extract_text() or '' for x in pdf.pages]
 report[label]={'pages':len(texts),'characters':[len(t) for t in texts],'blankPages':[i+1 for i,t in enumerate(texts) if len(t.strip())<60]}
 (out/(label+'-pages.txt')).write_text('\n\n'.join(f'PAGE {i+1}\n{t}' for i,t in enumerate(texts)),encoding='utf-8')
 for i,im in enumerate(convert_from_path(str(p),dpi=110,poppler_path=pop)):im.save(out/f'{label}-{i+1:02d}.png')
(out/'render-report.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps(report))
