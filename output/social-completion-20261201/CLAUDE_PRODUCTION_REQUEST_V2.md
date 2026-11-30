# 최신 범위 v2 — 최초 요청은 사용자 범위 변경으로 중단됨
이 요청은 최초 e49700a3 세션의 재전달이며 그 세션은 산출물 생성 전에 중단했다.
사용자 최신 확정: Instagram 하루 국문 최대2·영문 최대2, 블로그 국문 최대2편. **영문블로그는제작하지않는다.** 현재국문2IG와2blog는이미12/1공개되어추가국문게시금지. 네제작물6IG세트중 `essay-en`,`parent-en`은12/1의남은영문2슬롯에만게시가능. 나머지 `path-ko`,`path-en`,`institution-ko`,`institution-en` 4IG와국문2blog는12/2용완성본검수패키지로만준비(새날짜사용자검수후게시). 날짜별manifest·예정일·현재게시허용여부도명시하라. 미래분을공개완료로기록하지말라. 모두Claude가직접제작하고Codex는업로드만한다. 재전달요청은이폴더산출물중복요청방지와원본보호원칙을지킨다.
먼저 SOCIAL_CONTENT_RULES.md v1.9를 읽고 이 머리말을 아래의 이전 계획보다 우선한다. 아래6IG는그대로만들고, blog는path-ko/institution-ko2편만만든다.
# Claude 총괄 최종 콘텐츠 제작 — 최근4주제 국영문 누락 완성

## 사용자 승인과 역할
사용자가 모바일 실제화면에서 최근 게시물의 중복·구디자인을 지적하며 “중복된 내용은 모두 지우고, 제작안한 내용은 새롭게 만든 규칙으로 클로드가 만들어서 올려줘. 영어버전도 제작안한건 하고 블로그도 마찬가지야”라고 했다. 이번4주제 배치의 제작·게시·교체/중복정리를 직접 승인한 지시다. 미래 새소재 포괄승인은 아니다. 앞선 “너는 올리는 역할만”에 따라 **Claude가 실제 문안·디자인·게시용 이미지까지 제작하여 파일로 전달**, Codex는 업로드/공개검증/허용된 이전판정리만 한다. 네가 할 작업은 기획안 출력만이 아니라 이 폴더 아래 최종 파일의 실제 작성·렌더·QA다.

## 엄격한 작업 경계
- 쓰기·파일 생성·렌더 출력은 현재 작업 폴더 `C:/Users/golde/GitHub/feelgood-app/output/social-completion-20261201/` 아래만. 다른 폴더·제품·검사결과·학생자료·원본은 수정/삭제하지 말라.
- 공개 게시, 로그인, 외부 연락, git, 패키지 설치, API 키/계정정보 읽기 금지. 네가 쓸 수 있는 도구는 Read/Glob/Grep/Write와 제한된 PowerShell 렌더 실행뿐이다.
- 새 실사 생성 API 대신 **기존 승인된 AI 실사 자산을 활용한 네이티브 편집 디자인**을 Claude가 직접 완성한다. 타사이미지·인터넷다운로드 금지. 기존이미지를 색만바꾼 자동템플릿으로 반복하지 말라. 새 사진을 생성했다고 기록하지 않는다. 코드로 만든 벡터/타이포/사진합성 디자인의 실제 제작자는 Claude다. Codex에게 디자인 결정을 남기지 않는다.

## 먼저 읽고 이미지도 직접 보기
절대경로 기준 repo=`C:/Users/golde/GitHub/feelgood-app/`.
1. `docs/marketing/SOCIAL_CONTENT_RULES.md` v1.8(Claude총괄/Codex게시)과 v1.5~1.7의 유효 제작/상품/자료/승인 규칙. 독립 웹 검수처럼 말하지 말라.
2. `output/social-design-preview-20261201/CLAUDE_PLAN.json`, `PUBLISH_HANDOFF.json`, `PUBLICATION_LEDGER.json`.
3. `output/social-design-preview-20261201/images/instagram-1.png`, `instagram-2.png` **직접 Read하여** 사용자가 좋아한 밝은 실사+굵은글씨+코랄/코발트, 숲초록/살구 강조와 여백·콜라주·대화·기록·전후 구도 차이를 본다.
4. `output/social-public-refinement-20261130/INSTAGRAM_COPY.json`, `FINAL_COPY.json`의 my-path/institution 본문과 국영문 대응.
5. `output/social-editorial-audit-20261130/ADOPTION_AND_STATUS.md`, `output/social-live-revision-20261130/DESIGN_OBSERVATIONS.md`는 기존조사 근거·한계다. 새 웹조사 완료라고 주장하지 말라.

## 현재 공개 상태 / 만들 목록
2개 국문 최신판은 **유지하고 다시 만들지 않는다**:
- AI자소서 IG DgYdSpNkn5D / blog224498067056
- 초등놀이관찰 IG DgYdbPMkogr / blog224498051034

아래 **인스타6세트 ×6장 =36장** 실제 게시PNG1080×1350과 캡션:
1. `essay-en`: 위 AI국문 최신6카드와 의미/순서/예시가 같은 영문. 표지 “AI polished the words. Is your story still there?” 감성유지. 교체대상 DgXtEYVEuzY.
2. `parent-en`: 위 초등국문 최신6카드와 같은 영문. 표지 “In the AI age, what does your child love?” 감성질문. 교체대상 DgXtVISknay.
3. `path-ko`: “제도가 바뀌어도 나만의 강점을 찾는다면 길을 잃지 않습니다.” 핵심 감성 문구 유지, 최근 경험1개→몰입/해결방법/다음행동의3질문→완성된가상기록→실제경험과자기이해. 교체대상 DgXtq-nkumA.
4. `path-en`: path-ko와 같은 순서/의미/사례 영문. 기존신규대응판없음.
5. `institution-ko`: “자소서 지도에 어려움이 있으신가요?” 학교·학원·진로코칭 지도자용. 추상강점→실제장면질문→학생말→행동기록→공식지원처키워드연결→학생주도작성. 교체대상 DgXtbyMEsiU.
6. `institution-en`: 기관KO와 같은 순서/예시의 영문. 표지 “Struggling to hear the student's own voice?” 등 감성질문. 교체대상 DgXtjevEq1c.

아래 **국문 블로그2편**만 완성 문안·선택강조·태그·가로전용이미지 각2개 실제JPEG(1280×720이상)·게시용HTML로 제작한다:
- path-ko: 기존224497832657에 교체할 다음날 검수용
- institution-ko: 기존224498134336에 교체할 다음날 검수용
영문 블로그의 제작·신규게시·기존글수정은 하지 않는다. 기존영문기관블로그224498215576은 읽기전용으로 유지한다. 이미완성된국문최신2블로그도그대로유지한다.
교체블로그는 같은URL을 유지하므로 **자기자신을 ‘이전글’이라부르는 CTA/삭제될옛버전링크 금지**. 신규영문블로그URL은미정이므로 인스타캡션은 현재 유지되는각국문블로그 링크를 ‘Korean guide’로 정확히표시하거나 검증된EN기관블로그224498215576을 기관EN에만 사용한다. 미정URL을 만들어내지 말라. 영문 기관제안은 필요시 기존공개제안서 `https://goldensge22-design.github.io/feelgood-app/proposal-v2%20%281%29.html?lang=en#home`. 새CTA나개인결과토큰·직접체험식별자추가금지. 주CTA1개만.

## 고정 상품/내용 경계
초등은놀이/관찰/아이말그대로/다양한경험. D-CAS초등추천금지, 점수·뇌유형·입시/성적보장·조기재능확정금지. AI자소서는개인의실제경험·행동근거와공식채용공고/학과공식목표·문항의키워드연결,해당기관AI기준준수. 제품이키워드자동분석·자소서자동작성한다고약속하지말라. 미완성HomeAI등현재기능으로광고금지. 가격은이번배치모두생략. D-CAS언급은만13세이상자기이해출발점만. 공개개인정보유출/주의경고금지. 실제학생자료사용금지. 창작예시는명시. 뉴스/새통계추가금지. 블로그1300~1900한국어글자또는영문600~850단어정도는내부목표(억지분량금지). 태그5~8개실제관련성기준,검색량추정금지.

## 이미지 소스 (모두 읽기 전용)
고해상도·글자없는 승인AI실사4개:
- `output/social-live-revision-20261130/photos/application-desk-complete.png`
- `output/social-live-revision-20261130/photos/application-discussion-complete.png`
- `output/social-live-revision-20261130/photos/parent-activity-complete.png`
- `output/social-live-revision-20261130/photos/parent-journal-complete.png`
승인된새보드/가로이미지6개도실제디자인참고가능. 그 이미지의글자를지우거나다시생성했다고하지말라. 소스사진고유장면을살려콜라주·사진크롭·레이아웃을만들되같은사진동일구도반복을피한다. 부모는따뜻하고밝게,경험은선명한아이보리/코발트/코랄,기관은밝은에디토리얼·녹청/버밀리언등 독립시각문법을직접정하라.

## 디자인 통과 기준 (실제 최종파일로 검수)
- 인스타표지는전체실사+큰중앙감성제목. 하단고정색띠·남색오버레이반복·흰문단목록반복금지.
- 각세트본문은최소4다른구조(대화/전후비교/완성메모/사진주석/흐름/편집노트). 색만바꾸면탈락.
- **강조어는실제글자에서다른색과굵기**. 각이미지별exactText/hex/역할을자료에기록. 제목96px Noto Sans KR Black,본문36px,하단24px `AI활용 이미지` 정확히. 영문에도한국어하단유지. 렌더넘침시글씨일괄축소금지,문구길이/줄바꿈/배치를Claude가해결.
- 블로그1280×720이상가로표지+본문예시2장/글,IG세로카드복사금지. 본문은중립색+핵심문장/단어선택강조. HTML제목/본문/이미지순서명시.
- 창작예시유도칸은빈칸만아닌완성된가상기록. 얼굴위문구/선택강조누락/단어잘림/하단AI표기잘림실제확인.

## 직접 제작·출력 파일 계약
이 폴더에 Claude가 **직접 Write**:
1. `FINAL_CONTENT.json`: {instagram:[{id,topic,language,title,caption,cards:[{number,title,body,layout,emphasis,photoSource}],files:[...6relativePNG],replaces:[postIds]}...6],blogs:[{id,topic,language,title,existingUrl:null|string,blocks:[{type:'p'|'h2'|'quote',text}],emphasis:[{text,color}],tags:[],images:[...2relativeJPEG],htmlFile}...2],designRegistry:[],limitations:[]}.
2. `render-final.ps1`: System.Drawing의기존설치폰트/고품질사진크롭/단어별강조텍스트로40이미지를직접렌더하는완성코드. **모든출력은현재폴더하위만**. 소스삭제/네트워크/프로세스실행/레지스트리변경금지. 폰트넘침검출,최종이미지크기/파일해시QAJSON생성. 텍스트를네이티브로명확히렌더한다. 사진/구도/색/강조결정은너가최종작성한다.
3. 실행할 정확한 Bash 명령: `powershell.exe -NoProfile -File render-final.ps1` (현재작업폴더에서). 허용된명령외쉘실행금지. 렌더실패는너가코드/원고를수정하고같은명령으로완료한다. 설치/외부변경금지.
4. `FINAL_PRODUCTION_QA.json`: 실제36IGPNG+4blogJPEG존재·크기·해시·원고파일·자체확인범위·QA한계·수정내역. 각세트대조용contactsheet도원한다면네가만들되별도미리보기이며게시용파일수와섞지말라.
5. `DELIVERY.json`: 최종파일경로/개수,아직공개게시하지않았음,Claude실제제작/도구실행상태. 원고만만든뒤이미지완료라고하지말라.

한국어·영어대응의정확성과실제이미지가독성을우선한다. 기존의두승인국문주제완성본은덮어쓰지말고새누락6세트만만든다. 게시ID/URL새로발명금지. 실제파일과렌더명령이완료되면응답은짧은JSON {status,files,counts,qaLimitations}만반환. Codex가직접업로드한다.
