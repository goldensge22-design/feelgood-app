from pathlib import Path
import json
R=Path(__file__).resolve().parent
s=json.loads((R/'visual-story.json').read_text(encoding='utf-8'));d=json.loads((R/'content.json').read_text(encoding='utf-8'))
s[3]['cards'][2]['ko'][0]='산업계 협의 (예: BD)';s[3]['cards'][2]['en'][0]='Industry engagement (e.g. BD)'
s[4]['cueKo']=s[4]['cueKo'].replace('화면은 기존 영문 기업 탐색 프리뷰이며','화면은 기존 기업 탐색 화면 예시이며')
for idx in [4,5,6]:
    s[idx]['en']['subtitle']=s[idx]['en']['subtitle'].split(': ',1)[-1].capitalize()
    s[idx]['ko']['subtitle']=s[idx]['ko']['subtitle'].split(': ',1)[-1]
s[7]['cards'][1]['ko'][1]='직무·기업 탐색\n제안: 질문 하나와 자기 생각'
s[7]['cards'][1]['en'][1]='Role and employer exploration\nProposed: one-question reflection'
s[8]['ko']['subtitle']='D-CAS 합성 샘플. 선택 적용, 말레이시아 사용은 근거·권한 검토 후'
s[8]['en']['subtitle']='Synthetic D-CAS preview. Optional, subject to evidence and permission review.'
s[10]['cards'][0]['ko'][1]='과업: 자료 정리\n경험: 수업 설문 자료에서 패턴 발견\n더 배울 것: SQL'
s[10]['cards'][0]['en'][1]='Task: clean a dataset\nExperience: found patterns in a class survey\nTo learn: SQL'
s[10]['cards'][1]['ko'][1]='과업: 배송 지연 분석\n경험: 동아리 행사 배송 문제 해결\n더 배울 것: 협력사와 소통'
s[10]['cards'][1]['en'][1]='Task: investigate a delivery delay\nExperience: resolved a club-event delivery issue\nTo learn: supplier communication'
s[11]['ko']['title']='기록에서 나의 근거 문장으로'
s[11]['cards'][0]['en'][1]='Task: weekly team-project report\nAction: proposed a template and reviewed it with my team\nLearning: start with the reader’s questions'
s[11]['cards'][1]['en'][1]='In a team project, I proposed a weekly report template and reviewed it with the team. I learned to start from the questions readers need answered.'
s[11]['cards'][1]['ko'][1]='팀 프로젝트에서 주간 보고 양식을 제안하고 팀과 검토했습니다. 이 과정에서 읽는 사람의 질문부터 확인해야 한다는 점을 배웠습니다.'
s[12]['sources']=[]
f=d['faq']
f[7]['ako']=f[7]['ako'].replace('데이터 분석과 프로젝트 조정 업무','데이터 분석과 공급망 분석 업무')
f[7]['aen']=f[7]['aen'].replace('analysis and project coordination tasks','data-analysis and supply-chain tasks')
f[8]['ako']='인지 프로파일을 반영한 활동 제안은 프로그램 설계에 포함되어 있습니다. 어떤 단계에서 AI를 사용하는지와 선택한 모듈의 영어 동작은 시범 전에 시연·확인하겠습니다. 경험 해석과 진로 결정은 학생과 상담자가 합니다.'
f[8]['aen']='Profile-informed suggestions are part of the programme design. Which steps use AI, and how they work in English for the selected modules, is something we would demonstrate and confirm before a pilot. Students and advisers remain responsible for interpreting experience and making career decisions.'
f[9]['aen']=f[9]['aen'].replace('We would confirm the required sharing and export formats separately.','This does not assume automatic export, official university recognition or any hiring outcome. Any sharing format would be discussed separately.')
f[16]['aen']+=' We would not claim a specific certification or local legal compliance before that review.'
d['slides']=[]
for v in s[1:]:
    r=dict(v)
    for lang in ['ko','en']:r[lang]=dict(v[lang],left=[a[lang][0]+(': '+a[lang][1] if a[lang][1] else '') for a in v['cards']],right=[])
    d['slides'].append(r)
for name,value in [('visual-story.json',s),('content.json',d)]:
    (R/name).write_text(json.dumps(value,ensure_ascii=False,indent=2),encoding='utf-8')
# Keep actual received plans beside the final review for direct comparison.
history=[]
for directory in ['claude-planning','claude-review-retry','claude-final-review']:
    for p in (R/directory).glob('*.response.json'):
        response=json.loads(p.read_text(encoding='utf-8-sig'))
        history.append(f"# Actual response: {directory}\nSession: {response.get('session_id')}\n\n{response.get('result','')}")
(R/'CLAUDE_REVIEW_HISTORY.md').write_text('\n\n'.join(history),encoding='utf-8')
print('Applied mandatory review changes and recorded actual review history')
