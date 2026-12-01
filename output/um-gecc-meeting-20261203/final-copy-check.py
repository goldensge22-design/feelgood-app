from pathlib import Path
import json,shutil,hashlib
R=Path(__file__).resolve().parent
for name in ['visual-story.json','content.json']:
    d=json.loads((R/name).read_text(encoding='utf-8'));s=d if isinstance(d,list) else d['slides']
    for r in s:
        sub=r['en']['subtitle']
        r['en']['subtitle']=sub.replace('Build on the employer and mentor contact at umstepup','Build on the employer and mentor contact at UMStepUp').replace('Connect industry engagement with gecc’s cv review','Connect industry engagement with GECC’s CV review')
    (R/name).write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf-8')
origin=R.parent/'proposal-school-video-20261202/proposal/images'
assets={}
for name in ['walkthrough-adult-lab.png','walkthrough-adult-lab-en.png','walkthrough-adult-report-ko.png','walkthrough-adult-report-en.png','walkthrough-adult-planner-en.png']:
    source=origin/name;dest=R/'assets'/name;shutil.copy2(source,dest)
    assets[name]=dict(source=str(source),sha256=hashlib.sha256(dest.read_bytes()).hexdigest())
(R/'assets/SCREENSHOT_PROVENANCE.json').write_text(json.dumps(assets,ensure_ascii=False,indent=2),encoding='utf-8')
print('Applied two exact subtitle fixes; preserved five selected source screenshots')
