import fs from 'node:fs';
import path from 'node:path';
const base = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1'));
if(fs.existsSync(path.resolve(base,'../social-writing-rules-20261130/APPLICATION_AUDIT.json')))throw Error('These manuscripts have newer writing-rule edits. Use current content/ files; do not regenerate them from the historical baseline.');
let src = fs.readFileSync(path.join(base,'CLAUDE_PLAN_RESPONSE.md'),'utf8');
const replacements = [
 ['초등 시기의 강점은 대답보다 행동에서 먼저 보이니까요.','초등 시기에는 아이의 놀이와 행동에서도 관심과 강점의 단서를 살펴볼 수 있어요.'],
 ['세 장면이 모이면 / 아이가 반복하는 방식이 보여요.','여러 장면을 모으며 / 반복되는 방식이 있는지 살펴봐요.'],
 ['관심이 \'공간 구성\'으로 좁혀져요.','공간 구성에 관심이 있는지 / 다음 활동으로 살펴봐요.'],
 ['30분이면 충분해요.','우선 30분 정도 작게 시작해요.'],
 ['가까워집니다.','가까워질 수 있습니다.'],
 ['그래서 초등 시기에는 질문보다 관찰이 먼저입니다.','초등 시기에는 대화와 함께 일상 행동을 관찰해 보는 방법도 있습니다.'],
 ['많은 아이가 "몰라" 하고 어깨를 으쓱하거나, 최근에 칭찬받은 과목 하나를 말하고 끝냅니다. 아이가 자기 강점을 모른다기보다, 아직 그것을 말로 정리해 본 경험이 적은 경우가 많습니다.','아이가 "몰라" 하고 어깨를 으쓱하거나, 최근에 칭찬받은 과목 하나를 말하고 끝낼 때도 있습니다. 이 대답만으로 아이에게 강점이 없다고 판단할 필요는 없습니다. 아직 자신의 경험을 말로 정리하는 중일 수 있으니까요.'],
 ['활동마다 30분에서 한 시간이면 충분하고, 결과가 멋질 필요도 없습니다.','활동은 30분 안팎의 작은 시도로 시작하고 학생의 상황에 맞게 조절해 보세요. 결과가 멋질 필요도 없습니다.'],
 ['이 네 칸은 학년이 올라갈수록 의미가 커집니다.','이 네 칸을 다음 활동에서도 다시 사용해 볼 수 있습니다.'],
 ['확인한 사실이 \'이후 아침 근무자가 재료 부족을 덜 이야기했다\' 정도라면 그것을 쓰고, 그 과정에서 배운 점을 덧붙이는 편이 면접에서 설명하기도 쉽습니다.','개선 여부를 확인하지 못했다면 결과를 추정하지 않고, 순서표를 제안하고 동료 의견으로 수정한 사실과 그 과정에서 배운 점을 적어 보세요.'],
 ['*(태그: 프로필 링크에서 정리표 보기)*','*(태그: 경험 한 줄을 동사로 바꿔보세요)*'],
 ['👉 프로필 링크에서 키워드-동사 정리표가 있는 블로그 글을 확인하세요.','✍️ 오늘 경험 한 줄을 골라 행동 동사가 보이도록 바꿔보세요.'],
 ['- **CTA:** 프로필 링크','- **CTA:** 경험 한 줄 고쳐 쓰기 (프로필 목적지 미검증이므로 링크 약속 보류)']
];
for(const [a,b] of replacements) src=src.split(a).join(b);
const igSection=src.split('## 3. 첫날 Instagram 3개 (각 6장)')[1].split('## 4. 블로그 3편')[0];
const igParts=igSection.split(/(?=### IG[①②③])/).filter(x=>x.trim().startsWith('### IG'));
const blogSection=src.split('## 4. 블로그 3편 (IG와 별도의 제목·전개·예시)')[1].split('## 5. 운영표')[0];
const blogParts=blogSection.split(/(?=### B[123] ·)/).filter(x=>x.trim().startsWith('### B'));
fs.mkdirSync(path.join(base,'content'),{recursive:true});
const metrics=[];
igParts.forEach((part,i)=>{
 const out='# Instagram '+(i+1)+' · 카드뉴스 문안·사진 기획\n\n상태: 원고 작성·Codex 보완. 이미지 렌더/공개는 미완료. 예정 운영일2026-12-01. 모든 AI 이미지 아래 정확히 `AI활용 이미지` 24px. 1~6장 모두 생성 사진의 문서·화면 글자는 읽히지 않게 하고, 정확한 카드 문구는 별도 편집한다. 중앙 제목 Noto Sans KR Black96px·본문35~36px.\n\n'+part.trim();
 fs.writeFileSync(path.join(base,'content',`instagram-${i+1}.md`),out);
 metrics.push({channel:'instagram',index:i+1,scriptReady:true,plannedCards:6,imageReady:false,published:false});
});
blogParts.forEach((part,i)=>{
 let out=part.trim().replace(/\(예상 약 [\d,]+자\)/,'').replace(/[ \t]+$/gm,'');
 const additions=[
 '**칭찬도 장면에 붙여 주세요**\n\n기록한 장면을 아이에게 읽어 줄 때는 "넌 원래 끈기가 있어"처럼 성격을 확정하기보다, "아까 탑이 무너졌을 때 밑을 넓혀 다시 해봤구나"처럼 실제 행동을 말해 보세요. 아이가 "그냥 해본 건데"라고 답해도 괜찮습니다. 부모의 해석에 동의하게 만들기보다 아이가 어떻게 생각했는지 듣는 시간으로 사용합니다.\n\n**다른 날의 모습도 함께 남깁니다**\n\n같은 놀이를 다음 날 싫어한다면 그 장면도 적어 두세요. 피곤했는지, 혼자 하고 싶었는지, 다른 재료가 궁금했는지 물어볼 수 있습니다. 잘된 장면만 모으면 아이의 다양한 모습을 놓치기 쉽습니다. 기록을 비교할 때는 아이를 다른 아이와 비교하기보다, 같은 아이가 상황에 따라 어떤 선택을 했는지 살펴보세요.\n\n',
 '**관심이 달라졌다면 표도 바꿔 씁니다**\n\n요리 영상을 보다가 촬영이나 편집에 더 끌린다고 말할 수도 있습니다. 그때는 처음 목표를 끝까지 밀어붙이기보다 다음 주 활동을 짧은 촬영이나 사진 순서 정하기로 바꿔 봅니다. 어떤 장면에서 관심이 옮겨 갔는지를 적으면 탐색 과정 자체를 설명할 수 있습니다.\n\n**결과물 옆에는 자기 말을 남깁니다**\n\n사진 두 장만 있으면 무엇을 배웠는지 알기 어렵습니다. "처음에는 비슷한 색만 골랐는데 다음에는 대비되는 색을 써보고 싶다"처럼 학생의 말을 덧붙여 보세요. 가족의 평가는 별도 칸에 적고 학생의 생각과 섞지 않습니다. 다음 활동은 그 기록을 읽고 학생이 직접 고르게 합니다.\n\n',
 '**같은 경험도 지원 역할에 따라 다시 읽습니다**\n\n가상 카페 사례에서 운영 업무를 지원한다면 확인 순서를 만든 이유를, 고객 응대 업무를 지원한다면 상대의 불편을 어떻게 듣고 설명했는지를 더 살펴볼 수 있습니다. 기업마다 같은 키워드를 쓰더라도 실제 맡을 일은 다릅니다. 공식 채용 공고의 담당 업무와 요구 역량을 함께 읽고 연결할 장면을 고르세요. 해당하는 경험이 없다면 문구만 억지로 맞추지 않습니다.\n\n**소리 내어 설명해 보는 마지막 점검**\n\n작성한 문장에서 "왜 그렇게 했나요?"를 하나 골라 답해 보세요. 내 기억으로 설명하기 어려운 표현이 있다면 당시 기록이나 결과물을 확인하고 문장을 고칩니다. 멋진 평가어보다 선택한 이유와 실제로 한 행동을 설명할 수 있는지가 점검의 기준입니다.\n\n'
 ];
 out=out.replace('**오늘 할 일 하나**', additions[i]+'**오늘 할 일 하나**');
 if(i===1) out=out.replace('**오늘 할 일 하나**','**다음 활동은 한 가지만 바꿔 봅니다**\n\n그릇과 재료와 배치를 한꺼번에 바꾸면 무엇이 달라졌는지 이야기하기 어려울 수 있습니다. 이번에는 그릇 색만, 다음에는 놓는 순서만 바꿔 보세요. 전후 사진을 함께 보며 학생이 느낀 차이를 한 문장으로 적으면 다음 선택의 근거가 됩니다. 이 기록은 학생 자신의 탐색 자료로 활용합니다.\n\n**오늘 할 일 하나**');
 const body=out.split('\n---\n')[1]?.trim()||'';
 const length=body.replace(/\s/g,'').length;
 fs.writeFileSync(path.join(base,'content',`blog-${i+1}.md`),'# Blog '+(i+1)+' · 독립 원고\n\n상태: 원고 작성·Codex 보완. 별도 가로 표지/본문 이미지·공개는 미완료. 예정 운영일2026-12-01. 제작 공통: 전용1280×720가로 표지와 모든 AI 생성 본문 이미지 아래 정확히 `AI활용 이미지` 28px. 표지 중앙 Noto Sans KR Black76px. 사진 속 문서·화면 글자는 읽히지 않게 하고, 표·정확한 제목은 별도 편집한다.\n\n'+out);
 metrics.push({channel:'blog',index:i+1,charsWithoutWhitespace:length,scriptReady:true,imageReady:false,published:false});
});
fs.writeFileSync(path.join(base,'CONTENT_STATUS.json'),JSON.stringify({date:'2026-11-30',plannedDate:'2026-12-01',claudeSession:'372b8c60-3605-40ac-9d67-43f0f9d432c2',items:metrics},null,2));
console.log(JSON.stringify(metrics));
