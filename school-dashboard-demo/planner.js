(() => {
  'use strict';
  const types = {
    kpass:['K-PASS','학습 활동','성장 활동'],
    teen:['D-CAS 청소년','학습 활동','진로 탐색'],
    adult:['D-CAS 성인','역량 개발','목표 달성']
  };
  const scores = {PLAN:'계획력',ATT:'주의력',SIM:'동시처리',SUC:'순차처리'};
  const percent = (n,total) => total ? Math.round(100*n/total)+'%' : '—';
  function node(parent,tag,text,cls){
    const el=document.createElement(tag);
    if(text!=null) el.textContent=text;
    if(cls) el.className=cls;
    parent.append(el);
    return el;
  }
  function choice(parent,title,items,value,change){
    const select=node(node(parent,'label',title),'select');
    for(const [key,text] of items) select.add(new Option(text,key));
    select.value=value;
    select.onchange=()=>change(select.value);
    return select;
  }
  function sample(id,type){
    const seed=Array.from(id+type).reduce((n,c)=>(n*31+c.charCodeAt(0))%997,0);
    return Array.from({length:6},(_,i)=>{
      const date=new Date();
      date.setDate(1);
      date.setMonth(date.getMonth()-i);
      const month=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
      const planned=12+seed%13;
      const completed=(seed+i*7) % 6===0 ? 0 : 4+(seed+i*5)%(planned-3);
      return {month,planned,completed,secondary:Math.floor(completed/(2+seed%3))};
    });
  }
  function approved(st,group,meta,type){
    const grant=st.planner;
    if(!type || !meta.organizationId || !st.resultId || !grant || grant.allowed!==true ||
       grant.organizationId!==meta.organizationId || grant.classId!==group.id ||
       grant.studentId!==st.id || grant.resultId!==st.resultId || grant.type!==type ||
       !Array.isArray(grant.months)) return [];
    const seen=new Set();
    for(const r of grant.months){
      if(!r || !/^\d{4}-(0[1-9]|1[0-2])$/.test(r.month) || typeof r.month!=='string' ||
         seen.has(r.month) || ![r.planned,r.completed,r.secondary].every(n=>Number.isSafeInteger(n)&&n>=0) ||
         r.completed>r.planned || r.secondary>r.completed) return [];
      seen.add(r.month);
    }
    return grant.months;
  }
  window.renderPlanner=(groups,current,source,meta,adult,context)=>{
    const old=document.getElementById('monthly-plan');
    const opened=old?.open;
    old?.remove();
    if(document.documentElement.lang!=='ko' || !current || source==='custom') return;
    const demo=source==='sample';
    const panel=document.createElement('details');
    panel.id='monthly-plan';
    panel.open=!!opened;
    panel.className=source;
    document.getElementById('banner').after(panel);
    const summary=node(panel,'summary','플래너 리포트');
    node(summary,'span',demo?'예시 데이터 · 참여율과 월별 실행 기록':'기관 공유 · 월간 활동');
    const body=node(panel,'article');
    const test=String(demo?context.assessmentType:meta.assessmentType).toUpperCase().replace('-','');
    const band=String(meta.band||meta.audience||meta.ageBand||'').toLowerCase();
    let type=demo?(adult?'adult':test==='DCAS'?'teen':'kpass'):
      test==='KPASS'?'kpass':test!=='DCAS'?null:
      ['adult','university','college'].includes(band)?'adult':['teen','youth','adolescent'].includes(band)?'teen':null;
    let group=current, month='', person='';
    if(demo) node(body,'p','가상 활동 기록입니다. 검사 유형 선택은 이 예시의 활동 분류에만 적용됩니다.');
    const controls=node(body,'div',null,'plan-grid');
    if(demo) choice(controls,'검사 유형',Object.entries(types).map(([key,v])=>[key,v[0]]),type,v=>{type=v;refresh();});
    else if(type) node(body,'h3',types[type][0]);
    const hasTransport=typeof window.KPASSDashboardTransport?.load==='function';
    const mismatch=(context.organizationId && context.organizationId!==meta.organizationId) || (context.schoolId && context.schoolId!==meta.schoolId);
    if(!demo && (mismatch || !type || !hasTransport || source!=='live')){
      node(body,'p','기관 플래너 연결과 조회 권한을 확인할 수 없습니다.');
      return;
    }
    choice(controls,'반 · 그룹',groups.map(g=>[g.id,g.label]),group.id,v=>{
      group=groups.find(g=>g.id===v); person='';refresh();
    });
    const months=choice(controls,'보고 월',[],'',v=>{month=v;refresh();});
    const members=choice(controls,'대상자',[],'',v=>{person=v;refresh();});
    const result=node(body,'div');
    result.setAttribute('aria-live','polite');
    function refresh(){
      result.replaceChildren();
      const rows=groups.flatMap(g=>g.students.map(st=>({g,st,records:demo?sample(g.id+st.id,type):approved(st,g,meta,type)})));
      const local=rows.filter(row=>row.g===group && row.records.length);
      const keys=[...new Set(local.flatMap(row=>row.records.map(r=>r.month)))].sort().reverse();
      if(!keys.includes(month)) month=keys[0];
      if(!local.some(row=>row.st.id===person)) person=local[0]?.st.id;
      months.replaceChildren(...keys.map(k=>new Option(k,k,false,k===month)));
      members.replaceChildren(...local.map(({st})=>new Option(st.id,st.id,false,st.id===person)));
      months.disabled=members.disabled=!local.length;
      if(!local.length){
        node(result,'p','조회 가능한 공유 기록이 없습니다. 기관 연결 및 공유 권한을 확인하세요.');
        return;
      }
      const grid=node(result,'div',null,'plan-grid');
      function stat(label,value){node(node(grid,'div',label,'plan-stat'),'strong',value);}
      function participation(title,list){
        const reports=list.map(row=>row.records.find(r=>r.month===month)).filter(Boolean);
        const count=reports.filter(r=>r.completed>0).length;
        stat(title,percent(count,reports.length)+' · '+count+'/'+reports.length+'명');
      }
      participation('전체 참여율',rows);
      participation('선택 그룹 참여율',local);
      const {st,records}=local.find(row=>row.st.id===person);
      const r=records.find(x=>x.month===month);
      stat('개인 실행률',r?percent(r.completed,r.planned):'기록 없음');
      node(result,'p','전체는 불러온 그룹 기준입니다. 참여율은 해당 월 기록이 있는 사람 중 활동을 1건 이상 완료한 비율입니다.');
      node(result,'h3',st.id+' · '+month+' 월간 리포트');
      node(result,'p','검사 표준점수  ·  '+Object.entries(scores).map(([k,label])=>label+' '+st.s[k]).join('  /  '));
      if(r) node(result,'p',types[type][1]+' '+r.planned+'건 계획 · '+r.completed+'건 완료  /  그중 '+types[type][2]+' '+r.secondary+'건');
      else node(result,'p','선택한 달의 공유 기록이 없습니다.');
      node(result,'h3','월별 실행률 · 완료 / 계획');
      for(const x of records.filter(x=>x.month<=month).sort((a,b)=>b.month.localeCompare(a.month)).slice(0,6)){
        const line=node(result,'div',null,'plan-line');
        node(line,'span',x.month);
        const bar=node(line,'progress');
        bar.max=x.planned||1; bar.value=x.completed;
        bar.setAttribute('aria-label',x.month+' 실행률');
        node(line,'span',percent(x.completed,x.planned)+' '+x.completed+'/'+x.planned);
      }
    }
    refresh();
  };
  window.addEventListener('pagehide',()=>document.querySelector('#monthly-plan.live')?.remove());
})();
