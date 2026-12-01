from pathlib import Path
import json, hashlib, html
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT

ROOT=Path(__file__).resolve().parent
DATA=json.loads((ROOT/'content.json').read_text(encoding='utf-8'))
def link(p,label,url):
    r=p.part.relate_to(url,RT.HYPERLINK,is_external=True)
    h=OxmlElement('w:hyperlink');h.set(qn('r:id'),r)
    rr=OxmlElement('w:r');pr=OxmlElement('w:rPr');color=OxmlElement('w:color');color.set(qn('w:val'),'315C88');pr.append(color);rr.append(pr)
    t=OxmlElement('w:t');t.text=label;rr.append(t);h.append(rr);p._p.append(h)
def newdoc(title,subtitle):
    d=Document();s=d.sections[0];s.page_width=Inches(8.5);s.page_height=Inches(11)
    s.top_margin=s.bottom_margin=s.left_margin=s.right_margin=Inches(1)
    for name in ['Normal','Title','Subtitle','Heading 1','Heading 2','Header','Footer']:
        st=d.styles[name];st.font.name='Times New Roman';st.font.color.rgb=RGBColor(0,0,0)
        st.element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:eastAsia'),'맑은 고딕')
        st.paragraph_format.space_after=Pt(4);st.paragraph_format.line_spacing=1.0
    d.styles['Normal'].font.size=Pt(11.5)
    d.styles['Title'].font.size=Pt(18)
    d.styles['Heading 1'].font.size=Pt(14)
    d.styles['Heading 2'].font.size=Pt(12)
    for name in ['Heading 1','Heading 2']:d.styles[name].paragraph_format.keep_with_next=True
    for b in d.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):b.set(qn('w:val'),'nil')
    p=s.footer.paragraphs[0];p.add_run('FeelGood / NUVIA     내부 미팅 준비용').font.size=Pt(9)
    tab=OxmlElement('w:ptab')
    for a,v in [('alignment','right'),('relativeTo','margin'),('leader','none')]:tab.set(qn('w:'+a),v)
    p.add_run()._r.append(tab);f=OxmlElement('w:fldSimple');f.set(qn('w:instr'),'PAGE');p._p.append(f)
    d.add_paragraph(title,'Title');d.add_paragraph(subtitle,'Subtitle')
    d.core_properties.author='FeelGood';d.core_properties.title=title
    return d
def para(d,text,boldlabel=None):
    p=d.add_paragraph()
    if boldlabel:p.add_run(boldlabel+' ').bold=True
    p.add_run(text);return p

d=newdoc('말라야대학교 GECC 미팅 예상질문과 답변','2026년 12월 3일 미팅 준비 / 한국어 설명과 바로 읽는 영어 답변')
para(d,'핵심 메시지: GECC의 개별 진로상담과 기업 만남의 강점을 존중하며, 학생의 행사·인턴십·프로젝트 경험을 자신의 진로 근거로 남기는 활동을 제안합니다. 상담 전 직무 비교, 행사 후 다음 행동, CV 검토용 근거 문장이 핵심 활용 장면입니다.')
d.add_heading('먼저 기억할 답변 기준',1)
for t in ['확인된 프로그램 소개·데모와 UM 실제 운영 적용은 구분합니다. 기능·저장·권한·언어의 전체 운영 검수 완료를 주장하지 않습니다.','말레이시아 대상 타당화·규준·사용권, Bahasa Malaysia, API·SSO, 보안인증·현지 법률 준수, 기관 가격은 증빙 확인과 별도 협의가 필요합니다.','20~30명·4~6주는 협의용 예시입니다. 무료 시범·즉시 시작·취업률 상승·학점 인정·독점권을 약속하지 않습니다.','한국 개인 상품 가격을 기관·해외 가격으로 제시하지 않습니다. 질문에 답을 확인할 수 없으면 후속 서면 답변으로 남깁니다.']:
    d.add_paragraph(t,'List Bullet')
d.add_heading('확인한 대학의 특성',1)
para(d,'GECC는 진로계획·검사·이력서 검토·직업 탐색과 의사결정을 지원합니다. UMStepUp 2026은 기업 부스·현장 면접·멘토 상담을 제공했고, UM의 UMCIR·GECC·CITRA는 산업계와 인재개발 등을 논의했습니다. 이런 기반을 학생 자신의 경험 기록으로 더 활용할 수 있을지 질문합니다. 기존 도구의 부족을 단정하지 않습니다.')
p=d.add_paragraph();link(p,'GECC 진로상담 공식 안내','https://gecc.um.edu.my/news/career-advising-gecc')
p=d.add_paragraph();link(p,'GECC 검사·진로 자료','https://gecc.um.edu.my/career-assessment-tools')
p=d.add_paragraph();link(p,'MyNext University 공식 기능 안내','https://www.mynext.my/university')
p=d.add_paragraph();link(p,'UMStepUp 2026 공식 소개','https://um.edu.my/news/gecc-drives-umstepup-2026-empowering-students-with-industry-insights')
p=d.add_paragraph();link(p,'UM의 UMCIR·GECC·CITRA 산업계 협의','https://um.edu.my/news/universiti-malaya-strengthens-industry-collaboration-through-engagement-with-becton-dickinson')
para(d,'일정은 기존 11월27일 미팅 준비 기록 기준: 한국 13:00–14:00 / 말레이시아 12:00–13:00. 최신 초대장 변경 여부는 이 문서 작성에서 재확인하지 않았습니다.')

for i,f in enumerate(DATA['faq']):
    heading=d.add_heading(f"Q{i+1:02d}. {f['qko']}",1)
    if i%2==0:heading.paragraph_format.page_break_before=True
    p=d.add_paragraph(f['qen']);p.runs[0].italic=True
    para(d,f['ako'],'한국어 답변')
    para(d,f['aen'],'English answer')
    p=para(d,f['note'],'내부 확인');p.paragraph_format.space_after=Pt(14)
    for r in p.runs:r.font.size=Pt(10)

d.add_heading('우리가 GECC에 확인할 질문',1).paragraph_format.page_break_before=True
questions=[('학생들이 현재 가장 많이 사용하는 도구는 무엇인가요?','Which assessment resources do students currently use most?'),('상담 이후 학생은 어떤 자료를 만들거나 행동하나요?','What does a student usually produce or do after advising?'),('기존 자료에 더해 어떤 산출물이 유용할까요?','What additional student output would be useful to your advisers?'),('첫 시범에 적합한 학생군과 학과는 어디인가요?','Which student group or faculty would be suitable for a first pilot?'),('영어로 충분한가요, Bahasa Malaysia가 필요한가요?','Would English be suitable, or would Bahasa Malaysia be required?'),('현지 직무 예시를 누가 검토할 수 있나요?','Who could review the local role examples?'),('검토 부서와 승인 절차는 어떻게 되나요?','Who should review the pilot scope and proposed data handling?'),('성공 기준과 다음 논의 날짜를 정할 수 있나요?','What would justify continuing, and when should we meet again?')]
for ko,en in questions:
    para(d,ko);p=d.add_paragraph(en);p.runs[0].italic=True
d.add_heading('확인이 필요한 질문을 받았을 때',1)
para(d,'정확한 범위를 확인한 뒤 서면으로 답변드리겠습니다. 어떤 요건을 우선 검토하면 좋을까요?')
para(d,'We would like to verify the exact scope and respond in writing. Which requirement should we prioritise?')
d.save(ROOT/'UM_GECC_예상질문_한영답변.docx')

# Private presenter script. Not for distribution.
n=newdoc('UM GECC 미팅 한영 발표 대본','기존 대학 제안서와 영상 기반 / 소개 자료와 같은 순서')
para(n,'미팅 목적: GECC가 이미 연결하는 개별 상담과 기업 만남을 존중하며, 학생의 경험을 자신의 진로 근거로 남기는 활동 하나의 적용 가능성을 논의합니다. 제품 화면 예시·제안 활동·가상 산출물을 실제 운영 실적과 구분합니다.')
n.add_heading('01. 경험을 나만의 커리어 근거로',1)
para(n,'GECC의 개인 상담과 기업 만남을 연결하는 접근이 인상 깊었습니다. 오늘은 그 강점 위에서 학생 경험을 구체적인 진로 근거로 남기는 활동을 함께 살펴보고 싶습니다.')
para(n,'We appreciate how GECC connects individual guidance with direct employer exposure. Today we would like to explore how students could turn these experiences into personal career evidence.','English')
for i,r in enumerate(DATA['slides']):
    n.add_heading(f"{i+2:02d}. {r['ko']['title']}",1).paragraph_format.page_break_before=True
    para(n,r['ko']['subtitle']);para(n,r['cueKo'],'발표자 메모')
    para(n,r['en']['title'],'English')
    v=r['en'];sent=[]
    if 'rows' in v:sent=['. '.join(row)+'.' for row in v['rows']]
    else:sent=v.get('left',[])+v.get('right',[])
    for line in sent:para(n,line)
    para(n,r['cueEn'])
n.add_heading('클릭해서 여는 기존 자료',1)
para(n,'발표자 참고용 링크입니다. 기존 영상에는 이번 대학 적용안과 다른 직무 비교·이전 활동이 포함될 수 있습니다. 이번 자료의 승인된 실시간 시연으로 표시하지 않습니다. 전체 영상의 연속 재생·오디오 검수는 이번 작업에서 수행하지 않았습니다.')
links=[('영문 대학 제안서','https://goldensge22-design.github.io/feelgood-app/proposal-v2%20%281%29.html?lang=en&audience=university#home'),('영문 대학 소개 영상 v8','https://goldensge22-design.github.io/feelgood-app/proposal/videos/feelgood-university-job-analysis-en-v8.mp4'),('성인 영문 시연 영상 v5','https://goldensge22-design.github.io/feelgood-app/proposal/videos/FeelGood_NUVIA_Adult_Walkthrough_EN_v5.mp4')]
for label,url in links:p=n.add_paragraph();link(p,label,url)
n.save(ROOT/'UM_GECC_한영_발표대본.docx')
print('Created two DOCX files. FAQ entries:',len(DATA['faq']))
