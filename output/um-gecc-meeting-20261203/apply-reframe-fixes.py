from pathlib import Path
import json
R=Path(__file__).resolve().parent
data=json.loads((R/'reframe-story.json').read_text(encoding='utf-8'))
data[1]['cards'][0]['ko'][1]='연구소 운영과\n연구·분석 경험의 축적'
data[1]['cards'][0]['en'][1]='Accumulated research\nand analysis experience'
data[2]['en']['subtitle']="Assessment lectures and workshops, including Hanseo University's Department of Aviation Security"
data[2]['cards'][0]['en'][0]='Hanseo University, Department of Aviation Security'
data[2]['cards'][2]['en'][1]='D-CAS self-understanding\nGlobal marketer lecture'
data[2]['cards'][3]['en'][0]='Dong-eui University, RISE Employment School'
data[6]['cards'][1]['en'][1]='Compare two roles\nChoose a question'
data[6]['cards'][4]['en'][1]='A statement based\non my experience'
for i in [1,2,3]:data[i]['sources']=['FeelGood company university proposal (company material), accessed 3 December 2026']
data[11]['en']['title']='From a record to my evidence statement'
data[16]['ko']['title']='GECC에 가장 유용한 활용 장면을 함께 정합니다'
for r in data:
 for lang in ['ko','en']:
  for k in ['title','subtitle']:r[lang][k]=r[lang][k].rstrip('.')
(R/'reframe-story.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
c=json.loads((R/'reframe-content.json').read_text(encoding='utf-8'));c['cover']=data[0];c['slides']=[]
for r in data[1:]:
 r=json.loads(json.dumps(r))
 for lang in ['ko','en']:r[lang]['left']=[a[lang][0]+': '+a[lang][1] for a in r['cards']];r[lang]['right']=[]
 c['slides'].append(r)
(R/'reframe-content.json').write_text(json.dumps(c,ensure_ascii=False,indent=2),encoding='utf-8')
