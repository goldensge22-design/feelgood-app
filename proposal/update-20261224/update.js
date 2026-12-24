/* 첫 화면 인포그래픽, 플래너 네 가지 도움, 학교용 무료검사권 신청 양식.
   양식은 서버로 아무것도 보내지 않는다. 신청자가 자기 메일 앱에서 직접 보낸다. */
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const A=()=>window.FU_ART,C=l=>window.FU_COPY[l]||window.FU_COPY.en;
const address=()=>document.querySelector('a[href^="mailto:"]').href.replace('mailto:','').split('?')[0];
window.FU={
flow(l){const c=C(l);return '<ol class="fu-flow">'+[['find',1],['learn',2],['lead',3]].map(([a,n])=>`<li>${A()[a]}<div><h2>${c['f'+n]}</h2><p>${c['f'+n+'p']}</p>${n===1?`<small dir="auto">${c.age}</small>`:''}</div></li>`).join('')+'</ol>'},
applyLabel:l=>C(l).apply,
features(l){const c=C(l);return `<section class="fu-all fu-feat"><p class="fc-label" dir="ltr">NUVIA PLANNER</p><h2>${c.ft}</h2><ul>${[['card','a'],['pic','b'],['hist','c'],['fun','d']].map(([a,k])=>`<li>${A()[a]}<h3>${c[k]}</h3><p>${c[k+'p']}</p></li>`).join('')}</ul><p class="fu-peer">${c.peer}</p><p class="fc-note">${c.note}</p></section>`},
form(l){const f=window.FU_FORM[l]||window.FU_FORM.en,lang=window.FU_FORM[l]?l:'en';
const dl=d=>'<dl>'+d.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')+'</dl>';
const ck=(n,r)=>`<div class="fu-consent"><label><input type="checkbox" name="${n}"${r?' required':''}><b>${f[n]}</b></label>${dl(f[n+'d'])}</div>`;
return `<section class="fu-apply" id="school-apply" lang="${lang}" dir="ltr" tabindex="-1"><h2>${f.h}</h2><p>${f.p}</p><form autocomplete="on">
<label>${f.school}<input name="school" required maxlength="80" autocomplete="organization"></label>
<label>${f.name}<input name="person" required maxlength="40" autocomplete="name"></label>
<label>${f.tel}<input name="tel" required maxlength="80" placeholder="${f.telh}"></label>
<label>${f.num}<input name="num" type="number" inputmode="numeric" min="1" max="9999" step="1" required></label>
<label class="wide">${f.why}<textarea name="why" rows="4" required maxlength="600" aria-describedby="fu-warn"></textarea></label>
<p class="wide fu-warn" id="fu-warn">${f.warn}</p>${ck('c1',true)}${ck('c2',false)}
<button type="submit" class="fc-contact">${f.go}</button></form>
<div class="fu-done" hidden tabindex="-1"><p role="status">${f.ready}</p><div class="fc-buttons"><a class="fc-contact fu-open">${f.open}</a><button type="button" class="fu-copy">${f.copy}</button></div><p class="fu-msg" aria-live="polite"></p><pre></pre></div></section>`},
bind(root,l){const sec=root.querySelector('.fu-apply');if(!sec)return;const f=window.FU_FORM[l]||window.FU_FORM.en,form=sec.querySelector('form'),done=sec.querySelector('.fu-done');let body='';
form.oninput=()=>{done.hidden=true};
form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),v=k=>String(d.get(k)||'').trim();
for(const k of ['school','person','tel','why'])if(!v(k)){form[k].value='';form.reportValidity();return}
body=[[f.school,v('school')],[f.name,v('person')],[f.tel,v('tel')],[f.num,v('num')],[f.why,v('why')],[f.l1,d.has('c1')?f.yes:f.no],[f.l2,d.has('c2')?f.yes:f.no]].map(([a,b])=>a+': '+b).join('\n');
sec.querySelector('.fu-open').href='mailto:'+address()+'?subject='+encodeURIComponent(f.subj+' - '+v('school'))+'&body='+encodeURIComponent(body.replace(/\n/g,'\r\n'));
sec.querySelector('pre').textContent=body;sec.querySelector('.fu-msg').textContent='';done.hidden=false;done.focus()};
sec.querySelector('.fu-copy').onclick=async()=>{let m;try{await navigator.clipboard.writeText(body);m=f.copied+address()}catch(e){m=f.nocopy}sec.querySelector('.fu-msg').textContent=m}}
};
})();
