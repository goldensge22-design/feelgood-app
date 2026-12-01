# 미팅용 제안서 제작 인계

2026-12-02 사용자 명시 요청으로 이 작업을 별도 고정 채팅 「미팅용 제안서 제작」으로 옮긴다. 이 문서는 완료 보고가 아니라 이어서 제작·검수를 마칠 수 있는 상태 기록이다.

## 요청과 대상
내일 말레이시아 대학 온라인 미팅용으로 기존 프로그램 제안서·영상 기반 한글·영어 소개 자료, 대학 특성과 적용안, 별도 예상질문 Word 파일 제작. 대상은 「자동 마케팅」 채팅의 Universiti Malaya GECC(Graduate Employability and Career Centre). 기존11월27일 기록의 일정12월3일 KST13–14/MY12–13. 참석·Meet링크 최신 초대장은 재확인하지 않음.

## 현재 산출물
이 폴더 content.json은 한영13개 본문슬라이드+20개FAQ의 원고. build-slides.mjs는 Artifact Session용 callback batch, build-documents.py는 Word작성기. 원고 한국어 LAB 우측 열은 koExtra에 있고 builder가 병합한다.

소개 자료는 클라우드 Spaces에 각각 표지 포함14장까지 저장했다. 아직 전체 렌더·문장 넘침·모든 페이지 시각 검수 전이다. 다른 새 덱을 만들지 말고 이 두 덱을 연결해 마무리한다.
- EN page_id page_b0ef88399ec88191a3cdc9b8a5668c2e / artifactRef artifact_external_abd171c1-4179-4b84-910d-e4a0868530de
- KO page_id page_6c648f4d6da0819196008ac47894dd3b / artifactRef artifact_external_de712cf5-4a8a-4f72-81eb-0a0d6f73fdf7
- Artifact 세션이 새 채팅에서 없으면 connect_spaces_artifact로 같은page를 다시연결. create하지 않는다. 표지는 기존 네이비·블루·오렌지 대학제안서의 간결한 스타일을 참조했다.
- 자료의 현재 표지는 텍스트형, 본문은 두열 설명/편집가능 표형 도형. 아직 실제 영상 프레임·제품 이미지 추가는 미완료. 이미지/핵심화면을 더해 개선할 수 있다.

Word 파일:
- UM_GECC_예상질문_한영답변.docx : 예상질문20개, 각 한국어답변/영어답변/내부확인, 우리가 물을질문8개. NativeWord로 PDF13페이지 export. 첫3페이지 눈검수에서 **2페이지가 완전한 빈페이지**임을 발견했다. 반드시 build-documents.py를 수정해 불필요 빈페이지 없앤 후 다시생성·렌더한다. 현재 파일을 최종본으로 전달하지 말 것. 문서 첫페이지가 거의 꽉 차서 pagebreak paragraph가 다음페이지로 밀린 것이 의심됨. paragraph before/after 또는 첫본문 page_break_before로 수리.
- UM_GECC_한영_발표대본.docx : 소개 자료 순서의 한영발표대본, 클릭가능 기존영상/제안서 링크. NativeWord PDF6페이지. 시각검수 아직 안함.
- rendered/에 두PDF와 각page별PNG(110dpi)19장. 중간 렌더는 사용자 최종전달 대상 아님.
- render-word.ps1은 Word COM을 Visible=false로 새인스턴스에서 열어 readonly PDFexport. 일반sandbox에서는 E_ACCESSDENIED였으나 require_escalated로 성공. user document creation 범위에 필요한 렌더링이며 자동검토 승인됨. 시스템 Word실행파일 C:/Program Files/Microsoft Office/root/Office16/WINWORD.EXE. bundledLibreOffice는 Windowsruntime에 없음. NativeWord로 실제DOCX를 렌더했음. 확인한 것 이상 완료로 표시하지 말것.
- Python bundled C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/python/python.exe ; PYTHONIOENCODING=utf-8. docx/PIL/reportlab/pdf2image 있음,bs4/fitz/cv2/imageio_ffmpeg없음. Poppler Library/bin은 같은runtime dependencies/native/poppler/Library/bin.

## 근거·원본
현재 root checkout codex/enterprise-scoring-rules / fc97bb2d3c048b8eb23090e559c0a0fd63285fd9 / origin https://github.com/goldensge22-design/feelgood-app.git. 다수 기존 dirty/untracked는 보존. 본작업은 output/um-gecc-meeting-20261203만 신규작성. 앱·결과지·기존번역 수정 없음. 커밋/push/배포 안함. 규칙 변경 없음, 완료시QA/변경기록 필요.

- 기존미팅조사 output/marketing-automation-20261125/malaysia-meeting-20261203/UM_GECC_미팅준비_조사브리프.html,English_Meeting_Cue_Card.txt,VERIFICATION_AND_HANDOFF.txt.
- 대학2쪽 KO/EN PDF 및 builder output/buyer-strategy-review-20261125/.
- 현재 로컬 제안서 proposal-v2 (1).html (다른작업의 dirty내용 보존). 대학기본D-CAS+CAREERLAB+PLANNER, HISTORY선택, KIDS어린이. MYNUVIA·자소서·나의기록/공간은 프로그램구성과 포트폴리오가치로 설명하되 운영QA완료와 구분.
- output/proposal-school-video-20261202/proposal/videos/feelgood-university-job-analysis-en-v8.mp4,ko-v7, FeelGood_NUVIA_Adult_Walkthrough_EN_v5.mp4,KO_v4.mp4. 영상은 아직 이번작업에서 실제연속재생/오디오청취 검수하지 못함. 파일명을 확인한 것과 시청완료를 혼동하지 말것. 추가비용 제작·수정 요청 아님. 기존영상을 참고하되 재편집하지 않는다.
- 같은폴더 proposal/images/에는 기존영문프리뷰·스크린샷·한서대블러이미지. view_image로 walkthrough-adult-lab-en.png,walkthrough-adult-planner-en.png,FeelGood_NUVIA_Adult_Walkthrough_EN_v5.jpg 열어봄. 모두 ENGLISH PREVIEW 표기있어 현재라이브운영증거로사용금지.
- output/social-benchmark-20261201/PROGRAM_SPACES_SOURCES.json, digital-screen-references/adult-my-records-public-demo.png : 공개 합성데모·실제학생자료없음. 이image열람함, 빈기록+프로파일예시. 미래소재확인용이며 성과기록증거아님.
- 현재 deliverables/kpass-voice-generator-desktop junction은 H:/FeelGood_C_Archive_2026-11-27/deliverables/kpass-voice-generator-desktop 에 연결됐으나 unavailable. 이전빌더의ffmpeg도그안. G드라이브에이전아카이브있으나깊은rg스캔아직결과없음. FFmpeg찾느라 과도한전체탐색말고 필요시 기존영상제작챗/메타데이터에서경로확인.

## 공식 웹 재확인 2026-12-02
- https://gecc.um.edu.my/news/career-advising-gecc : 진로계획/검사/CV/직업기회/의사결정, MohdIzzatiRezuan 상담사목록. 구매권한·실사용량미확인.
- https://gecc.um.edu.my/career-assessment-tools : MyCPP/MyNext/MBTI(button16personalities)/O*NET. O*NET미국자료. 공식MBTI라이선스단정금지.
- https://gecc.um.edu.my/students : 학생지원자료.
- https://www.mynext.my/university : UM목록,5psychometrics,CV·인턴십,CareerExplorer,진도관리. 기존도구는검사이후기능없다는주장금지.
- 공개제안서URL webopen실패. 현재접근성확인완료아님.

## Claude 검토
기존11/27 두실제세션은21b850f6-ef57-4de0-9612-00cdbcfbe7d0,c609d9d2-f8ca-4a79-8940-6a7cbd9838d0. 당시Claude는웹도구없어원문직접조사않음. 새버전검수로재사용하지않음.
현재 content.json과 CLAUDE_REVIEW_REQUEST.md를 task범위manifest로 CLI요청했으나 **실패**. claude-review/receipt와response원문존재. session f8d5d34c-99b1-4843-ab24-bf0822632ff7 / cli-failed / connection_failed ENOTFOUND / cost0 / 응답검토미수신. 보통sandbox네트워크제한가능성. 인과원인단정말고 require_escalated로 같은runner를재시도해볼수있음. 자동검토거절이면정확히보고. 중복완료요청아니므로기존실패receipt유지.
명령 ./scripts/invoke-claude-review.ps1 -PromptFile output/um-gecc-meeting-20261203/CLAUDE_REVIEW_REQUEST.md -SyncConfig output/um-gecc-meeting-20261203/claude-sync.json -OutputDir output/um-gecc-meeting-20261203/claude-review -TimeoutMinutes5. config manifests current. content변경하면node scripts/sync-ai-rules.mjs --config ... 재생성후검토.

## 남은 완료 작업
1. 현원고Claude검토재시도,실제수신·수정·필요재검토기록.
2. FAQ빈페이지수정,DOCX재생성/실제Word렌더,양쪽Word모든페이지PNG시각검수(현재FAQ1~3만검수,2는blank).
3. 두live소개덱각14장 render·모든슬라이드검수,긴영어문장줄넘침수리. 필요한기존샘플화면/영상참고보강. 같은페이지수정.
4. 최신기능/기획/미검수상태와대학적용가설·성과보장구분,현지화·가격·SSO/법률약속금지. 공개슬라이드에개인정보유출경고문구추가안함. privateFAQ의데이터질문답변은포함.
5. 이작업만GitHub보존검토·실제상태기록,다른dirty스테이징금지,배포없음. C정리규칙은최신필요파일/검수증거삭제금지.
6. 최종한영소개livepage각각과FAQWord,추가한영대본Word를사용자에게정확한링크로제공. 아직최종완료선언하지않았음.

## 새 채팅 범위
이전채팅 「말레이시아 미팅 동시통역 사이트 찾기」는통역서비스문의용으로남겨두고,제안서제작은새고정채팅에서계속. 새채팅생성은사용자가명시요청했음. 추가사용자확인없이승인범위작업완료까지계속.
