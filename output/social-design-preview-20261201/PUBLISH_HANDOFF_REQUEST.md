# Claude 최종 게시 전달 점검 — 승인 디자인 변경 금지

사용자가 현재 시안의 이미지·문장을 좋다고 저장 요청했고, 이제 “올려줘. 수정된 최신본은 두고 동일한 이전 버전은 지우고”라고 게시·구버전 정리를 승인했다. 최신역할: Claude가 기획·디자인·문안·이미지 제작 총괄, Codex는 전달 승인본 업로드·실제 반영 확인만 한다. Codex 새 이미지 생성·카피 창작 금지.

읽을 것: docs/marketing/SOCIAL_CONTENT_RULES.md v1.8, 이 폴더 CLAUDE_PLAN.json/REVIEW_MANIFEST.json, images/instagram-1.png 및 images/instagram-2.png. 후자2개는 실제 생성돼 사용자가 좋아한 검수 보드이며1374×1145 크기이다. 이미지 Read가 불가능하면 좌표는 제공 치수에 따른 산술임을 표시한다. 새 디자인을 생성하지 말고 **승인된 보드6칸을 그대로 잘라 게시 준비**하는 지시만 줘라. 원본·글자·색·배치 바꾸지 않는다. 3열2행의 흰 바깥 여백/칸 사이 여백만 제외한6개 crop rectangle을 이미지별로 JSON 좌표로 반환하라. 1080×1350 게시파일로의 보간 확대는 새 디자인이 아닌 게시 규격 준비임을 기록하고 원본 해상도 한계도 기록한다. Codex는 이 좌표를 따른 파일 분리만 수행한다.

블로그는 기존URL에 **본문을 최신 승인본으로 교체**하여 동일 주제 중복을 남기지 않는다. AI자소서 https://blog.naver.com/feelgood9933/224498067056, 초등 https://blog.naver.com/feelgood9933/224498051034 . 원고/이미지/강조어는 CLAUDE_PLAN.json 그대로 유지. 블로그A CTA가 교체대상 동일URL을 ‘이전 글’이라 가리키고 있어 자기참조가 된다. 링크 대상을 새로 만들거나 광고문안을 창작하지 말고 이 문장만 삭제해 자기참조를 없애는 최종 전달 지시를 달라. 블로그B도 같은자기참조 CTA삭제. 핵심 내용·제목·이미지·본문기획 불변. 인스타캡션의 기존블로그링크는 이 주소가 그대로유지되므로 유지한다.

캡션B와 블로그B CTA의 ‘5분 대화’는 실제 공개원문에서5분을 확인하지 않았다. 승인된 핵심을 바꾸지 않는 사실 정정으로 ‘놀이 뒤 대화 예시’로만 바꾸는 최종captionB를 반환하라. captionA는 그대로. 가격/제품조건/기능약속/새근거추가금지. 블로그추가주제·영문은이번범위아니다.

정확히JSON만 반환: {status:'handoff-ready'|'needs-attention',roleConfirmation,sourceImageReview:'actual-read'|'provided-dimensions-only',exports:[{id:'instagram-1',rectangles:[{x,y,width,height},...6],targetWidth:1080,targetHeight:1350},...],blogInstruction:{retainApprovedBody:true,removeSelfReferentialCtaBlocks:true,canonicalUrls:[...2]},captions:[{id:'instagram-1',caption},{id:'instagram-2',caption}],limitations:[],changesFromApproved:[]}. 모든변경범위는자기참조CTA삭제와미확인5분한정어삭제뿐이다. 파일수정이나공개게시를하지말고최종전달명세만반환.
