from pathlib import Path
R=Path(__file__).resolve().parent
src=(R/'build-documents.py').read_text(encoding='utf-8')
src=src.replace("ROOT/'content.json'","ROOT/'reframe-content.json'")
src=src.replace('핵심 메시지: GECC의 개별 진로상담과 기업 만남의 강점을 존중하며, 학생의 행사·인턴십·프로젝트 경험을 자신의 진로 근거로 남기는 활동을 제안합니다. 상담 전 직무 비교, 행사 후 다음 행동, CV 검토용 근거 문장이 핵심 활용 장면입니다.','핵심 메시지: 연구소의 40년 운영·연구 배경과 한서대 등 한국 대학 활동, D-CAS 검사를 먼저 소개합니다. 주요 제안은 자기이해를 직무 탐색과 프로젝트, 실행 기록, 포트폴리오 근거로 연결하는 대학 활용 방식입니다. GECC의 기존 활동과 연계하는 내용은 하나의 적용 예시입니다.')
src=src.replace('일정은 기존 11월27일 미팅 준비 기록 기준: 한국 13:00–14:00 / 말레이시아 12:00–13:00. 최신 초대장 변경 여부는 이 문서 작성에서 재확인하지 않았습니다.','일정 확인: 2026년 12월 3일 한국 13:00–14:00 / 말레이시아 12:00–13:00. 학교 측 Google Calendar 초대장과 참석 수락 상태를 확인했습니다.')
src=src.replace("ROOT/'UM_GECC_예상질문_한영답변.docx'","ROOT/'UM_GECC_예상질문_한영답변_수정본.docx'")
start=src.index('# Private presenter script.')
end=src.index("n.add_heading('클릭해서 여는 기존 자료'",start)
src=src[:start]+'''# Private script, in exactly the revised deck order.
n=newdoc('UM GECC 미팅 한영 발표 대본','2026년 12월 3일 수정본 / 한영 소개 자료와 같은 17장 순서')
para(n,'발표 흐름: 연구소 40년 배경, 한국 대학 활동, D-CAS 소개, 대학 활용 방식, UM 적용 예시. 운영 실적·제안 활동·가상 예시는 구분해서 설명합니다.')
for i,r in enumerate([DATA['cover']]+DATA['slides']):
    h=n.add_heading(f"{i+1:02d}. {r['ko']['title'].replace(chr(10),' ')}",1)
    if i>0:h.paragraph_format.page_break_before=True
    para(n,r['ko']['subtitle'].replace(chr(10),' '))
    para(n,r['cueKo'],'발표자 메모')
    para(n,r['en']['title'].replace(chr(10),' '),'English')
    para(n,r['cueEn'])
    if r['kind'] in ['heritage','gallery','assessmentIntro','journey']:
        for c in r['cards']:para(n,c['en'][0]+': '+c['en'][1].replace(chr(10),' '))
''' + src[end:]
src=src.replace("ROOT/'UM_GECC_한영_발표대본.docx'","ROOT/'UM_GECC_한영_발표대본_수정본.docx'")
exec(compile(src,str(R/'build-documents.py'),'exec'))
