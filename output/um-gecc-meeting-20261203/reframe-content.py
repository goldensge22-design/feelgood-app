from pathlib import Path
import json,copy
R=Path(__file__).resolve().parent
old=json.loads((R/'visual-story.json').read_text(encoding='utf-8'))
base={r['kind']:copy.deepcopy(r) for r in old}
url='https://goldensge22-design.github.io/feelgood-app/proposal-v2%20%281%29.html?lang=en&audience=university'
def card(kh,kb,eh,eb):return {'ko':[kh,kb],'en':[eh,eb]}
def slide(kind,kt,ks,et,es,cards,ck,ce,sources=None):
 return {'kind':kind,'ko':{'title':kt,'subtitle':ks},'en':{'title':et,'subtitle':es},'cards':cards,'cueKo':ck,'cueEn':ce,'sources':sources or [],'asset':None}
cover=base['cover'];cover['ko']={'title':'자기이해에서\n커리어 근거까지','subtitle':'대학 진로교육을 위한 NUVIA\nUniversiti Malaya GECC 미팅'};cover['en']={'title':'From self-understanding\nto career evidence','subtitle':'NUVIA for university career education\nPrepared for Universiti Malaya GECC'}
cover['cueKo']='시간을 내주셔서 감사합니다. GECC가 개별 상담과 기업 만남을 연결하는 점을 인상 깊게 보았습니다. 먼저 연구소의 배경과 검사를 소개하고, 대학에서 활용할 수 있는 활동 흐름을 보여드린 뒤 GECC에 맞춘 예시를 논의하고 싶습니다.'
cover['cueEn']='Thank you for your time. We appreciate how GECC combines individual guidance with employer engagement. We will introduce our background and assessment, show how a university can use the programme, and then explore one example for GECC.'
heritage=slide('heritage','40년간의 연구소 운영과 연구 경험','연구·분석 경험을 학생의 자기이해와 진로설계에 연결합니다','40 years of institute operation and research','Connecting research experience with student self-understanding and career planning',[
card('연구소의 축적','40년간의 운영과\n연구·분석 경험','Institute background','40 years of operation\nand research experience'),
card('검사 개발','한국심리표준화연구소\nK-PASS와 D-CAS','Assessment development','K-PASS and D-CAS\nDeveloped by 한국심리표준화연구소'),
card('대학 현장 활동','검사 이해와 결과 활용\n진로설계 강의·워크숍','University activities','Assessment interpretation\nCareer lectures and workshops')],
'40년은 사용자가 확인한 연구소 운영·연구 이력이며 FeelGood, D-CAS, NUVIA 제품의 연혁이나 말레이시아 타당화 실적이 아닙니다. 검사 개발기관명은 기존 회사 제안서의 한국어 고유명사를 유지합니다. 창립연도·표본 수·신뢰도 계수는 제시하지 않습니다.',
'Our work draws on 40 years of institute operation and research experience. The assessment developer is identified in our company materials by its Korean name. This background informs our approach to self-understanding and career education.',[url])
gallery=slide('gallery','한국 대학 현장에서 진행한 활동','한서대 항공보안학과를 포함한 검사 활용 강의와 워크숍','Activities at Korean universities','Assessment lectures and workshops, including Hanseo University Aviation Security',[
card('한서대학교 항공보안학과','2026년 10월\nD-CAS 검사와 진로·직무 결과 활용 특강','Hanseo University, Aviation Security','October 2026\nD-CAS assessment and career-results lecture'),
card('동서대학교','D-CAS 소개와\n커리어 매핑 강의','Dongseo University','D-CAS introduction\nand career-mapping lecture'),
card('부산외국어대학교','D-CAS 결과 기반 자기이해\n글로벌마케터 특강','Busan University of Foreign Studies','Self-understanding with D-CAS\nGlobal marketer lecture'),
card('동의대학교 RISE 취업스쿨','D-CAS 기반 자기이해와 진로설계 워크숍','Dong-eui University RISE','D-CAS self-understanding and career-planning workshop')],
'모두 최신 공개 회사 제안서의 활동 기록입니다. 한서대는 항공보안학과의 2026년 10월 검사와 결과 활용 특강입니다. 이 사진은 대학 전체 도입이나 현재 NUVIA 전체 구성의 운영 실적을 뜻하지 않습니다. 동의대 워크숍은 같은 출처의 별도 활동 기록으로 설명합니다.',
'These real photographs document activities presented in our company proposal. At Hanseo University, the Department of Aviation Security held a D-CAS assessment and a lecture on using career-related results in October 2026. The other examples show university lectures and workshops. They illustrate our education experience rather than adoption of the entire current NUVIA platform.',[url])
intro=slide('assessmentIntro','D-CAS는 인지 처리 특성을 살펴봅니다','청소년·성인을 위한 게임·과제형 인지검사','D-CAS explores cognitive processing','A game and task based cognitive assessment for adolescents and adults',[
card('P  계획','목표와 전략을 정하고\n수행 과정을 점검','P  Planning','Choose a strategy\nand check the approach'),
card('A  주의','필요한 정보에\n집중하고 주의 유지','A  Attention','Focus on relevant\ninformation'),
card('S  동시처리','여러 정보를 연결해\n전체 관계 이해','S  Simultaneous','Integrate information\ninto a whole'),
card('S  순차처리','정보와 절차를\n순서대로 처리','S  Successive','Process information\nin sequence')],
'D-CAS는 계획·주의·동시처리·순차처리의 PASS 인지 처리 특성을 살펴보는 청소년·성인 검사입니다. 검사 점수나 해석을 변경하지 않습니다. K-PASS는 어린 학습자용 검사입니다. 말레이시아 실제 적용의 근거·언어·사용권은 별도로 확인합니다.',
'D-CAS uses game-like tasks to explore planning, attention, simultaneous processing and successive processing. These dimensions help us discuss how a person approaches a task. K-PASS serves younger learners. For live Malaysian use, we would review the intended population, language and permissions separately.',[url])
journey=slide('journey','대학은 이렇게 활용할 수 있습니다','제안 활동: 검사 이해부터 실제 경험과 포트폴리오 근거까지','How a university can use the programme','Proposed workflow from self-understanding to portfolio evidence',[
card('자기이해','과제 접근 방식에\n대한 성찰','Self-understanding','Reflect on how\nI approach tasks'),
card('직무 탐색','관심 직무 비교와\n탐색 질문','Role exploration','Compare roles and\nchoose a question'),
card('프로젝트','내 역할과\n수행 근거','Project activity','My contribution\nand evidence'),
card('실행 기록','날짜와 행동\n배운 점','Action record','Dated action\nand learning'),
card('포트폴리오','사실에 근거한\n자기소개 문장','Portfolio evidence','A statement based\non actual experience')],
'이 흐름이 주요 제안입니다. 검사 결과를 이해한 뒤 직무를 탐색하고 수업·캠프·팀 프로젝트에서 해본 일을 기록해 상담과 포트폴리오 소재로 활용합니다. 각 단계는 제안 활동이며 미확인 자동 연동·내보내기·학점 인정을 약속하지 않습니다.',
'This is our main proposal. A university can select an activity in a class, career camp, project or advising programme. Students connect self-understanding with role exploration, document their own contribution and use factual records in a portfolio or career conversation. The exact delivery workflow would be agreed for the group.')
advising=base['advising'];advising['ko']={'title':'학생 자신의 직무 비교를 상담에 가져옵니다','subtitle':'학과 수업·진로 워크숍·개별 상담에서 활용하는 활동안'};advising['en']={'title':'Bring a student’s role comparison to advising','subtitle':'A proposed activity for a class, career workshop or advising session'};advising['sources']=[]
intern=base['internship'];intern['ko']={'title':'팀 프로젝트와 인턴십의 한 과업을 기록합니다','subtitle':'자신의 역할과 수행 근거를 상담·CV 소재로 활용하는 활동안'};intern['en']={'title':'Record one task from a project or internship','subtitle':'Use personal contributions and evidence in advising and CV preparation'};intern['sources']=[]
intern['cueKo']='대학 팀 프로젝트나 인턴십에서 학생이 수행한 한 과업을 선택합니다. 자신의 역할, 사용한 방법, 실제 결과와 배운 점을 남기고 상담에서 표현을 검토합니다. 특정 UM 프로젝트의 도입을 전제하지 않는 일반 활용안입니다.';intern['cueEn']='In a team project or internship, the student chooses one task and records their contribution, method, actual result and learning. The record becomes material for adviser review and a factual CV statement. This proposed use can fit different university activities.'
planner=base['planner'];planner['ko']['title']='기록을 다시 보며 다음 행동을 정합니다';planner['en']['title']='Revisit records to choose the next action'
strength=base['strengths'];strength['ko']['title']='UM 적용 예시: GECC의 강점';strength['en']['title']='UM example: GECC’s strengths';strength['ko']['subtitle']='개별 진로 지도와 기업 만남을 연결하는 기반을 존중합니다';strength['en']['subtitle']='We appreciate its combination of individual guidance and employer engagement'
mapr=base['map'];mapr['ko']['title']='적용 예시: GECC의 흐름에 학생 기록을 연결';mapr['en']['title']='Example: student records alongside GECC’s work';mapr['ko']['subtitle']='아래는 다양한 대학 활용 방식 중 UM에 맞춰 논의할 하나의 예시입니다';mapr['en']['subtitle']='One contextual example of the wider university uses proposed today'
event=base['event'];event['ko']['title']='예시: 다음 기업 행사의 전후 활동';event['en']['title']='Example: activities around a future career event';event['ko']['subtitle']='UMStepUp 2026의 기업·멘토 접점을 참고한 후속 행사 적용안';event['en']['subtitle']='A future activity drawing on UMStepUp’s employer and mentor contact'
# Reuse the verified English planner sample, not the old job-fit comparison frame.
event['asset']='planner'
pilot=base['pilot'];pilot['ko']['title']='한 그룹, 한 활동의 시범을 논의합니다';pilot['en']['title']='Discuss a pilot for one group and one activity'
report=base['assessment'];report['ko']['title']='인지 프로파일을 실제 경험과 연결합니다';report['en']['title']='Connect a cognitive profile with real experience';report['ko']['subtitle']='D-CAS 합성 샘플: 과제를 수행하는 나의 방식을 이해하는 출발점';report['en']['subtitle']='Synthetic D-CAS sample: a starting point for understanding task approaches'
data=[cover,heritage,gallery,intro,report,base['modules'],journey,advising,intern,planner,base['comparison'],base['statement'],strength,mapr,event,pilot,base['close']]
for r in data:
 for lang in ['ko','en']:
  for k in ['title','subtitle']:r[lang][k]=r[lang][k].rstrip('.')
(R/'reframe-story.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
c=json.loads((R/'content.json').read_text(encoding='utf-8'))
c['meeting']['status']='Calendar confirmed on 3 December 2026, 13:00–14:00 KST.'
c['slides']=[]
for r in data[1:]:
 x=copy.deepcopy(r)
 for lang in ['ko','en']:x[lang]['left']=[a[lang][0]+': '+a[lang][1] for a in x['cards']];x[lang]['right']=[]
 c['slides'].append(x)
c['cover']=data[0]
c['faq'][0]['ako']='NUVIA는 학생의 자기이해를 직무 탐색과 활동 기록, 포트폴리오 근거로 연결하는 대학 활용안을 제안합니다. 먼저 연구소의 40년 운영·연구 배경과 한국 대학 활동, D-CAS 검사를 소개하고, GECC의 기존 흐름과 연계하는 예시는 활용 방식 중 하나로 논의합니다.'
c['faq'][0]['aen']='We propose a university workflow connecting self-understanding with role exploration, activity records and portfolio evidence. We first introduce our institute background, Korean university activities and D-CAS assessment. A GECC application is one contextual example of that wider approach.'
c['faq'] += [
 {'qko':'40년 이력은 무엇을 뜻하나요?','qen':'What does the 40-year background refer to?','ako':'연구소의 운영·연구 경험에 대한 회사 이력입니다. FeelGood, D-CAS, NUVIA가 각각 40년간 운영됐다는 뜻은 아닙니다. 검사 개발기관은 기존 제안서에 한국심리표준화연구소로 소개되어 있습니다. 구체적인 연구·표준화 자료는 대상과 언어에 맞춰 별도로 제시하겠습니다.','aen':'It refers to the institute’s operating and research experience, as stated in our company history. It is not the age of FeelGood, D-CAS or NUVIA individually. We would provide the relevant research and standardisation documents separately for the intended population and language.','note':'사용자 2026-12-03 확인과 기존 회사 제안서 근거. 창립연도·신뢰도 수치·말레이시아 규준 추정 금지.'},
 {'qko':'어떤 한국 대학 활동이 있나요?','qen':'Which Korean university activities can you show?','ako':'회사 제안서에 한서대 항공보안학과의 2026년 10월 D-CAS 검사·결과 활용 특강, 동의대 RISE 진로설계 워크숍, 동서대 D-CAS·커리어 매핑 강의, 부산외대 자기이해 특강이 소개되어 있습니다. 사진은 해당 활동 기록이며 대학 전체 도입이나 현재 NUVIA 전체 구성의 운영·성과 인증과는 구분합니다.','aen':'Our company proposal documents a D-CAS assessment and results lecture at Hanseo University’s Department of Aviation Security in October 2026, a Dong-eui RISE career workshop, a Dongseo D-CAS and career-mapping lecture, and self-understanding lectures at Busan University of Foreign Studies. These are activity records rather than university-wide adoption or outcome endorsements.','note':'최신 링크 제안서 track_u1/u2/u5/u6/u7. 한서대 범위를 학과로 유지.'}]
(R/'reframe-content.json').write_text(json.dumps(c,ensure_ascii=False,indent=2),encoding='utf-8')
print('Reframed story:',len(data),'slides; FAQ:',len(c['faq']))
