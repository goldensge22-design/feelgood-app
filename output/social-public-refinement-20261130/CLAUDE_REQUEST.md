# 기존 공개 글 5편·Instagram 캡션 수정보완 기획

사용자 실행 요청: 기존 올린 글들을 SOCIAL_CONTENT_RULES v1.6으로 수정보완. 먼저 docs/marketing/SOCIAL_CONTENT_RULES.md, output/social-editorial-audit-20261130/QUALIFIED_BENCHMARK_REVIEW.md와 ADOPTION_AND_STATUS.md, output/social-live-revision-20261130/blog-revisions/*.txt, CLAUDE_COPY.json을 읽어라. 공개 문안만 읽고 비공개 자료는 탐색하지 말라. 이번 응답은 실제 원고와 이미지 배치 기획이며 독립 웹 확인이 아니다.

5개 블로그: my-path(224497832657), early-talent-ai(224498051034), ai-cover-letter(224498067056), institution-cover-letter(224498134336), international-strengths-en(224498215576). 기존 URL·주제·출처·정확한 제품조건을 유지한다. 전체 원고를 더 유용하게 보강하되 모든 글을5단계·같은3줄기록으로 만들지 말라. 각 글마다 다른 전개(개인 경험 심화/부모 대화/전후 문장 비교/지도 면담/EN기관 운영)를 선택. 사소한 제목 변경만으로 완료하지 말라. 원고당 한국어700~1200자 정도의 유용한 설명을 추가할 수 있으나 분량 채우기 금지, 영어는 자연스러운 동등 설명. 초등 글은 D-CAS 추천/가격 없음.

Instagram은 게시한 카드에 대한 교체/추가 기능을 수정 화면에서 확인하지 못했다(캡션/태그·사진삭제만 있음). 기존 사진을 삭제하지 말고 5주제 KO/EN캡션을 제시(초등·AI자소서·기관·개인길KO,초등EN·AI자소서EN·기관EN;총7종). 카드 이미지를 교체했다고 주장하지 않는다. 기존 카드와 충돌하지 않는 보충 설명/선택 기준/한 실제 행동을 넣고 카드 전체 목록을 되풀이하지 말라. 블로그 연결은 실제 해당 원본URL 하나로, 기관EN도 lang=en 제안URL이 기존 원고에 있으면 그대로 유지. 새로운 미제공자료·자동DM·센터권한 약속 금지.

디자인 기획: 가로1280x720 블로그 본문 도구 이미지5개, 제목이 아닌 실제 장면/완성된가상예시를 담는다. 기존사용승인 AI사진4개(부모아이활동,부모기록,학생작업대,학생교사대화)를 다시 활용 가능. 사진을 화면의55~65%로 크게 보이고 사진속 행동과 짧은 말풍선/번호/주석의 연결을 명확히 할 것. 나머지영역에는 적은 핵심정보와 작성 예시. 큰 사각형에 긴 문단 나열/빈칸만 있는 양식 금지. 분위기만 다른동일레이아웃 반복 금지. 한국어이미지하단정확히 AI활용 이미지28px 유지(EN도한국어동일). 제목기준76px고딕은표지, 본문도구는정보밀도에맞는가독성. 기존전용표지는유지하고 본문이미지1장을새도구로교체하는안. 타사장면복제금지.

응답은 마크다운 없는 단일 JSON: {blogs:[{id,title,blocks:[{type:'lead'|'heading'|'paragraph'|'quote'|'list'|'image'|'link',text,items?,href?,imageRole?}],emphasis:[{exactText,color,bold,role}],tags:[],imagePlan:{photo:'parent-activity'|'parent-journal'|'application-desk'|'application-discussion',layout:'scene-bubbles'|'annotated-desk'|'dialogue'|'before-after'|'evidence-path',headline,bubble,labels:[],example}}],captions:[{id,language,text}],notes:[]}. 不要修改文件，只输出JSON。blogs每个title/body从既有文本改善，emphasis每篇3~6个有实际角色的短文本，blocks必须包含这些exactText。5篇imagePlan的layout不能全相同。links继承现有原稿，别把HTML/Markdown当作实际排版已应用。最新商品条件/AI限制见规则。
