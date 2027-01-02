/* Teacher-360 / Tamkeen LIVE — uses the shared central service, not a second account. */
(function(){
"use strict";
const el=(tag,label)=>{const e=document.createElement(tag);if(label!==undefined)e.textContent=label;return e;};
const button=(label,fn)=>{const b=el("button",label);b.type="button";b.addEventListener("click",fn);return b;};
const css=".tsbell27{max-width:1000px;margin:12px 0;padding:16px!important}\n.tsbell27-head h3,.tsbell27 h3{margin:0 0 8px;color:#254f54}\n.tsbell27-head p,.tsbell27-hint{color:#56676b;font-size:13px;line-height:1.75}\n.tsbell27-summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:10px;margin:12px 0 18px}\n.tsbell27-summary>div{border:1px solid #dbe5e4;border-radius:10px;padding:11px;background:#f3f8f7}\n.tsbell27-summary small,.tsbell27-summary strong{display:block;line-height:1.8}\n.tsbell27-summary small{color:#596e70}.tsbell27-summary strong{color:#265459}\n.tsbell27-form{border:1px solid #dae4e4;border-radius:12px;padding:14px}\n.tsbell27-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}\n.tsbell27-controls label{display:flex;flex-direction:column;gap:6px}\n.tsbell27-time-row{display:grid;grid-template-columns:60px minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;padding:8px;border-bottom:1px solid #e2e9e8}\n.tsbell27-time-row input{width:100%;min-width:0;margin:0;direction:ltr;text-align:center}\n.tsbell27-tablehead{background:#e7efee;border-radius:8px;color:#254f54}\n.tsbell27-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}\n.tsbell27-history{margin-top:20px}.tsbell27-history details{margin:8px 0;border:1px solid #dbe5e3;border-radius:9px;padding:10px;background:#fbfdfd}\n.tsbell27-history summary{font-weight:bold;cursor:pointer}.tsbell27-times{display:flex;flex-wrap:wrap;gap:8px;margin:9px 0;font-size:13px}\n.tsbell27-times span{padding:6px 8px;border-radius:6px;background:#edf3f2}\n@media(max-width:600px){.tsbell27{padding:10px!important}.tsbell27-form{padding:10px}.tsbell27-time-row{grid-template-columns:45px minmax(0,1fr) minmax(0,1fr);gap:6px;padding:7px 3px}}\n.tsops27{max-width:1150px;margin:10px 0;padding:16px!important;color:inherit}\n.tsops27-head h3,.tsops27-section h3,.tsops27-inbox h3{margin:0 0 10px;color:#264e51;font-size:17px}\n.tsops27-head p{margin:0 0 8px;color:#5d6d6f}\n.tsops27-controls,.tsops27-actions,.tsops27-dates{display:flex;flex-wrap:wrap;align-items:end;gap:8px;margin:8px 0}\n.tsops27-controls label{display:flex;flex-direction:column;gap:5px;max-width:100%}\n.tsops27-section,.tsops27-inbox{border:1px solid #dce5e3;background:#fbfdfd;border-radius:12px;padding:14px;margin-top:14px}\n.tsops27-inbox:empty{display:none}\n.tsops27-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin-bottom:9px}\n.tsops27-fields label,.tsops27-section form>label{display:flex;flex-direction:column;gap:4px}\n.tsops27-fields label[hidden]{display:none!important}\n.tsops27-fields input,.tsops27-fields select,.tsops27 textarea{width:100%;min-width:0}\n.tsops27-card{border:1px solid #dbe5e3;border-radius:9px;padding:12px!important;background:#fff;margin:9px 0}\n.tsops27-cardhead{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}\n.tsops27-card small{display:block;color:#647274;margin-top:5px}\n.tsops27-card p{margin:8px 0;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}\n.tsops27-pill{display:inline-block;border-radius:7px;padding:5px 8px;margin:4px 2px;font-size:13px;font-weight:bold;background:#e9eeee;color:#3f5d5f}\n.tsops27-pending{background:#fff2d9;color:#79551b}.tsops27-approved,.tsops27-covered,.tsops27-completed{background:#dceee6;color:#246049}\n.tsops27-rejected,.tsops27-cancelled{background:#f5e3e0;color:#933c30}\n.tsops27-affected{background:#f1f6f5;border:1px solid #dbe5e3;border-radius:8px;margin:8px 0;padding:9px}\n.tsops27-affected strong{display:block;line-height:1.65}\n.tsops27-affected select{max-width:100%;width:100%;min-width:0;margin:6px 0}\n.tsops27-notice{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 0;border-bottom:1px solid #dce5e3}\n.tsops27-notice>div{flex:1;min-width:180px}.tsops27-notice p{margin:4px 0}\n@media(max-width:600px){.tsops27{padding:10px!important}.tsops27-section,.tsops27-inbox{padding:10px}.tsops27-card{padding:9px!important}.tsops27-controls>label{flex:1}.tsops27-actions button{flex:1}}\n.tsduty27{max-width:1100px;margin:10px 0;padding:16px!important}\n.tsduty27-head h3,.tsduty27-section h3{margin:0 0 8px;font-size:17px;color:#254f54}\n.tsduty27-head p,.tsduty27-hint{color:#55696b;font-size:13px;line-height:1.7}\n.tsduty27-bar,.tsduty27-actions{display:flex;flex-wrap:wrap;align-items:end;gap:8px;margin:9px 0}\n.tsduty27-bar label,.tsduty27-fields label,.tsduty27 form>label{display:flex;flex-direction:column;gap:5px}\n.tsduty27-section{border:1px solid #dce5e3;background:#fbfdfd;border-radius:12px;padding:14px;margin-top:14px}\n.tsduty27-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:9px;margin:12px 0}\n.tsduty27-metrics>div{padding:10px;border:1px solid #dae5e2;border-radius:9px;background:#f1f6f4}\n.tsduty27-metrics small,.tsduty27-metrics strong{display:block;line-height:1.6}.tsduty27-metrics strong{font-size:21px;color:#265459}\n.tsduty27-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px}\n.tsduty27-fields label[hidden]{display:none!important}.tsduty27 input,.tsduty27 select{max-width:100%;min-width:0}\n.tsduty27 form>label{margin:8px 0}.tsduty27 form>label select{width:100%}\n.tsduty27-card{background:#fff;border:1px solid #dce5e3;border-radius:9px;padding:12px!important;margin:8px 0}\n.tsduty27-cardhead{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}\n.tsduty27-card p{margin:7px 0;line-height:1.6}.tsduty27-card small{color:#56706f}\n.tsduty27-badge{display:inline-block;background:#e7efee;color:#254f54;font-size:13px;padding:5px 8px;border-radius:7px;font-weight:bold;margin:4px}\n.tsduty27-completed{background:#dceee6;color:#246049}.tsduty27-uncovered{background:#fff1d7;color:#805a13}.tsduty27-cancelled,.tsduty27-replaced{background:#f3e5e2;color:#863e31}\n@media(max-width:600px){.tsduty27{padding:9px!important}.tsduty27-section,.tsduty27-card{padding:10px!important}.tsduty27-actions button{flex:1}}\n.t360liveTabs{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0}\n.t360liveTabs button[aria-pressed=\"true\"]{background:#176b45;color:white;border-color:#176b45}\n.t360liveField{padding:10px;direction:rtl}.t360liveField label{display:flex;flex-direction:column;gap:4px;margin:8px 0}.t360liveField .tile{margin:10px 0}.t360liveField .urgent{border:2px solid #ab2727;background:#fff4f2}.t360liveField textarea{min-height:72px;width:100%}.t360liveField .fieldrow{display:flex;flex-wrap:wrap;gap:12px;align-items:end}.t360liveField .fieldrow label{flex:1;min-width:130px}.t360liveField button{margin:4px}.t360liveField select,.t360liveField input{max-width:100%}\n";
function nextSchoolDate(){
 const iso=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Riyadh'}).format(new Date());
 const d=new Date(iso+'T12:00:00Z'),w=d.getUTCDay();if(w===5||w===6)d.setUTCDate(d.getUTCDate()+7-w);
 return d.toISOString().slice(0,10);
}
function mount(root,db,options={}){
  if(!root||!db)return;
  const style=el("style");style.textContent=css;root.append(style);
  const status=el("p","جارٍ التحقق من الحساب والربط…");status.setAttribute("role","status");root.append(status);
  const tabs=el("div");tabs.className="t360liveTabs";const view=el("section");root.append(tabs,view);
  const sourceName="مدارس ابن رشد ثنائية اللغة – جازان";
  let school=null,serial=0;
  async function rpc(service,payload){const {data,error}=await db.auth.getSession();if(error||!data.session?.access_token)throw Error("AUTH_REQUIRED");const response=await fetch("https://qorcescvkfhwgqgphzcj.supabase.co/functions/v1/teacher360-live/"+service,{method:"POST",headers:{Authorization:"Bearer "+data.session.access_token,"Content-Type":"application/json"},body:JSON.stringify(payload),cache:"no-store"});const result=await response.json().catch(()=>({}));if(!response.ok)throw Error(result.error||"CONNECTION_FAILED");return result;}
async function tsLiveIdentityTest(panel, sourceSchoolId, schoolName, logoUrl, principalName, schoolType){
 const status=el('p','جارٍ التحقق من الاتصال الآمن…');panel.append(status);
 const view=el('div');panel.append(view);
 async function rpc(body){
  const {data,error}=await db.auth.getSession();
  if(error||!data.session?.access_token)throw new Error('يلزم تسجيل الدخول');
  const r=await fetch('https://qorcescvkfhwgqgphzcj.supabase.co/functions/v1/teacher360-live/bridge',{method:'POST',headers:{Authorization:'Bearer '+data.session.access_token,'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store'});
  const result=await r.json();if(!r.ok||result.authenticated===false)throw new Error(result.error||'تعذر الاتصال');return result;
 }
 try{
  const result=await rpc({action:'check'});
  const school=Array.isArray(result.schools)&&result.schools.find(x=>x.source_school_id===sourceSchoolId&&x.can_view===true);
  if(!school){status.textContent='لم يتم تأكيد صلاحية عرض الجدول لهذه المدرسة.';return;}
  const personalOnly=school.role==='teacher'&&school.can_edit===false;
  status.textContent=personalOnly?'جدولك الشخصي — عرض وطباعة فقط.':'نجح التحقق من الهوية والعضوية ومطابقة المدرسة داخل LIVE. العرض متاح للإدارة، والتعديل متاح للمسودات والجداول المنشورة وفق الصلاحية.';
  const versions=await rpc({action:'list_timetables',school_id:school.school_id});
  if(!Array.isArray(versions.timetables)||!versions.timetables.length){view.append(el('p','لا توجد نسخ جدول لهذه المدرسة.'));return;}
  const select=el('select');for(const v of versions.timetables){const o=el('option',v.title+' — '+v.status+' — '+v.total_sessions+' حصة');o.value=v.version_id;select.append(o);}
  view.append(el('p','اختر نسخة الجدول'),select);const content=el('div');view.append(content);let generation=0;let saving=false;const retained={};
  async function load(){const g=++generation;content.replaceChildren(el('p','جارٍ تحميل الحصص…'));try{
   const data=await rpc({action:'get_timetable',school_id:school.school_id,version_id:select.value});if(g!==generation||!panel.isConnected)return;
   if(!Array.isArray(data.sessions))throw new Error('بيانات الجدول غير صالحة');const rows=data.sessions;if(personalOnly&&(data.role!=='teacher'||data.can_edit!==false||new Set(rows.map(r=>r.staff_id)).size>1))throw new Error('تعذر تأكيد خصوصية الجدول');const editable=!personalOnly&&school.can_edit===true&&data.can_edit===true;content.replaceChildren();
   const days=['','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
   const uniq=a=>[...new Set(a.filter(v=>v!==null&&v!==undefined&&v!==''))].sort((a,b)=>String(a).localeCompare(String(b),'ar',{numeric:true}));
   const classes=r=>String(r.classroom_names||'').split(' / ').filter(Boolean);
   const dayIds=uniq([1,2,3,4,5,...rows.map(r=>r.day_no)]), periods=uniq([1,2,3,4,5,6,7,8,...rows.map(r=>r.period_no)]);
   const conflicts=Array.isArray(data.conflicts)?data.conflicts:[];
   const style=el('style');style.textContent=`.tl22{direction:rtl;color:#26343a}.tl22-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}.tl22-bar select{max-width:100%;flex:1;min-width:150px}.tl22 table{width:100%;border-collapse:separate;border-spacing:5px;table-layout:fixed;min-width:650px}.tl22 th{background:#edf2f2;padding:10px;border-radius:8px}.tl22 td{vertical-align:top;background:#f6f8f8;padding:5px;border-radius:8px}.tl22 .tl22-lesson{display:block;width:100%;text-align:right;white-space:normal;background:#e5efec;color:#24453d;border:0;border-right:4px solid #508675;border-radius:7px;padding:8px;margin:3px 0;font-size:13px;line-height:1.5;cursor:pointer}.tl22 .tl22-lesson small{display:block;color:#41534e}.tl22 .tl22-conflict{border-right-color:#bd8129}.tl22 dialog{border:0;border-radius:16px;padding:22px;width:min(440px,90vw);box-shadow:0 12px 50px #0004;color:#26343a}.tl22 dialog::backdrop{background:#15252c66}.tl22 dialog select{width:100%;margin:6px 0 12px}.tl22-note{color:#875611;background:#fff4df;padding:10px;border-radius:8px}.tl22-note:empty{display:none}.tl22 .tl23-general{min-width:2900px;border-collapse:collapse;table-layout:auto}.tl22 .tl23-general th,.tl22 .tl23-general td{border:1px solid #b8c6c3;border-radius:0;padding:3px;min-width:62px}.tl22 .tl23-general .tl23-name{position:sticky;right:0;z-index:2;min-width:165px;background:#e4eeeb;text-align:right}.tl22 .tl23-general .tl23-daystart{border-right:2px solid #50766c}.tl22 .tl23-general .tl22-lesson{font-size:10px;padding:3px;margin:1px 0}.tl22 .tl23-personal{min-width:900px;border-spacing:3px}.tl22 .tl23-personal td{height:52px}.tl22 .tl23-personal .tl22-lesson{font-size:12px;padding:4px}.tl22 thead th{background:#e0ebe8;color:#254e4c}`;
   style.textContent+=`.tl22 .tl22-lesson{text-align:center;font-weight:700;line-height:1.35;overflow-wrap:anywhere}.tl22 .tl22-lesson small{font-weight:600;color:inherit;font-size:11px}.tl22 .tl23-personal td{vertical-align:middle;height:66px}.tl22 .tl23-personal .tl22-lesson{font-size:14px}.tl22 .tl23-general .tl22-lesson{font-size:12px}.tl22 .tl23-general.tl24-day{min-width:950px}.tl22 .tl22-conflict{outline:2px solid #b91c1c;outline-offset:-2px}.tl22 [aria-pressed=true]{background:#254e4c;color:white}.tl22-bar[hidden]{display:none}`;
   const ui=el('section');ui.className='tl22';ui.append(style,el('h3',personalOnly?'جدولي الأسبوعي · V2.6':'الجدول الأسبوعي · V2.6'));
   const bar=el('div');bar.className='tl22-bar';const mode=el('select'),target=el('select');
   function option(x,v,label){const o=el('option',label);o.value=v;x.append(o);}
   option(mode,'class','جدول الفصل');option(mode,'teacher','جدول المعلم / المعلمة');option(mode,'all','الجدول العام');
   mode.value=personalOnly?'teacher':(retained.mode||'all');mode.hidden=personalOnly;mode.disabled=personalOnly;
   const dayNav=el('div');dayNav.className='tl22-bar';let activeDay=retained.day||0;for(const d of [0,...dayIds]){const btn=button(d?days[d]:'الأسبوع كاملًا',()=>{activeDay=d;retained.day=d;render();});btn.dataset.day=String(d);dayNav.append(btn);}const count=el('p'),wrap=el('div');wrap.style.overflowX='auto';const table=el('table');wrap.append(table);
   const editor=el('dialog');editor.addEventListener('cancel',e=>{if(saving)e.preventDefault();});ui.append(editor);
   function choices(){target.replaceChildren();const values=mode.value==='teacher'?uniq(rows.map(r=>r.staff_id)):uniq(rows.flatMap(classes));target.hidden=personalOnly||mode.value==='all';target.disabled=personalOnly;for(const v of values)option(target,v,mode.value==='teacher'?(rows.find(r=>r.staff_id===v)?.teacher_name||v):v);if(values.includes(retained.target))target.value=retained.target;render();}
   function render(){
    retained.mode=mode.value;retained.target=target.value;
    const general=mode.value==='all', personal=mode.value==='teacher';dayNav.hidden=!general;for(const btn of dayNav.children){btn.setAttribute('aria-pressed',String(Number(btn.dataset.day)===activeDay));}const shownDays=general&&activeDay?[activeDay]:dayIds;
    const filtered=rows.filter(r=>general||(personal?r.staff_id===target.value:classes(r).includes(target.value)));
    count.textContent=personalOnly?('النصاب الأسبوعي: '+filtered.length+' حصة'+(rows[0]?.teacher_name?' — '+rows[0].teacher_name:'')):filtered.length+' حصة معروضة · '+conflicts.length+' تعارض في الجدول';
    table.replaceChildren();table.className=general?'tl23-general'+(activeDay?' tl24-day':''):'tl23-personal';
    const head=el('thead'), h=el('tr');table.append(head);head.append(h);
    function th(tr,label,span=1,rs=1){const t=el('th',label);t.colSpan=span;t.rowSpan=rs;tr.append(t);return t;}
    const body=el('tbody');table.append(body);
    function iconFor(name){return /english|إنجليز/i.test(name)?'🔤':/رياضيات|math/i.test(name)?'📐':/علوم|science/i.test(name)?'🔬':/بدنية|sport/i.test(name)?'⚽':/فنية|art/i.test(name)?'🎨':/رقمية|robot|steam/i.test(name)?'💻':'📚';}
    function cell(tr,list){const td=el('td');for(const r of list){const tile=el(editable?'button':'div',(!general&&!personal?iconFor(r.subject_name||'')+' ':'')+(r.subject_name||'حصة'));tile.className='tl22-lesson';const key=String(r.subject_id||r.subject_name||'');let hash=0;for(const ch of key)hash=(hash*31+ch.charCodeAt(0))>>>0;const hue=hash%360;tile.style.backgroundColor=`hsl(${hue} 55% 91%)`;tile.style.color=`hsl(${hue} 55% 22%)`;tile.style.borderRightColor=`hsl(${hue} 45% 45%)`;if(conflicts.some(c=>c.session_ids?.includes(r.session_id)))tile.classList.add('tl22-conflict');tile.append(el('small',general||personal?r.classroom_names:r.teacher_name));if(editable){tile.type='button';tile.onclick=()=>edit(r);}td.append(tile);}tr.append(td);}
    if(general){
      th(h,'المعلم / المعلمة',1,2).className='tl23-name';for(const d of shownDays)th(h,days[d]||String(d),periods.length);th(h,'النصاب',1,2);th(h,'المواد',1,2);
      const h2=el('tr');head.append(h2);for(const d of shownDays)for(const p of periods){const t=th(h2,String(p));if(p===periods[0])t.className='tl23-daystart';}
      const teachers=[...new Map(rows.map(r=>[r.staff_id,r.teacher_name])).entries()].sort((a,b)=>String(a[1]).localeCompare(String(b[1]),'ar'));
      for(const [id,name] of teachers){const list=filtered.filter(r=>r.staff_id===id),tr=el('tr');body.append(tr);th(tr,name||'—').className='tl23-name';for(const d of shownDays)for(const p of periods){cell(tr,list.filter(r=>r.day_no===d&&r.period_no===p));if(p===periods[0])tr.lastChild.classList.add('tl23-daystart');}tr.append(el('td',String(list.length)),el('td',uniq(list.map(r=>r.subject_name)).join('، ')));}
    }else{
      th(h,'اليوم');for(const p of periods)th(h,String(p));
      for(const d of dayIds){const list=filtered.filter(r=>r.day_no===d),tr=el('tr');body.append(tr);th(tr,days[d]||String(d));for(const p of periods)cell(tr,list.filter(r=>r.period_no===p));}
    }
   }
   function edit(r){if(!editable||saving)return;editor.replaceChildren(el('h3','تعديل توقيت الحصة'),el('p',r.subject_name+' · '+r.teacher_name+' · '+r.classroom_names));const d=el('select'),p=el('select');for(const x of dayIds)option(d,String(x),days[x]||String(x));for(const x of periods)option(p,String(x),'الحصة '+x);d.value=String(r.day_no);p.value=String(r.period_no);const dl=el('label','اليوم'),pl=el('label','الحصة');dl.append(d);pl.append(p);const msg=el('p');msg.className='tl22-note';const versionId=select.value;const isPublished=versions.timetables.some(v=>v.version_id===versionId&&v.status==='published');if(isPublished)editor.append(el('p','هذا تعديل للجدول المنشور؛ يُطبق فور الحفظ مع توثيق التوقيت السابق والجديد.'));const cancel=button('إلغاء',()=>{if(!saving)editor.close();});const save=button('حفظ التعديل',async()=>{if(saving||g!==generation||!panel.isConnected||select.value!==versionId)return;if(Number(d.value)===r.day_no&&Number(p.value)===r.period_no){editor.close();return;}saving=true;save.disabled=cancel.disabled=select.disabled=d.disabled=p.disabled=true;try{const result=await rpc({action:'move_session',school_id:school.school_id,version_id:versionId,session_id:r.session_id,day_no:Number(d.value),period_no:Number(p.value),expected_day:r.day_no,expected_period:r.period_no});if(result.saved!==true)throw new Error('لم يتم تأكيد الحفظ');editor.close();status.textContent='تم الحفظ · التعارضات المرتبطة: '+(result.conflicts?.length||0);await load();}catch(e){msg.textContent='لم يتم تأكيد الحفظ: '+e.message+' — حدّث الجدول قبل إعادة المحاولة.';}finally{saving=false;save.disabled=cancel.disabled=select.disabled=d.disabled=p.disabled=false;}});
   function preview(){const other=rows.filter(x=>x.session_id!==r.session_id&&x.day_no===Number(d.value)&&x.period_no===Number(p.value));const t=other.some(x=>x.staff_id===r.staff_id&&r.staff_id),c=other.some(x=>classes(x).some(y=>classes(r).includes(y)));msg.textContent=t||c?'تنبيه مبدئي: '+[t?'تعارض المعلم':null,c?'تعارض الفصل':null].filter(Boolean).join(' و ')+' — يمكنك اختيار توقيت آخر أو الحفظ.':'';save.textContent=t||c?'حفظ رغم التعارض':'حفظ التعديل';}d.onchange=p.onchange=preview;editor.append(dl,pl,msg,save,cancel);preview();editor.showModal();}
   mode.onchange=choices;target.onchange=render;
   const print=button('طباعة',()=>{const w=window.open('','_blank');if(!w)return;w.opener=null;const doc=w.document;doc.documentElement.dir='rtl';doc.documentElement.lang='ar';const general=mode.value==='all';const css=doc.createElement('style');css.textContent=`@page{size:${general?'A3':'A4'} landscape;margin:8mm}body{font-family:Arial,sans-serif;color:#173c38;margin:0}header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #254e4c;padding:8px}h2,h3,p{margin:5px 0}h2,h3{text-align:center}table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:${general?'7':'11'}pt}td,th{border:1px solid #9aafaa;padding:2px;text-align:center;vertical-align:middle;overflow-wrap:anywhere}th{background:#e0ebe8}thead{display:table-header-group}tr{break-inside:avoid}button,.tl22-lesson{display:block;width:100%;box-sizing:border-box;border:0;padding:3px;text-align:center;font:inherit;font-weight:bold;white-space:normal}small{display:block;font-weight:normal} .tl23-name{width:12%}footer{display:flex;justify-content:space-between;margin-top:15px}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}`;doc.head.append(css);const add=(parent,tag,text)=>{const x=doc.createElement(tag);x.textContent=text;parent.append(x);return x;};const header=doc.createElement('header');doc.body.append(header);const info=doc.createElement('div');header.append(info);add(info,'p','المملكة العربية السعودية – وزارة التعليم');add(info,'h3',schoolName);if(schoolType)add(info,'p',schoolType==='girls'?'بنات':schoolType==='boys'?'بنين':schoolType);const logo=platformURL(logoUrl);let im;if(logo){im=doc.createElement('img');im.alt='شعار المدرسة';im.style.maxHeight='65px';im.style.maxWidth='100px';header.append(im);im.src=logo;}add(doc.body,'h2',general?'الجدول العام'+(activeDay?' – '+days[activeDay]:''):(mode.value==='teacher'?'جدول المعلم / المعلمة':'جدول الفصل')+' – '+(target.selectedOptions[0]?.textContent||''));const v=versions.timetables.find(x=>x.version_id===select.value);add(doc.body,'h3',v?.title||'');doc.body.append(doc.importNode(table,true));const footer=doc.createElement('footer');doc.body.append(footer);add(footer,'p','إعداد الجدول: ................');add(footer,'p',(schoolType==='girls'?'مديرة المدرسة: ':'مدير المدرسة: ')+(principalName||'................')+' — التوقيع: ........');add(doc.body,'p','تمكين LIVE | تاريخ الطباعة: '+new Date().toLocaleDateString('ar-SA'));const run=()=>{w.focus();w.print();};if(im&&!im.complete){im.onload=im.onerror=run;}else run();});
   if(personalOnly){bar.append(print);}else{bar.append(mode,target,print);}ui.append(bar,dayNav,count,wrap);content.append(ui);choices();
  }catch(e){if(g===generation)content.replaceChildren(el('p','تعذر تحميل الجدول: '+e.message));}}
  select.onchange=load;await load();
 }catch(e){status.textContent='تعذر التحقق أو تحميل الجدول: '+e.message;}
}

// V2.6: one school timetable service, with the original preparation-linked view retained.
/* V2.7 — live absence requests, admin coverage and personal waiting inbox */
async function tsOpsPanel27(root,sourceSchoolId,schoolName,schoolType,initialView=''){
 const panel=el('section');panel.className='tsops27';root.append(panel);
 const coverageStyle=el('style');coverageStyle.textContent=`
 .tsops27 .tl-cover-wrap-v3{width:100%;max-width:100%;min-width:0;overflow-x:auto;border:1px solid #dbe5e1;border-radius:12px;margin:10px 0;background:#fff}
 .tsops27 .tl-cover-grid-v3{width:100%;border-collapse:collapse;table-layout:fixed;direction:rtl;text-align:right;color:#183d36}
 .tsops27 .tl-cover-grid-v3 th{padding:11px 9px!important;background:#195b4b!important;color:white;font-size:13px;text-align:right;white-space:normal}
 .tsops27 .tl-cover-grid-v3 th:nth-child(1){width:29%}.tsops27 .tl-cover-grid-v3 th:nth-child(2){width:15%}.tsops27 .tl-cover-grid-v3 th:nth-child(3){width:8%}.tsops27 .tl-cover-grid-v3 th:nth-child(4){width:18%}.tsops27 .tl-cover-grid-v3 th:nth-child(5){width:12%}.tsops27 .tl-cover-grid-v3 th:nth-child(6){width:18%}
 .tsops27 .tl-cover-grid-v3 td{padding:11px 9px!important;border-bottom:1px solid #e4ece8;vertical-align:middle;overflow-wrap:anywhere;font-size:14px}
 .tsops27 .tl-cover-grid-v3 tbody tr:nth-child(even){background:#f5f9f7}.tsops27 .tl-cover-grid-v3 td small{display:block;margin-top:4px;font-size:12px;line-height:1.45}
 .tsops27 .tl-cover-grid-v3 td select{width:100%;min-width:0!important;max-width:100%;margin-top:5px}.tsops27 .tl-cover-grid-v3 td button{max-width:100%;white-space:normal;margin-top:6px}.tsops27 .tl-cover-grid-v3 .tsops27-pill{white-space:normal;max-width:100%}
 .tsops27 .tl-teacher-dates-v3{display:contents}.tsops27 .tl-teacher-dates-v3[hidden]{display:none}
 @media(max-width:700px){.tsops27 .tl-cover-wrap-v3{border:0;background:transparent;overflow:visible!important}.tsops27 .tl-cover-grid-v3{display:block;min-width:0!important;table-layout:auto}
 .tsops27 .tl-cover-grid-v3 thead{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 .tsops27 .tl-cover-grid-v3 tbody{display:grid;gap:12px}.tsops27 .tl-cover-grid-v3 tbody tr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);border:1px solid #dbe5e1;border-radius:12px;overflow:hidden;background:#fff!important}
 .tsops27 .tl-cover-grid-v3 tbody td{display:block;min-width:0;border:0;border-bottom:1px solid #e4ece8!important}.tsops27 .tl-cover-grid-v3 tbody td::before{content:attr(data-label);display:block;color:#416e60;font-size:11px;font-weight:700;margin-bottom:5px}
 .tsops27 .tl-cover-grid-v3 tbody td:nth-child(1),.tsops27 .tl-cover-grid-v3 tbody td:nth-child(6){grid-column:1/-1}.tsops27 .tl-cover-grid-v3 tbody td:last-child{border-bottom:0!important}}
 `;panel.append(coverageStyle);
 const girls=schoolType==='girls',teacherLabel=girls?'المعلمة':'المعلم';
 const top=el('div');top.className='tsops27-head';top.append(el('h3',initialView==='waiting'?'تأمين حصص الانتظار':'الغياب والاستئذان والانتظار'),el('p',schoolName));panel.append(top);
 const status=el('p','جارٍ تحميل بيانات المدرسة…');status.setAttribute('role','status');panel.append(status);
 const body=el('div');panel.append(body);
 const typeNames={absence:'غياب',permission:'استئذان',official_duty:'مهمة رسمية'};
 const states={pending:'بانتظار الاعتماد',approved:'معتمد',rejected:'مرفوض',cancelled:'ملغى',covered:'مؤمّنة',completed:'مكتملة'};
 const errors={AUTH_REQUIRED:'يلزم تسجيل الدخول مجددًا.',AUTH_FAILED:'تعذر التحقق من تسجيل الدخول.',SCHOOL_DENIED:'لا توجد صلاحية لهذه المدرسة.',OPS_DENIED:'لا توجد صلاحية لهذه العملية.',OPS_SCHOOL_UNLINKED:'لم يكتمل ربط المدرسة بالجدول الموحد بعد.',OPS_TEACHER_UNLINKED:'لم يكتمل ربط حساب المعلم بالجدول المدرسي.',OPS_TEACHER_DENIED:'المعلم غير متاح ضمن هذه المدرسة.',OPS_INVALID_DATE:'اختر تاريخًا من اليوم أو بعده.',OPS_NOT_INSTRUCTION_DAY:'التاريخ المحدد ليس يومًا دراسيًا ضمن جدول منشور.',OPS_DUPLICATE_REQUEST:'يوجد سجل قائم يتداخل مع هذه الفترة؛ راجع الطلبات أو الحصص المؤمّنة.',OPS_INVALID_TIME:'تحقق من وقت بداية ونهاية الاستئذان.',OPS_REASON_TOO_LONG:'السبب أطول من الحد المسموح.',OPS_INVALID_DECISION:'تعذر اعتماد القرار.',OPS_REQUEST_DENIED:'لم يعد الطلب متاحًا ضمن صلاحيتك.',OPS_STALE_REQUEST:'تغير الطلب أو التكليف؛ حدّث الصفحة أولًا.',OPS_TIMING_REQUIRED:'يلزم اعتماد توقيت الحصص لهذا اليوم قبل التأمين.',OPS_NO_PUBLISHED_TIMETABLE:'لا يوجد جدول منشور للفصل.',OPS_COVER_COMPLETED:'لا يمكن تغيير تكليف مكتمل.',OPS_SUBSTITUTE_UNAVAILABLE:'البديل المحدد غير متاح الآن. حدّث القائمة.',OPS_INVALID_SELECTION:'بيانات اختيار البدلاء غير صالحة. حدّث المعاينة.',INVALID_REQUEST:'تحقق من البيانات المدخلة.',OPS_FAILED:'تعذر تنفيذ العملية ولم يُؤكد حفظها. حدّث السجل قبل إعادة المحاولة.',CONNECTION_FAILED:'تعذر الاتصال بالخدمة.'};
 let data=null,busy=false,selectedDate=null,serial=0,inboxHost=null,readCreateDraft=null,syncDirectControls=null,teacherWaitingHost=null,teacherDatesHost=null,teacherWaitingFingerprint='',teacherDatesFingerprint='';
 const rpc=async payload=>{
  const {data:auth,error}=await db.auth.getSession();
  if(error||!auth.session?.access_token)throw new Error('AUTH_REQUIRED');
  const r=await fetch('https://qorcescvkfhwgqgphzcj.supabase.co/functions/v1/teacher360-live/operations',{method:'POST',headers:{Authorization:'Bearer '+auth.session.access_token,'Content-Type':'application/json'},body:JSON.stringify({...payload,source_school_id:sourceSchoolId}),cache:'no-store'});
  const result=await r.json().catch(()=>({}));
  if(!r.ok||result.ok!==true||result.source_school_id!==sourceSchoolId.toLowerCase())throw new Error(result.error||'CONNECTION_FAILED');
  return result.data;
 };
 const input=(type,value='')=>{const x=el('input');x.type=type;x.value=value;return x;};
 const field=(label,node)=>{const l=el('label',label);l.append(node);return l;};
 const action=(label,fn)=>{const b=button(label,fn);b.type='button';return b;};
 const choice=(select,value,label)=>{const o=el('option',label);o.value=value;select.append(o);};
 const section=(title)=>{const s=el('div');s.className='tsops27-section';s.append(el('h3',title));return s;};
 const pill=(state,text)=>{const x=el('span',text||states[state]||state);x.className='tsops27-pill tsops27-'+state;return x;};
 const receiptDate=a=>{const value=data?.coverage_signatures?.[a?.id];if(typeof value!=='string')return '';const d=new Date(value);return Number.isFinite(d.getTime())?new Intl.DateTimeFormat('ar-SA',{calendar:'gregory',timeZone:'Asia/Riyadh',dateStyle:'medium',timeStyle:'short'}).format(d):'';};
 const receiptCell=a=>{const td=el('td');const signed=receiptDate(a);if(signed){td.append(pill('approved','تم توقيع الاستلام'),el('small',signed));}else if(a?.acknowledged_at){td.append(pill('pending','اطلاع سابق — لم يوقّع'));}else if(a){td.append(pill('pending',data.coverage_signing_ready?'بانتظار التوقيع':'بانتظار الاطلاع'));}else td.append(el('span','—'));return td;};
 const periodText=s=>['الحصة '+(s.period_no??'—'),s.subject||'',Array.isArray(s.classrooms)?s.classrooms.join('، '):'',s.lesson_start&&s.lesson_end?String(s.lesson_start).slice(0,5)+' – '+String(s.lesson_end).slice(0,5):''].filter(Boolean).join(' · ');
 const coverageHeaders=[girls?'اسم المعلمة المؤمّنة':'اسم المعلم المؤمّن','الصف','الفصل','المادة','الحصة','التوقيع'];
 const classroomCells=s=>{const raw=Array.isArray(s.classrooms)?s.classrooms:[],grades=el('td'),sections=el('td');if(!raw.length){grades.textContent=sections.textContent='—';}for(const n of raw){const original=String(n??'').trim(),normalized=original.replaceAll('／','/'),i=normalized.lastIndexOf('/'),grade=i>0?original.slice(0,i).trim():'',section=i>0?original.slice(i+1).trim():'';grades.append(el('div',grade&&section?grade:original||'—'));sections.append(el('div',grade&&section?section:'—'));}return [grades,sections];};
 const labelCoverageRow=row=>{for(const [i,cell] of Array.from(row.children).entries())cell.dataset.label=coverageHeaders[i]||'';};
 function printCoverage(waiting,date){
  const w=window.open('','_blank');if(!w){status.textContent='تعذر فتح نافذة الطباعة؛ اسمح بالنوافذ المنبثقة.';return;}w.opener=null;
  const doc=w.document;doc.documentElement.dir='rtl';doc.documentElement.lang='ar';const css=doc.createElement('style');css.textContent='@page{size:A4 landscape;margin:10mm}body{font:11pt Arial,sans-serif;color:#183d36}h2,h3,p{margin:6px 0}table{width:100%;border-collapse:collapse;table-layout:fixed;margin:10px 0}th,td{padding:6px;border:1px solid #9aafa5;text-align:right;overflow-wrap:anywhere}th{background:#e5efe9}small{display:block}thead{display:table-header-group}tr{break-inside:avoid}button,select{display:none!important}';doc.head.append(css);const add=(tag,value)=>{const n=doc.createElement(tag);n.textContent=value;doc.body.append(n);};add('h2',schoolName);add('h3','جدول تأمين حصص الانتظار — '+date);
  for(const table of waiting.querySelectorAll('.tl-cover-grid-v3')){const card=table.closest('article');if(card){const label=card.querySelector('.tsops27-cardhead strong');if(label)add('p',label.textContent);}const copy=doc.importNode(table,true);copy.removeAttribute('style');for(const node of copy.querySelectorAll('button,select'))node.remove();doc.body.append(copy);}w.focus();w.print();
 }
 function renderTeacherDates(){if(!teacherDatesHost?.isConnected)return;const rows=Array.isArray(data?.assignment_dates)?data.assignment_dates:[];const key=JSON.stringify(rows);if(key===teacherDatesFingerprint)return;teacherDatesFingerprint=key;teacherDatesHost.replaceChildren();for(const row of rows)teacherDatesHost.append(action('انتظار '+row.date+' ('+row.count+')',()=>load(row.date)));teacherDatesHost.hidden=!rows.length;}
 function renderTeacherWaiting(){if(!teacherWaitingHost?.isConnected)return;const rows=Array.isArray(data?.assignments)?data.assignments:[];const key=JSON.stringify([selectedDate,rows,data.coverage_signing_ready,data.coverage_signatures]);if(key===teacherWaitingFingerprint)return;teacherWaitingFingerprint=key;teacherWaitingHost.replaceChildren();
  if(!rows.length){teacherWaitingHost.append(el('p','لا توجد تكليفات انتظار لحسابك في هذا التاريخ. يتحدث الجدول تلقائيًا عند وصول تكليف جديد.'));return;}
  const wrap=el('div');wrap.className='tl-cover-wrap-v3';const table=el('table');table.className='tl-cover-teacher-v3 tl-cover-grid-v3';table.setAttribute('aria-label','جدول حصص الانتظار المسندة لحسابي');const head=el('thead'),hr=el('tr'),tbody=el('tbody');for(const title of coverageHeaders){const th=el('th',title);th.scope='col';hr.append(th);}head.append(hr);table.append(head,tbody);wrap.append(table);
  for(const a of [...rows].sort((x,y)=>(Number(x.period_no??x.snapshot?.period_no)||0)-(Number(y.period_no??y.snapshot?.period_no)||0))){
   const snap=a.snapshot||{},tr=el('tr'),period=el('td',String(snap.period_no??a.period_no??'—'));if(snap.lesson_start&&snap.lesson_end)period.append(el('small',String(snap.lesson_start).slice(0,5)+' – '+String(snap.lesson_end).slice(0,5)));
   const teacherCell=el('td');teacherCell.append(el('strong',a.teacher||data.teacher_name||data.staff_name||'حسابي'),el('small',a.coverage_type==='teaching'?'تدريس':'إشراف'),pill(a.status,a.status==='cancelled'?'تكليف ملغى':a.status==='completed'?'مكتمل':'تكليف معتمد'));
   const signed=receiptDate(a),signature=el('td');if(signed)signature.append(pill('approved','تم توقيع الاستلام'),el('small',signed));
   else if(a.status==='approved'&&data.coverage_signing_ready){if(a.acknowledged_at)signature.append(el('small','اطلاع سابق — لم يوقّع'));signature.append(pill('pending','بانتظار التوقيع'),action('توقيع استلام التكليف',()=>{if(window.confirm('أقرّ باستلام هذا التكليف من حسابي؛ سيُحفظ وقت التوقيع دون تغيير التكليف.'))mutate({action:'sign_cover',assignment_id:a.id},'تم توقيع استلام التكليف.');}));}
   else if(a.status==='approved'&&!a.acknowledged_at)signature.append(action('تأكيد الاطلاع على التكليف',()=>mutate({action:'ack',assignment_id:a.id},'تم تأكيد الاطلاع على التكليف.')));
   else if(a.acknowledged_at)signature.append(pill('pending','تم الاطلاع — دون توقيع'));else signature.append(el('span','—'));
   tr.append(teacherCell,...classroomCells(snap),el('td',snap.subject||'—'),period,signature);labelCoverageRow(tr);tbody.append(tr);
  }teacherWaitingHost.append(wrap);
 }
 function renderInbox(notices=[]){
  if(!inboxHost||!inboxHost.isConnected)return;inboxHost.replaceChildren();
  if(!notices.length)return;
  inboxHost.append(el('h3','الإشعارات الجديدة ('+notices.length+')'));
  for(const n of notices){
   const box=el('div');box.className='tsops27-notice';
   const wording=el('div');wording.append(el('strong',n.title),el('p',n.message||('الحصة '+n.period_no+' · '+n.date)));
   box.append(wording,action('عرض التكليف',()=>load(n.date)),action('تم الاطلاع',()=>mutate({action:'read',notification_id:n.id},'تم تسجيل الاطلاع على الإشعار.')));inboxHost.append(box);
  }
 }
 async function mutate(payload,done){
  if(busy||!panel.isConnected)return;busy=true;
  const buttons=Array.from(body.querySelectorAll('button')).map(x=>[x,x.disabled]);for(const [x] of buttons)x.disabled=true;status.textContent='جارٍ تنفيذ العملية…';
  try{
   const result=await rpc(payload);if(!panel.isConnected)return;
   const message=typeof done==='function'?done(result):done;
   await load(selectedDate,message);
  }catch(e){if(panel.isConnected)status.textContent=errors[e.message]||'تعذر تنفيذ العملية.';}
  finally{busy=false;for(const [x,wasDisabled] of buttons)if(x.isConnected)x.disabled=wasDisabled;syncDirectControls?.();}
 }
 function render(draft=null){
  if(!panel.isConnected)return;body.replaceChildren();inboxHost=null;readCreateDraft=null;syncDirectControls=null;teacherWaitingHost=null;teacherDatesHost=null;teacherWaitingFingerprint='';teacherDatesFingerprint='';
  if(!data.term){
   const unavailable=section('الغياب والاستئذان وتأمين الانتظار');unavailable.append(el('p','لا يوجد جدول منشور يغطي التاريخ المحدد. لا يمكن إنشاء طلب أو تكليف انتظار دون جدول معتمد.'),action('عرض الفصل الدراسي المنشور',()=>load(null)));
   body.append(unavailable);return;
  }
  const term=data.term,admin=data.role==='admin',date=selectedDate,teacher=data.role==='teacher';
  const controls=el('div');controls.className='tsops27-controls';
  const day=input('date',date);day.min=term.start_date;day.max=term.end_date;day.setAttribute('aria-label','تاريخ الطلبات وتكليفات الانتظار');
  controls.append(field('اليوم الدراسي',day),action('تحديث',()=>load(day.value,'',true)),action('عرض أقرب فصل منشور',()=>load(null)));day.addEventListener('change',()=>{if(!busy&&day.value)load(day.value);});body.append(controls);
  const shortcuts=el('div');shortcuts.className='tl34-ops-shortcuts';
  const go=(label,target)=>action(label,()=>{if(target?.isConnected)target.scrollIntoView({block:'start',behavior:'smooth'});});
  const create=section(admin?'تأمين الحصص مباشرة':'طلب غياب أو استئذان');
  const requests=section(admin?'طلبات المعلمين وسجل الغياب':'طلباتي');
  const waiting=section(admin?'تأمين حصص الانتظار':'حصص الانتظار المكلف بها');if(admin||teacher)waiting.append(action('طباعة الجدول A4',()=>printCoverage(waiting,date)));
  shortcuts.append(go(admin?'تأمين حصص الانتظار':'حصص الانتظار',waiting),go(admin?(girls?'تأمين مباشر لمعلمة':'تأمين مباشر لمعلم'):'طلب غياب أو استئذان',create),go(admin?'متابعة الطلبات':'متابعة طلباتي',requests));body.append(shortcuts);
  if(date!==data.today)body.append(el('p','التاريخ المعروض: '+date+' (اليوم الفعلي: '+data.today+'). اختر يومًا دراسيًا للتسجيل والتكليف.'));
  const quick=el('div');quick.className='tsops27-dates';
  for(const row of data.pending_dates||[])quick.append(action('طلبات '+row.date+' ('+row.count+')',()=>load(row.date)));
  if(teacher){teacherDatesHost=el('div');teacherDatesHost.className='tl-teacher-dates-v3';quick.append(teacherDatesHost);}
  if(quick.childElementCount)body.append(quick);if(teacher)renderTeacherDates();
  if(teacher){inboxHost=el('div');inboxHost.className='tsops27-inbox';body.append(inboxHost);renderInbox(data.due_notifications||[]);}
  if(!data.instruction_day)body.append(pill('cancelled','هذا التاريخ ليس يومًا دراسيًا'));
  else if(!data.timing_ready){
   body.append(pill('pending',admin?'لا يوجد توقيت حصص معتمد للتاريخ '+date+'؛ التأمين والموافقة متوقفان لهذا التاريخ.':'يمكن إرسال طلبك، وسيتم اعتماده بعد اعتماد توقيت الحصص من الإدارة.'));
   if(admin){const settings=el('details'),heading=el('summary','إعداد توقيت الحصص'),host=el('div');settings.className='tl34-ops-timing';settings.append(heading,host);let opened=false;
    settings.addEventListener('toggle',()=>{if(!settings.open||opened)return;opened=true;host.append(el('p','جارٍ تحميل إعدادات التوقيت…'));Promise.resolve().then(()=>{host.replaceChildren();return tsBellSettings27(host,sourceSchoolId,schoolName,async saved=>{if(!settings.isConnected||!panel.isConnected||selectedDate!==date)return;await load(date,next=>next.timing_ready?'تم حفظ التوقيت وتحديث جاهزية التأمين للتاريخ '+date+'.':'تم حفظ التوقيت ابتداءً من '+saved.effective_from+'؛ لا يزال التاريخ '+date+' بلا توقيت ساري.',true);});}).catch(()=>{host.replaceChildren(el('p','تعذر فتح الإعدادات. افتح إعداد توقيت الحصص من خدمة الجدول الدراسي.'));});});
    body.append(settings);
   }
  }
  if(admin&&data.timing_ready)body.append(pill('approved','توقيت الحصص معتمد للتاريخ '+date+'.'));
  const canCreate=data.instruction_day&&date>=data.today;
  if(canCreate){
   const form=el('form'),fields=el('div');fields.className='tsops27-fields';
   let who=null;
   if(admin){who=el('select');who.required=true;choice(who,'','اختر '+teacherLabel);for(const s of data.teachers||[])choice(who,s.id,s.name);fields.append(field(teacherLabel,who));}
   const type=el('select');for(const [k,v] of Object.entries(typeNames))choice(type,k,v);
   const st=input('time'),en=input('time'),startLabel=field('من الساعة',st),endLabel=field('إلى الساعة',en);
   st.step=60;en.step=60;
   function changeType(){const timed=type.value!=='absence';startLabel.hidden=!timed;endLabel.hidden=!timed;st.required=type.value==='permission';en.required=type.value==='permission';st.disabled=!timed;en.disabled=!timed;if(!timed){st.value='';en.value='';}}
   type.addEventListener('change',changeType);fields.append(field(admin?'سبب التأمين':'نوع الطلب',type),startLabel,endLabel);changeType();
   const reason=el('textarea');reason.maxLength=500;reason.rows=2;reason.placeholder='سبب مختصر (اختياري)';const save=el('button',admin?'تأمين الحصص مباشرة':'إرسال الطلب');save.type='submit';save.disabled=admin&&!data.timing_ready;
   if(admin){if(draft?.date===date){if([...who.options].some(o=>o.value===draft.staff))who.value=draft.staff;if([...type.options].some(o=>o.value===draft.type))type.value=draft.type;st.value=draft.start;en.value=draft.end;reason.value=draft.reason;changeType();}readCreateDraft=()=>({date,staff:who.value,type:type.value,start:st.value,end:en.value,reason:reason.value});}
   if(admin)create.append(el('p','اختر '+teacherLabel+' والتاريخ. تُؤمّن الحصص بالبدلاء المتاحين دون انتظار طلب أو موافقة أخرى.'));
   let collectChoices=()=>null;
   form.append(fields,field('ملاحظات',reason),save);create.append(form);
   if(admin){const guidance=el('p');guidance.setAttribute('role','status');guidance.className='tsbell27-hint';const refresh=action('تحديث جاهزية التأمين',()=>load(date,next=>next.timing_ready?'تم تحديث حالة توقيت الحصص؛ التأمين متاح لليوم المحدد.':'لا يوجد توقيت ساري للتاريخ '+date+'.',true));
    const preview=section('معاينة الحصص والبدلاء المتاحين');preview.classList.add('tl-cover-preview-v1');preview.setAttribute('aria-live','polite');preview.style.margin='12px 0';
    let previewToken=0,previewTimer=null,plan=null,planKey='',choiceRows=[];
    const renderSerial=serial;
    const supportsSelection=()=>plan?.selection_ready===true;
    function selectionConflict(){const seen=new Set();for(const r of choiceRows){if(!r.select?.value)continue;const k=r.period+'|'+r.select.value;if(seen.has(k))return true;seen.add(k);}return false;}
    collectChoices=()=>supportsSelection()?choiceRows.map(r=>({session_id:r.id,staff_id:r.select?.value||null})):null;
    const details=()=>({date,staff_id:who.value,request_type:type.value,start_time:type.value==='absence'?null:st.value||null,end_time:type.value==='absence'?null:en.value||null});
    const key=()=>JSON.stringify(details());
    function invalidRange(){return (type.value==='permission'&&(!st.value||!en.value))||((st.value||en.value)&&(!st.value||!en.value||st.value>=en.value));}
    function validateDirect(){const invalid=invalidRange(),ready=plan&&planKey===key()&&plan.timing_ready===true&&renderSerial===serial,conflict=supportsSelection()&&selectionConflict();
     const message=!data.timing_ready?'التأمين متوقف: لا يوجد توقيت معتمد للتاريخ '+date+'. احفظ التوقيت أولًا أو حدّث الجاهزية.':!who.value?'اختر '+teacherLabel+' لعرض الحصص والبدلاء.':invalid?'حدد بداية ونهاية صحيحتين؛ يجب أن تكون النهاية بعد البداية.':!ready?'راجع معاينة البدلاء قبل اعتماد التأمين.':conflict?'اختر بديلًا مختلفًا للحصص المتزامنة.':'جاهز للتأمين المباشر بتاريخ '+date+'. يتطلب التنفيذ تأكيدك.';
     if(guidance.textContent!==message)guidance.textContent=message;save.disabled=busy||!data.timing_ready||!who.value||!!invalid||!ready||conflict;st.setAttribute('aria-invalid',String(!!invalid));en.setAttribute('aria-invalid',String(!!invalid));}
    function showPlan(p){
     const lessons=Array.isArray(p.lessons)?p.lessons:[],active=lessons.filter(x=>x.affected===true&&x.elapsed===false),available=active.filter(x=>Array.isArray(x.candidates)&&x.candidates.length);
     preview.replaceChildren(el('h3','معاينة الحصص والبدلاء المتاحين'));
     preview.append(el('p',active.length+' حصة متبقية متأثرة · '+available.length+' لها بدلاء متاحون · '+(active.length-available.length)+' تحتاج مراجعة'));
     if(!p.workload_ready)preview.append(pill('pending','لا توجد إعدادات نصاب انتظار مكتملة؛ راجع الإدارة.'));
     if(!lessons.length)preview.append(el('p','لا توجد حصص في جدول المعلم لهذا اليوم. لن يُسند تكليف انتظار.'));
     else if(!active.length)preview.append(el('p','لا توجد حصص متبقية ضمن نطاق الغياب أو الاستئذان. يمكن تسجيل الطلب دون إسناد حصص منتهية.'));
     choiceRows=[];
     const manual=p.selection_ready===true;
     if(manual&&(active.some(l=>typeof l.session_id!=='string'||!l.session_id)||new Set(active.map(l=>l.session_id)).size!==active.length))throw new Error('CONNECTION_FAILED');
     if(!manual)preview.append(el('p','البدلاء أدناه للمعاينة فقط؛ الاعتماد آلي في النسخة الحالية.'));
     const wrap=el('div');wrap.style.cssText='overflow-x:auto;max-width:100%;min-width:0';
     const table=el('table');table.style.cssText='width:100%;min-width:540px;border-collapse:collapse';
     table.className='tl-cover-table-v2 tl-cover-grid-v3';wrap.className='tl-cover-wrap-v3';table.setAttribute('aria-label','معاينة حصص الانتظار والبدلاء');
     const head=el('thead'),hr=el('tr');
     for(const name of coverageHeaders){
      const th=el('th',name);th.scope='col';th.style.cssText='background:var(--primary,#254f54);color:white;padding:9px';hr.append(th);
     }
     head.append(hr);table.append(head);const tbody=el('tbody'),reserved=new Set();
     for(const l of lessons){
      const row=el('tr'),candidates=Array.isArray(l.candidates)?l.candidates:[],eligible=l.affected===true&&l.elapsed===false;
      const period=el('td',String(l.period_no??'—'));
      if(l.lesson_start&&l.lesson_end){const time=el('small',String(l.lesson_start).slice(0,5)+' – '+String(l.lesson_end).slice(0,5));time.style.display='block';period.append(time);}
      const td=el('td');
      if(l.elapsed===true)td.append(pill('completed','حصة منتهية — لا تُسند بأثر رجعي'));
      else if(!eligible)td.append(pill('cancelled','خارج الفترة المحددة'));
      else if(!candidates.length){td.append(pill('pending','لا يوجد بديل مستوفٍ للشروط حاليًا'));if(manual)choiceRows.push({id:l.session_id,period:l.period_no,select:null});}
      else if(manual){
       const sel=el('select');sel.setAttribute('aria-label','اختيار البديل للحصة '+l.period_no);sel.style.cssText='width:100%;min-width:170px;max-width:100%';
       choice(sel,'','دون بديل — متابعة لاحقًا');
       for(const c of candidates)choice(sel,c.staff_id,c.teacher+' · '+(c.exact_subject_match?'مطابق للمادة':c.department_match?'مطابق للقسم':'إشراف')+' · نصاب '+c.weekly_lessons+' · انتظار '+c.daily_cover);
       const suggested=candidates.find(c=>!reserved.has(l.period_no+'|'+c.staff_id));sel.value=suggested?.staff_id||'';
       if(sel.value)reserved.add(l.period_no+'|'+sel.value);
       sel.addEventListener('change',validateDirect);td.append(sel);choiceRows.push({id:l.session_id,period:l.period_no,select:sel});
      }else{
       const options=el('details'),summary=el('summary');summary.append(el('strong',candidates[0].teacher),el('small',' (مقترح) · '+candidates.length+' متاح'));options.append(summary);
       for(const c of candidates)options.append(el('p',c.teacher+' — '+(c.exact_subject_match?'مطابق للمادة':c.department_match?'مطابق للقسم':'إشراف')+' · نصاب '+c.weekly_lessons+' · انتظار '+c.daily_cover));td.append(options);
      }
      row.append(td,...classroomCells(l),el('td',l.subject||'—'),period,el('td',eligible?'قبل الاعتماد':'—'));labelCoverageRow(row);
      for(const cell of row.children)cell.style.cssText='padding:9px;border-bottom:1px solid #dce5e3;vertical-align:middle;overflow-wrap:anywhere';
      tbody.append(row);
     }
     table.append(tbody);wrap.append(table);preview.append(wrap);
     preview.append(el('p','المعاينة لا تسجل غيابًا ولا تُسند حصصًا. يعاد التحقق من توافر البديل والنصاب وقت الاعتماد.'),action('تحديث البدلاء المتاحين',schedulePreview));
    }
    function schedulePreview(){
     const token=++previewToken;clearTimeout(previewTimer);plan=null;planKey='';choiceRows=[];validateDirect();preview.replaceChildren(el('h3','معاينة الحصص والبدلاء المتاحين'));
     if(!data.timing_ready||!who.value||invalidRange()){preview.append(el('p',!data.timing_ready?'اعتمد توقيت الحصص لعرض البدلاء.':!who.value?'اختر المعلم أو المعلمة لعرض الحصص.':'أكمل الفترة الزمنية أولًا.'));return;}
     const payload=details(),id=key();preview.append(el('p','جارٍ التحقق من الجدول والنصاب وتوافر البدلاء…'));
     previewTimer=setTimeout(async()=>{if(!form.isConnected||token!==previewToken)return;
      try{const p=await rpc({action:'cover_plan',...payload});if(!form.isConnected||token!==previewToken||id!==key()||selectedDate!==date)return;
       if(p?.date!==date||p?.staff_id!==who.value||!Array.isArray(p.lessons))throw new Error('CONNECTION_FAILED');
       if(p.timing_ready!==true)throw new Error('OPS_TIMING_REQUIRED');plan=p;planKey=id;showPlan(p);validateDirect();
      }catch(e){if(!form.isConnected||token!==previewToken)return;plan=null;planKey='';preview.replaceChildren(el('h3','معاينة الحصص والبدلاء المتاحين'),el('p',errors[e.message]||'تعذر تحميل البدلاء؛ لم يتم تنفيذ أي تأمين.'),action('إعادة تحميل البدلاء',schedulePreview));validateDirect();}
     },180);
    }
    for(const control of [who,type,st,en]){control.addEventListener('input',schedulePreview);control.addEventListener('change',schedulePreview);}
    form.insertBefore(guidance,save);form.insertBefore(preview,save);if(!data.timing_ready)create.append(refresh);syncDirectControls=validateDirect;schedulePreview();}
   form.onsubmit=e=>{e.preventDefault();if(busy)return;syncDirectControls?.();if(admin&&!data.timing_ready){status.textContent=errors.OPS_TIMING_REQUIRED;return;}if(admin&&!who.value){status.textContent='يرجى اختيار '+teacherLabel+'.';return;}
    if((st.value||en.value)&&(!st.value||!en.value||st.value>=en.value)){status.textContent=errors.OPS_INVALID_TIME;return;}
    if(admin&&(save.disabled||!panel.isConnected)){status.textContent='يجب اكتمال معاينة الحصص والبدلاء قبل الاعتماد.';return;}if(admin&&!window.confirm('هل تعتمد تأمين حصص '+who.selectedOptions[0].textContent+' مباشرة؟ ستُسند الحصص للبدلاء المتاحين وتظهر في حساباتهم.'))return;
    const choices=admin?collectChoices():null;
    mutate({action:admin?(choices===null?'direct_cover':'direct_cover_selected'):'create',...(choices===null?{}:{choices}),date,staff_id:who?.value||null,request_type:type.value,start_time:type.value==='absence'?null:st.value||null,end_time:type.value==='absence'?null:en.value||null,reason:reason.value.trim()||null},admin?v=>'تم التأمين المباشر: '+v.covered+' حصة مؤمّنة، '+v.uncovered+' تحتاج تأمينًا.':'تم تسجيل الطلب بانتظار اعتماد الإدارة.');
   };
  }
  if(!canCreate){create.append(el('p',date<data.today?'لا يمكن التأمين المباشر بأثر رجعي. التاريخ المحدد '+date+'؛ اختر اليوم '+data.today+' أو يومًا دراسيًا لاحقًا.':'التاريخ '+date+' ليس يومًا دراسيًا منشورًا؛ اختر يومًا دراسيًا مناسبًا.'));if(admin&&date!==data.today)create.append(action('عرض اليوم '+data.today,()=>load(data.today)));}
  const prime=el('div');prime.className='tl34-ops-primary';body.append(prime);
  if(!admin)body.append(waiting);
  body.append(create);
  if(admin){
   const approved=(data.requests||[]).filter(r=>r.status==='approved'),affected=approved.flatMap(r=>r.affected||[]).filter(x=>x.status!=='cancelled');
   const covered=affected.filter(x=>x.status==='covered').length;
   const totals=el('div');totals.className='tl34-ops-totals';
   for(const [label,n] of [['الحصص المتأثرة',affected.length],['مؤمّنة',covered],['تحتاج تأمينًا',affected.length-covered]]){const m=el('span');m.append(el('strong',String(n)),el('small',label));totals.append(m);}
   waiting.append(totals);
   if(!approved.length)waiting.append(el('p','لا توجد حصص متأثرة مسجلة لهذا اليوم. اختر '+teacherLabel+' للتأمين المباشر أو راجع الطلبات.'),go('تأمين مباشر',create),go('مراجعة الطلبات',requests));
   body.append(waiting);
  }
  if(!(data.requests||[]).length)requests.append(el('p','لا توجد طلبات لهذا اليوم.'));
  for(const r of data.requests||[]){
   const card=el('article');card.className='tsops27-card';const line=el('div');line.className='tsops27-cardhead';
   line.append(el('strong',(admin?r.teacher+' — ':'')+(typeNames[r.type]||r.type)),pill(r.status));card.append(line);
   const dateInfo=r.date+(r.start_time?' · '+String(r.start_time).slice(0,5)+' – '+String(r.end_time).slice(0,5):' · يوم كامل');card.append(el('small',dateInfo));
   if(r.reason)card.append(el('p',r.reason));if(r.review_notes)card.append(el('p','ملاحظات الإدارة: '+r.review_notes));
   if(admin&&r.status==='pending'){
    const notes=input('text');notes.maxLength=500;notes.placeholder='ملاحظة القرار (اختيارية)';notes.setAttribute('aria-label','ملاحظة القرار');
    const actions=el('div');actions.className='tsops27-actions';
    const approve=action('موافقة وتأمين الحصص',()=>{if(window.confirm('هل تعتمد الطلب؟ ستُسند الحصص المتاحة للبدلاء تلقائيًا وتسجل الإشعارات.'))mutate({action:'review',request_id:r.id,decision:'approve',notes:notes.value.trim()||null},v=>'تم الاعتماد: '+v.covered+' حصة مؤمّنة، '+v.uncovered+' دون بديل متاح.');});
    approve.disabled=!data.timing_ready;
    actions.append(approve,action('رفض الطلب',()=>{if(window.confirm('هل تعتمد رفض الطلب؟'))mutate({action:'review',request_id:r.id,decision:'reject',notes:notes.value.trim()||null},'تم رفض الطلب.');}));card.append(notes,actions);
   }
   if(r.status==='approved'){
    const a=r.affected||[];const covered=a.filter(x=>x.status==='covered').length;card.append(el('p','الحصص المتأثرة: '+a.length+' · المؤمّنة: '+covered+' · غير المؤمّنة: '+(a.length-covered)));
    if(admin&&a.length){
     const wrap=el('div');wrap.style.cssText='overflow-x:auto;max-width:100%;min-width:0';
     const table=el('table');table.className='tl-cover-register-v2 tl-cover-grid-v3';wrap.className='tl-cover-wrap-v3';table.setAttribute('aria-label','سجل حصص الانتظار المعتمدة');table.style.cssText='width:100%;min-width:540px;border-collapse:collapse';
     const head=el('thead'),hr=el('tr');for(const title of coverageHeaders){const th=el('th',title);th.scope='col';th.style.cssText='background:var(--primary,#254f54);color:white;padding:9px';hr.append(th);}head.append(hr);table.append(head);
     const tbody=el('tbody');
     for(const af of a){
      const snap=af.snapshot||{},assignment=af.assignment,tr=el('tr'),period=el('td',String(snap.period_no??'—'));
      if(snap.lesson_start&&snap.lesson_end)period.append(el('small',String(snap.lesson_start).slice(0,5)+' – '+String(snap.lesson_end).slice(0,5)));
      const teacherCell=el('td');
      if(assignment){teacherCell.append(el('strong',assignment.teacher||'—'),el('small',assignment.coverage_type==='teaching'?'تدريس':'إشراف'));}
      else teacherCell.append(pill(af.status,af.status==='cancelled'?'ملغاة':'غير مؤمّنة'));
      if(af.needs_review)teacherCell.append(pill('pending','تغير الجدول — يحتاج مراجعة'));
      if(!af.needs_review&&assignment?.status!=='completed'&&af.status!=='cancelled'){
       if((af.candidates||[]).length){const sel=el('select');sel.setAttribute('aria-label','البديل للحصة '+(snap.period_no??''));choice(sel,'','اختر من البدلاء المتاحين');for(const c of af.candidates)choice(sel,c.staff_id,c.teacher+' — نصاب '+c.weekly_lessons+'، انتظار '+c.substitution_count);sel.style.cssText='width:100%;min-width:155px';
        const set=action(assignment?'تغيير البديل':'تعيين بديل',()=>{if(!sel.value){status.textContent='اختر البديل أولًا.';return;}if(window.confirm('اعتماد البديل المحدد للحصة؟'))mutate({action:'assign',affected_id:af.id,substitute_staff_id:sel.value,expected_assignment_id:assignment?.id||null},'تم اعتماد البديل وإضافة إشعاره.');});teacherCell.append(sel,set);
       }else if(!assignment&&af.status==='pending')teacherCell.append(el('small','لا يوجد بديل مستوفٍ للشروط حاليًا.'));
      }
      tr.append(teacherCell,...classroomCells(snap),el('td',snap.subject||'—'),period,receiptCell(assignment));labelCoverageRow(tr);
      for(const cell of tr.children){cell.style.cssText='padding:9px;border-bottom:1px solid #dce5e3;vertical-align:middle;overflow-wrap:anywhere';for(const small of cell.querySelectorAll('small'))small.style.display='block';}
      tbody.append(tr);
     }
     table.append(tbody);wrap.append(table);card.append(wrap);
    }else{
    for(const af of a){
     const box=el('div');box.className='tsops27-affected';box.append(el('strong',periodText(af.snapshot||{})),pill(af.status,af.status==='pending'?'غير مؤمّنة':null));
     if(af.needs_review)box.append(pill('pending','تغير الجدول بعد الموافقة — يحتاج مراجعة الإدارة'));
     if(admin&&af.assignment){box.append(el('p','البديل: '+af.assignment.teacher+' · '+(af.assignment.coverage_type==='teaching'?'تدريس':'إشراف')+(af.assignment.acknowledged_at?' · تم الاطلاع':' · بانتظار الاطلاع')));}
     if(admin&&!af.needs_review&&af.assignment?.status!=='completed'&&af.status!=='cancelled'){
      if((af.candidates||[]).length){const sel=el('select');choice(sel,'','اختر من البدلاء المتاحين');for(const c of af.candidates)choice(sel,c.staff_id,c.teacher+' — '+(c.exact_subject_match?'مطابق للمادة':c.department_match?'مطابق للقسم':'إشراف')+' — نصاب '+c.weekly_lessons+'، انتظار '+c.substitution_count);
       const set=action(af.assignment?'تغيير البديل':'تعيين بديل',()=>{if(!sel.value){status.textContent='اختر البديل أولًا.';return;}if(window.confirm('اعتماد البديل المحدد للحصة؟'))mutate({action:'assign',affected_id:af.id,substitute_staff_id:sel.value,expected_assignment_id:af.assignment?.id||null},'تم اعتماد البديل وإضافة إشعاره.');});box.append(sel,set);
      }else if(af.status==='pending')box.append(el('p','لا يوجد بديل مستوفٍ لشروط التوقيت والنصاب حاليًا.'));
     }
     card.append(box);
    }
    }
   }
   if(admin&&r.status==='approved'){
    const short=el('article');short.className='tsops27-card';short.append(el('strong',r.teacher+' — '+(typeNames[r.type]||r.type)),pill(r.status),go('عرض حصص الانتظار',waiting));requests.append(short);waiting.append(card);
   }else requests.append(card);
  }
  body.append(requests);
  if(teacher){teacherWaitingHost=el('div');waiting.append(teacherWaitingHost);renderTeacherWaiting();}
  if(initialView==='waiting'){if(admin)prime.append(create);prime.append(waiting);}else if(initialView==='request')prime.append(create);else prime.remove();
 }
 async function load(date=null,message='',preserveDraft=false){
  if(!panel.isConnected)return;const n=++serial;status.textContent='جارٍ تحميل الطلبات والتكليفات…';
  try{const result=await rpc({action:'day',date:date||null});if(n!==serial||!panel.isConnected)return;const draft=preserveDraft&&selectedDate===result.date?readCreateDraft?.():null;data=result;selectedDate=data.date;status.textContent=(typeof message==='function'?message(result):message)||'تم التحقق من صلاحية الحساب والمدرسة.';render(draft);return true;}
  catch(e){if(n!==serial||!panel.isConnected)return;status.textContent=preserveDraft?'تعذر تحديث جاهزية التأمين؛ أعد المحاولة من زر التحديث.':errors[e.message]||'تعذر تحميل الخدمة.';if(!data){body.replaceChildren(action('إعادة المحاولة',()=>load(date)));}}
 }
 await load(nextSchoolDate());
 const timer=setInterval(async()=>{if(!panel.isConnected){clearInterval(timer);return;}if(busy||data?.role!=='teacher'||!inboxHost?.isConnected||!selectedDate)return;const n=serial,date=selectedDate;try{const x=await rpc({action:'day',date});if(busy||!panel.isConnected||n!==serial||selectedDate!==date)return;if(x.role!=='teacher'||x.date!==date||!x.term){void load(date);return;}data={...data,assignments:x.assignments,assignment_dates:x.assignment_dates,due_notifications:x.due_notifications,coverage_signing_ready:x.coverage_signing_ready,coverage_signatures:x.coverage_signatures,teacher_name:x.teacher_name??data.teacher_name,staff_name:x.staff_name??data.staff_name};renderInbox(data.due_notifications||[]);renderTeacherDates();renderTeacherWaiting();}catch(e){if(n!==serial||busy||!panel.isConnected)return;if(['AUTH_REQUIRED','AUTH_FAILED','SCHOOL_DENIED','OPS_DENIED','OPS_TEACHER_DENIED'].includes(e.message)){data={...data,assignments:[],assignment_dates:[],due_notifications:[],coverage_signatures:{}};renderInbox([]);renderTeacherDates();renderTeacherWaiting();status.textContent=errors[e.message]||'تعذر التحقق من صلاحية الحساب.';}}},60000);
}

/* V2.7 — school-managed daily and timed supervision, no attendance tracking */
async function tsSupervisionPanel27(root,sourceSchoolId,schoolName,schoolType){
 const panel=el('section');panel.className='tsduty27';root.append(panel);
 const header=el('div');header.className='tsduty27-head';header.append(el('h3','الإشراف اليومي'),el('p',schoolName));panel.append(header);
 const status=el('p','جارٍ تحميل الإشراف…');status.setAttribute('role','status');panel.append(status);
 const content=el('div');panel.append(content);
 const teacherLabel=schoolType==='girls'?'المعلمة المكلفة':'المعلم المكلف';
 function openFieldReport(day,dutyId=null){
  if(busy||!panel.isConnected)return;panel.hidden=true;const reportHost=el('div');root.append(reportHost);
  reportHost.append(button('العودة إلى الإشراف اليومي',()=>{reportHost.remove();panel.hidden=false;void load(selectedDate);}));
  const content=el('div');reportHost.append(content);void fieldReport(content,{source_school_id:sourceSchoolId,role:data.role==='admin'?'school_admin':'teacher'},day,dutyId);
 }
 const labels={assigned:'مكلف',completed:'تم التنفيذ',uncovered:'يحتاج بديلًا',cancelled:'ملغى',replaced:'استُبدل المكلف'};
 const errors={AUTH_REQUIRED:'يلزم تسجيل الدخول مجددًا.',AUTH_FAILED:'تعذر التحقق من الحساب.',SCHOOL_DENIED:'لا توجد صلاحية لهذه المدرسة.',OPS_DENIED:'لا توجد صلاحية لهذه العملية.',OPS_SCHOOL_UNLINKED:'لم يكتمل ربط المدرسة بالجدول الموحد بعد.',OPS_TEACHER_UNLINKED:'لم يكتمل ربط حساب المعلم بالجدول.',OPS_INVALID_DATE:'اختر اليوم أو تاريخًا قادمًا.',OPS_INVALID_TIME:'تحقق من الفترة ووقت البداية والنهاية.',OPS_NOT_INSTRUCTION_DAY:'التاريخ المحدد ليس يومًا دراسيًا ضمن جدول منشور.',OPS_TIMING_REQUIRED:'اعتمد توقيت الحصص لهذا التاريخ أولًا لاختيار فترة محددة.',OPS_STALE_REQUEST:'تغير التكليف، يرجى تحديث القائمة.',OPS_REQUEST_DENIED:'لا يمكن الوصول إلى التكليف المحدد.',DUTY_INVALID_DETAILS:'أدخل اسم المهمة والموقع.',DUTY_TEACHER_UNAVAILABLE:'المكلف لم يعد متاحًا بسبب الجدول أو الغياب أو تكليف آخر؛ حدّث قائمة المتاحين.',DUTY_NOT_ENDED:'يمكن تسجيل التنفيذ بعد انتهاء الفترة أو اليوم الدراسي.',OPS_FAILED:'تعذر تنفيذ العملية ولم يُؤكد الحفظ.',CONNECTION_FAILED:'تعذر الاتصال بالخدمة.'};
 let data=null,busy=false,serial=0,selectedDate=null;
 const rpc=async payload=>{
  const {data:auth,error}=await db.auth.getSession();if(error||!auth.session?.access_token)throw new Error('AUTH_REQUIRED');
  const r=await fetch('https://qorcescvkfhwgqgphzcj.supabase.co/functions/v1/teacher360-live/operations',{method:'POST',headers:{Authorization:'Bearer '+auth.session.access_token,'Content-Type':'application/json'},body:JSON.stringify({...payload,source_school_id:sourceSchoolId}),cache:'no-store'});
  const x=await r.json().catch(()=>({}));if(!r.ok||x.ok!==true||x.source_school_id!==sourceSchoolId.toLowerCase())throw new Error(x.error||'CONNECTION_FAILED');return x.data;
 };
 const button27=(text,fn)=>{const b=button(text,fn);b.type='button';return b;};
 const input=(type,value='')=>{const e=el('input');e.type=type;e.value=value;return e;};
 const choice=(s,v,n)=>{const o=el('option',n);o.value=v;s.append(o);};
 const field=(name,e)=>{const l=el('label',name);l.append(e);return l;};
 const section=name=>{const s=el('div');s.className='tsduty27-section';s.append(el('h3',name));return s;};
 const badge=(v,text)=>{const e=el('span',text||labels[v]||v);e.className='tsduty27-badge tsduty27-'+v;return e;};
 const hm=v=>v?String(v).slice(0,5):'';
 const duration=d=>d.scope==='day'?'مسؤولية اليوم الدراسي':hm(d.start_time)+' – '+hm(d.end_time);
 async function mutate(q,message){
  if(busy||!panel.isConnected)return;busy=true;const buttons=Array.from(content.querySelectorAll('button')).map(b=>[b,b.disabled]);for(const [b]of buttons)b.disabled=true;status.textContent='جارٍ حفظ التغيير…';
  try{await rpc(q);if(panel.isConnected)await load(selectedDate,message);}
  catch(e){if(panel.isConnected)status.textContent=errors[e.message]||'تعذر تنفيذ العملية.';}
  finally{busy=false;for(const [b,wasDisabled]of buttons)if(b.isConnected)b.disabled=wasDisabled;}
 }
 function printReport(){
  const w=window.open('','_blank','width=1000,height=800');if(!w){status.textContent='تعذر فتح نافذة الطباعة. اسمح بالنوافذ المنبثقة.';return;}
  const doc=w.document;doc.title='تقرير الإشراف اليومي - '+schoolName;doc.documentElement.lang='ar';doc.documentElement.dir='rtl';
  const css=doc.createElement('style');css.textContent='body{font:14px Arial,sans-serif;color:#173c40;padding:22px}h1{font-size:22px;margin:12px 0}p{line-height:1.7}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border:1px solid #b7c7c9;padding:9px;text-align:right;vertical-align:top}th{background:#e7efee}tr{break-inside:avoid}small{color:#50676b}@page{size:A4 landscape;margin:12mm}@media print{.printBtn{display:none}}';doc.head.append(css);
  const node=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
  const title=node('h1','تقرير الإشراف اليومي');doc.body.append(title,node('p',schoolName+' · التاريخ: '+selectedDate+' · الفصل '+data.term.semester+' لعام '+data.term.academic_year+'هـ'));
  const c=data.counts||{};doc.body.append(node('p','المكلفون: '+(c.assigned||0)+' · تم التنفيذ: '+(c.completed||0)+' · يحتاج بديلًا: '+(c.uncovered||0)+' · ملغى: '+(c.cancelled||0)+' · استُبدل: '+(c.replaced||0)));
  const table=node('table'),thead=node('thead'),tr=node('tr');for(const label of ['المكلف','الموقع','المهمة','الفترة','الحالة','الاطلاع / التنفيذ'])tr.append(node('th',label));thead.append(tr);table.append(thead);
  const tbody=node('tbody');for(const d of data.duties||[]){const row=node('tr');for(const value of [d.teacher,d.location,d.title,duration(d),labels[d.status]||d.status,(d.acknowledged_at?'تم الاطلاع':'—')+(d.completed_at?' / '+(d.completion_role==='admin'?'إدارة':'إفادة المعلم'):'')+(d.needs_review?' / يحتاج مراجعة':'')])row.append(node('td',value));tbody.append(row);}
  if(!(data.duties||[]).length){const row=node('tr'),cell=node('td','لا توجد تكليفات لهذا اليوم');cell.colSpan=6;row.append(cell);tbody.append(row);}table.append(tbody);
  const print=node('button','طباعة التقرير');print.className='printBtn';print.onclick=()=>w.print();doc.body.append(table,node('p','اعتماد الإدارة: ____________________'),print);w.focus();w.print();
 }
 function render(){
  if(!panel.isConnected)return;content.replaceChildren();
  if(!data.term){content.append(el('p','لا يوجد جدول منشور لهذا التاريخ. يمكن استخدام الإشراف بعد اكتمال ربط المدرسة ونشر جدول الفصل.'),button27('عرض الفصل المتاح',()=>load(null)));return;}
  const admin=data.role==='admin',date=selectedDate,term=data.term;
  const bar=el('div');bar.className='tsduty27-bar';const day=input('date',date);day.min=term.start_date;day.max=term.end_date;day.setAttribute('aria-label','تاريخ الإشراف');day.addEventListener('change',()=>{if(!busy&&day.value)load(day.value);});
  bar.append(field('اليوم',day),button27('تحديث',()=>load(day.value)));if(admin)bar.append(button27('طباعة التقرير اليومي',printReport),button27('التقرير الميداني والتنبيهات',()=>openFieldReport(day.value)));content.append(bar);
  const upcoming=el('div');upcoming.className='tsduty27-actions';for(const d of data.upcoming_dates||[])upcoming.append(button27(d.date+' ('+d.count+')',()=>load(d.date)));if(upcoming.childElementCount)content.append(upcoming);
  if(!data.instruction_day)content.append(badge('cancelled','هذا التاريخ ليس يومًا دراسيًا'));
  const counts=data.counts||{};const metrics=el('div');metrics.className='tsduty27-metrics';for(const [title,key]of [['مكلف','assigned'],['تم الاطلاع','acknowledged'],['تم التنفيذ','completed'],['يحتاج بديلًا','uncovered']]){const o=el('div');o.append(el('small',title),el('strong',String(counts[key]||0)));metrics.append(o);}content.append(metrics);
  let editForm=null,fillReplacement=null;
  if(admin&&data.instruction_day&&date>=data.today){
   const box=section('إضافة تكليف إشراف');editForm=box;
   const form=el('form'),fields=el('div');fields.className='tsduty27-fields';
   const loc=input('text');loc.maxLength=100;loc.required=true;loc.placeholder='مثل الساحة أو الممر أو البوابة';
   const title=input('text','إشراف');title.required=true;title.maxLength=100;
   const mode=el('select');choice(mode,'day','مسؤولية اليوم الدراسي');choice(mode,'period','فترة محددة');
   const period=el('select');choice(period,'custom','فترة زمنية يحددها المدير');
   for(const p of data.periods||[])choice(period,String(p.period_no),'الحصة '+p.period_no+' ('+hm(p.start_time)+' – '+hm(p.end_time)+')');
   const st=input('time'),en=input('time');st.step=60;en.step=60;
   const periodLabel=field('الحصة أو الفترة',period),stLabel=field('من الساعة',st),enLabel=field('إلى الساعة',en);
   fields.append(field('موقع الإشراف',loc),field('اسم المهمة',title),field('نوع التكليف',mode),periodLabel,stLabel,enLabel);
   const note=el('p');note.className='tsduty27-hint';const candidate=el('select');candidate.required=true;candidate.disabled=true;choice(candidate,'','جارٍ تحميل الأسماء…');
   const candidateLabel=field(teacherLabel,candidate);const candidateStatus=el('p');candidateStatus.className='tl33-candidate-status';candidateStatus.setAttribute('role','status');const save=el('button','اعتماد التكليف');save.type='submit';save.disabled=true;
   let replaces=null,original=null,optionSerial=0;const renderSeq=serial;
   const options=button27('تحديث الأسماء',()=>requestOptions());
   const bellSetup=button27('إعداد توقيت الحصص',async()=>{
    if(busy||!panel.isConnected)return;panel.hidden=true;
    const host=el('div');root.append(host);host.append(button27('العودة إلى الإشراف',()=>{host.remove();panel.hidden=false;load(selectedDate);}));
    try{await tsBellSettings27(host,sourceSchoolId,schoolName);}catch(e){host.append(el('p','تعذر تحميل إعداد توقيت الحصص.'));}
   });bellSetup.hidden=true;
   const reset=button27('إلغاء اختيار البديل',()=>{replaces=null;original=null;reset.hidden=true;loc.disabled=false;title.disabled=false;mode.disabled=false;period.disabled=false;mode.value='day';title.value='إشراف';loc.value='';syncMode();});reset.hidden=true;
   function invalidate(message){const n=++optionSerial;candidate.replaceChildren();choice(candidate,'',message);candidate.disabled=true;save.disabled=true;return n;}
   function connected(n){return n===optionSerial&&renderSeq===serial&&panel.isConnected&&box.isConnected;}
   function syncSave(){save.disabled=candidate.disabled||!candidate.value||!loc.value.trim()||!title.value.trim();}
   async function requestOptions(){
    const timed=mode.value==='period',start=timed?st.value:null,end=timed?en.value:null;
    const n=invalidate('جارٍ تحميل الأسماء…');options.disabled=false;bellSetup.hidden=!(timed&&!data.timing_ready);
    if(timed&&!data.timing_ready){candidate.options[0].textContent='اعتمد توقيت الحصص أولًا';candidateStatus.textContent=errors.OPS_TIMING_REQUIRED;return;}
    if(timed&&(!start||!end||start>=end)){candidate.options[0].textContent='حدد فترة صحيحة أولًا';candidateStatus.textContent='حدد الحصة أو وقت البداية والنهاية لعرض الأسماء المتاحة.';return;}
    options.disabled=true;candidateStatus.textContent='جارٍ تحميل الأسماء والتحقق من التفرغ…';
    try{
     const result=await rpc({action:'supervision_options',date,start_time:start,end_time:end,replaces_id:replaces});if(!connected(n))return;
     if(!Array.isArray(result))throw new Error('CONNECTION_FAILED');
     const available=result.filter(c=>c&&c.staff_id&&c.teacher&&(!original||original.status!=='assigned'||c.staff_id!==original.staff_id));
     candidate.replaceChildren();choice(candidate,'',available.length?'اختر '+teacherLabel:'لا توجد أسماء متاحة');
     for(const c of available)choice(candidate,c.staff_id,c.teacher+' — إشراف '+c.prior_duties+' · نصاب '+c.weekly_lessons);
     candidate.disabled=!available.length;syncSave();
     candidateStatus.textContent=available.length?available.length+' '+(schoolType==='girls'?'معلمة متاحة':'معلم متاح')+' وفق الشروط.':'لا يوجد مكلف متاح في هذا الاختيار.';
    }catch(e){if(connected(n)){candidate.replaceChildren();choice(candidate,'','تعذر تحميل الأسماء');candidateStatus.textContent=errors[e.message]||'تعذر تحميل المتاحين؛ استخدم تحديث الأسماء.';}}
    finally{if(connected(n))options.disabled=false;}
   }
   function syncMode(){
    const timed=mode.value==='period';periodLabel.hidden=!timed;stLabel.hidden=!timed;enLabel.hidden=!timed;st.required=timed;en.required=timed;st.disabled=timed?!!replaces:true;en.disabled=timed?!!replaces:true;
    note.textContent=timed?'يُعرض المتفرغون بعد استبعاد التعارض والغياب والانتظار.':'مسؤولية الموقع طوال اليوم، مع استمرار الحصص المعتادة.';
    void requestOptions();
   }
   mode.addEventListener('change',syncMode);
   period.addEventListener('change',()=>{const x=(data.periods||[]).find(p=>String(p.period_no)===period.value);if(x){st.value=hm(x.start_time);en.value=hm(x.end_time);}void requestOptions();});
   st.addEventListener('change',()=>{period.value='custom';void requestOptions();});en.addEventListener('change',()=>{period.value='custom';void requestOptions();});
   candidate.addEventListener('change',syncSave);loc.addEventListener('input',syncSave);title.addEventListener('input',syncSave);
   const candidateRow=el('div');candidateRow.className='tl33-candidate-row';candidateRow.append(candidateLabel,options,bellSetup);
   const actions=el('div');actions.className='tl33-duty-actions';actions.append(save,reset);
   form.append(fields,note,candidateRow,candidateStatus,actions);box.append(form);content.append(box);syncMode();

   form.onsubmit=e=>{e.preventDefault();if(busy||candidate.disabled||save.disabled||!candidate.value||!loc.value.trim()||!title.value.trim()){candidateStatus.textContent='حدد الموقع والمهمة والمكلف.';return;}const timed=mode.value==='period';if(timed&&(!st.value||!en.value||st.value>=en.value)){candidateStatus.textContent=errors.OPS_INVALID_TIME;return;}
    if(window.confirm(replaces?'هل تعتمد تغيير المكلف مع الاحتفاظ بالسجل السابق؟':'هل تعتمد تكليف الإشراف المحدد؟'))mutate({action:'supervision_assign',date,title:title.value.trim(),location:loc.value.trim(),staff_id:candidate.value,start_time:timed?st.value:null,end_time:timed?en.value:null,replaces_id:replaces},replaces?'تم تغيير المكلف مع حفظ السجل.':'تم حفظ التكليف وإظهاره في حساب المكلف.');
   };
   fillReplacement=d=>{replaces=d.id;original=d;loc.value=d.location;title.value=d.title;mode.value=d.scope==='day'?'day':'period';period.value='custom';st.value=hm(d.start_time);en.value=hm(d.end_time);syncMode();loc.disabled=true;title.disabled=true;mode.disabled=true;period.disabled=true;st.disabled=true;en.disabled=true;reset.hidden=false;editForm.scrollIntoView?.({behavior:'smooth',block:'start'});};
  }
  const list=section(admin?'تقرير التكليفات اليومية':'تكليفات الإشراف الخاصة بي');
  if(!(data.duties||[]).length)list.append(el('p','لا توجد تكليفات لهذا اليوم.'));
  for(const d of data.duties||[]){
   const card=el('article');card.className='tsduty27-card';const head=el('div');head.className='tsduty27-cardhead';head.append(el('strong',d.location+' — '+d.title),badge(d.status));card.append(head);
   if(admin)card.append(el('p',teacherLabel+': '+d.teacher));card.append(el('p',duration(d)+' · '+d.date));
   if(d.acknowledged_at)card.append(badge('completed','تم الاطلاع'));if(d.completed_at)card.append(el('small',d.completion_role==='teacher'?'إفادة المعلم بإتمام المهمة':'سجلت الإدارة التنفيذ'));
   if(d.reason)card.append(el('p',d.reason));if(d.needs_review)card.append(badge('uncovered','يحتاج مراجعة التفرغ'));
   const controls=el('div');controls.className='tsduty27-actions';
   if(!admin&&d.status==='assigned'&&!d.acknowledged_at)controls.append(button27('تأكيد الاطلاع',()=>mutate({action:'supervision_transition',duty_id:d.id,transition:'ack'},'تم تأكيد الاطلاع على التكليف.')));
   if(!admin&&['assigned','completed'].includes(d.status))controls.append(button27(d.date<=data.today?'فتح التقرير الميداني':'معاينة التقرير الميداني (تجريبي)',()=>openFieldReport(d.date,d.id)));
   if(d.status==='assigned'&&d.can_complete)controls.append(button27(admin?'تسجيل التنفيذ':'تم تنفيذ الإشراف',()=>mutate({action:'supervision_transition',duty_id:d.id,transition:'complete'},'تم تسجيل التنفيذ.')));
   if(admin&&['assigned','uncovered'].includes(d.status)){
    if(fillReplacement)controls.append(button27('تغيير المكلف',()=>fillReplacement(d)));
    controls.append(button27('إلغاء التكليف',()=>{if(window.confirm('هل تعتمد إلغاء التكليف مع حفظه في السجل؟'))mutate({action:'supervision_transition',duty_id:d.id,transition:'cancel'},'تم إلغاء التكليف.');}));
   }
   if(controls.childElementCount)card.append(controls);list.append(card);
  }
  content.append(list);
 }
 async function load(date=null,message=''){
  if(!panel.isConnected)return;const n=++serial;status.textContent='جارٍ تحميل تكليفات الإشراف…';
  try{const result=await rpc({action:'supervision_day',date:date||null});if(n!==serial||!panel.isConnected)return;data=result;selectedDate=data.date;status.textContent=message||'تم التحقق من صلاحية الحساب والمدرسة.';render();}
  catch(e){if(n!==serial||!panel.isConnected)return;status.textContent=errors[e.message]||'تعذر تحميل الإشراف.';if(!data)content.replaceChildren(button27('إعادة المحاولة',()=>load(date)));}
 }
 await load(nextSchoolDate());
}

async function tsBellSettings27(root,sourceSchoolId,schoolName,onSaved=null){
 if(!document.getElementById('tsbell-live-validation-v1')){const style=el('style');style.id='tsbell-live-validation-v1';style.textContent='.tsbell27 .bell-v1-cell{min-width:0;align-self:start;display:grid;gap:3px}.tsbell27 .bell-v1-cell input{box-sizing:border-box}.tsbell27 .bell-v1-format{display:block;color:#476c68;font-size:12px;line-height:1.5;overflow-wrap:anywhere}.tsbell27 .bell-v1-error{display:block;color:#9a2929;font-size:12px;font-weight:650;line-height:1.5;overflow-wrap:anywhere}.tsbell27 .bell-v1-error:empty{display:none}.tsbell27 [aria-invalid=true]{border:2px solid #b23b37!important;background:#fff6f4!important;box-shadow:none!important}.tsbell27 .bell-v1-summary{border:1px solid #d2e6df;border-inline-start:4px solid #247560;border-radius:9px;padding:9px 11px;margin:9px 0;background:#f1faf6;color:#184e3b;line-height:1.65;font-size:13px}.tsbell27 .bell-v1-summary[data-state=error]{border-inline-start-color:#b23b37;background:#fff3ed;color:#872d26}.tsbell27 .bell-v1-summary[data-state=warning]{border-inline-start-color:#b7842b;background:#fff9e9;color:#72521c}.tsbell27 .bell-v1-summary button{margin:5px 0 0!important;font-size:12px!important;min-height:30px!important}.tsbell27 .bell-v1-summary button[hidden]{display:none!important}.tsbell27 .tsbell27-time-row:not(.tsbell27-tablehead){align-items:start!important}.tsbell27 .bell-v1-control{display:grid;gap:3px}.tsbell27 .bell-v1-status[data-state=error]{color:#922a25;font-weight:650}.tsbell27 .bell-v1-status[data-state=success]{color:#176347;font-weight:650}';document.head.append(style);}

 const panel=el('section');panel.className='tsbell27';root.append(panel);
 const head=el('div');head.className='tsbell27-head';head.append(el('h3','توقيت الحصص'),el('p',schoolName+' — التوقيت المحلي لكل مدرسة، وتاريخ بدء تطبيقه. لا يتغير الجدول الدراسي أو التحضير.'));panel.append(head);
 const status=el('p','جارٍ التحقق من صلاحية الإدارة…');status.setAttribute('role','status');panel.append(status);
 const content=el('div');panel.append(content);
 const labels={winter:'شتوي',summer:'صيفي',ramadan:'رمضان',other:'توقيت خاص'};
 const errors={AUTH_REQUIRED:'يلزم تسجيل الدخول مجددًا.',AUTH_FAILED:'تعذر التحقق من تسجيل الدخول.',SCHOOL_DENIED:'هذه الخدمة للإدارة المخولة في المدرسة فقط.',INVALID_DATE:'اختر تاريخًا من اليوم أو بعده، ضمن العامين القادمين.',INVALID_KIND:'يرجى اختيار نوع التوقيت.',INVALID_SLOTS:'تحقق من أرقام الحصص.',INVALID_TIME:'أدخل بداية ونهاية كل حصة.',TIME_OVERLAP:'تأكد من ترتيب التوقيت وعدم تداخل الحصص.',PERIOD_MISMATCH:'عدد الحصص لا يطابق الحصص النشطة في الجدول.',STALE_REVISION:'حُفظ تغيير أحدث. أعد تحميل الإعدادات قبل الحفظ.',HISTORY_LOCKED:'لا يمكن تعديل نسخة بدأ سريانها. أنشئ توقيتًا بتاريخ جديد.',SAVE_FAILED:'تعذر حفظ التوقيت، لم يُعتمد التغيير.',CONNECTION_FAILED:'تعذر الاتصال بالخدمة.'};
 let data=null,busy=false;
 const rpc=async body=>{
  const {data:auth,error}=await db.auth.getSession();
  if(error||!auth.session?.access_token)throw new Error('AUTH_REQUIRED');
  const r=await fetch('https://qorcescvkfhwgqgphzcj.supabase.co/functions/v1/teacher360-live/period-settings',{method:'POST',headers:{Authorization:'Bearer '+auth.session.access_token,'Content-Type':'application/json'},body:JSON.stringify({...body,source_school_id:sourceSchoolId}),cache:'no-store'});
  const result=await r.json().catch(()=>({}));
  if(!r.ok||result.ok!==true||result.source_school_id!==sourceSchoolId.toLowerCase())throw new Error(result.error||'CONNECTION_FAILED');
  return result.data;
 };
 const rowLabel=(name,input)=>{const label=el('label',name);label.append(input);return label;};
 const field=(type,value='')=>{const n=el('input');n.type=type;n.value=value;return n;};
 const tomorrow=s=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10);};
 function render(){
  if(!panel.isConnected)return;
  content.replaceChildren();
  const profiles=Array.isArray(data.profiles)?data.profiles:[];
  const periodNumbers=Array.isArray(data.period_numbers)?data.period_numbers:[];
  const date=data.today;
  const active=profiles.find(p=>p.effective_from<=date);
  const upcoming=profiles.filter((p,i,a)=>p.effective_from>date&&a.findIndex(q=>q.effective_from===p.effective_from)===i);
  const summary=el('div');summary.className='tsbell27-summary';
  const card=(name,desc)=>{const c=el('div');c.append(el('small',name),el('strong',desc));return c;};
  summary.append(card('التوقيت الساري',active?labels[active.schedule_kind]+' · منذ '+active.effective_from:'لم يُحدد بعد'),card('التوقيتات القادمة',upcoming.length?String(upcoming.length):'لا توجد'),card('الحصص',periodNumbers.length?String(periodNumbers.length):'حسب إعداد المدرسة'));content.append(summary);
  const form=el('form');form.className='tsbell27-form';form.noValidate=true;form.append(el('h3','إضافة توقيت بتاريخ سريان'));
  const effective=field('date',active?.effective_from===date?tomorrow(date):date);effective.required=true;effective.min=date;
  const kind=el('select');kind.required=true;
  for(const [value,label] of Object.entries(labels)){const opt=el('option',label);opt.value=value;kind.append(opt);}
  const controls=el('div');controls.className='tsbell27-controls';controls.append(rowLabel('نوع التوقيت',kind),rowLabel('يبدأ العمل به من',effective));
  const count=field('number',periodNumbers.length||active?.slots?.length||8);count.min='1';count.max='16';count.step='1';count.required=true;count.disabled=periodNumbers.length>0;controls.append(rowLabel('عدد الحصص',count));form.append(controls);
  const info=el('p','يستمر التوقيت حتى تاريخ بدء النسخة التالية. يمكن نسخ توقيت سابق وتحديد تاريخ جديد دون تعديل السجلات القديمة.');info.className='tsbell27-hint';form.append(info);
  const rowsHost=el('div');rowsHost.className='tsbell27-rows';form.append(rowsHost);
  let inputs=[];

  const times=/^([01]\d|2[0-3]):[0-5]\d$/;
  const minute=v=>times.test(v)?Number(v.slice(0,2))*60+Number(v.slice(3,5)):null;
  const display=v=>{const n=minute(v);if(n===null)return '';const h=Math.floor(n/60);return v+' — '+(h===0?'بعد منتصف الليل (ص)':h<12?'صباحًا (ص)':h===12?'ظهرًا (م)':'مساءً (م)');};
  const noonHint=(v,min,strict=false)=>{const n=minute(v);if(n===null||n>=60||min===null||min<540||min>=780)return '';const shifted=n+720;return (strict?shifted>min:shifted>=min)?' إذا كنت تقصد الظهر اختر '+String(Math.floor(shifted/60)).padStart(2,'0')+':'+v.slice(3,5)+' (م)، وليس (ص).':'';};
  const validationBox=el('div');validationBox.className='bell-v1-summary';const summaryText=el('div');summaryText.setAttribute('role','status');summaryText.setAttribute('aria-live','polite');const jump=el('button','انتقل إلى أول حقل يحتاج تصحيحًا');jump.type='button';validationBox.append(summaryText,jump);form.insertBefore(validationBox,rowsHost);
  const bottom=el('p');bottom.className='tsbell27-hint';bottom.setAttribute('role','status');
  const touched=new WeakSet(),notes=new Map();let problems=[],submit=null,formStatus=null,initialSnapshot='',savedAwaitingRefresh=false;
  const text=(n,value)=>{if(n.textContent!==value)n.textContent=value;};
  function attach(input,parent,withFormat=false){
   const id='tsbell-v1-'+String(panel.dataset.bellValidationId||'')+'-'+String(++fieldSequence);
   const note=el('small');note.className='bell-v1-error';note.id=id;const fmt=withFormat?el('small'):null;if(fmt)fmt.className='bell-v1-format';
   if(fmt){fmt.id=id+'-format';parent.append(fmt);input.setAttribute('aria-describedby',fmt.id+' '+id);}else input.setAttribute('aria-describedby',id);
   parent.append(note);notes.set(input,{note,fmt});input.addEventListener('input',()=>{touched.add(input);if(formStatus&&formStatus.dataset.state!=='success'){text(formStatus,'');delete formStatus.dataset.state;}validate();});input.addEventListener('change',()=>{touched.add(input);validate();});
  }
  let fieldSequence=0;panel.dataset.bellValidationId=''+Math.random().toString(36).slice(2,10);
  for(const input of [kind,effective,count]){const parent=input.parentElement;parent.classList.add('bell-v1-control');attach(input,parent);}
  function validate(showMissing=false){
   const list=[],byField=new Map();const add=(input,message,missing=false)=>{if(!byField.has(input)){const issue={input,message,missing};byField.set(input,issue);list.push(issue);}};
   if(!effective.value||effective.value<date)add(effective,'حدد تاريخ سريان من '+date+' أو بعده.');else if(effective.value===date&&profiles.some(p=>p.effective_from===date))add(effective,'توقيت اليوم معتمد ولا يمكن تعديله؛ اختر تاريخ سريان جديدًا.');
   if(!Object.hasOwn(labels,kind.value))add(kind,'اختر نوع التوقيت.');
   if(!count.disabled&&(!Number.isInteger(Number(count.value))||Number(count.value)<1||Number(count.value)>16))add(count,'عدد الحصص يجب أن يكون عددًا صحيحًا من 1 إلى 16.');
   else if(inputs.length!==(periodNumbers.length||Number(count.value)))add(count,'حدّث عدد الحصص قبل الحفظ.');
   let previousEnd=null,previousPeriod=null;
   for(const row of inputs){
    const a=minute(row.start.value),b=minute(row.end.value),n=row.period_no;
    if(a===null)add(row.start,'الحصة '+n+': أدخل وقت البداية الصحيح.',!row.start.value);
    if(b===null)add(row.end,'الحصة '+n+': أدخل وقت النهاية الصحيح.',!row.end.value);
    if(a!==null&&previousEnd!==null&&a<previousEnd)add(row.start,'بداية الحصة '+n+' قبل نهاية الحصة '+previousPeriod+'.'+noonHint(row.start.value,previousEnd));
    if(a!==null&&b!==null&&b<=a)add(row.end,'نهاية الحصة '+n+' يجب أن تكون بعد بدايتها.'+noonHint(row.end.value,a,true));
    if(b!==null&&previousEnd!==null&&b<=previousEnd)add(row.end,'نهاية الحصة '+n+' قبل أو عند نهاية الحصة '+previousPeriod+'.'+noonHint(row.end.value,previousEnd,true));
    if(a!==null&&b!==null&&b>a&&(previousEnd===null||a>=previousEnd)){previousEnd=b;previousPeriod=n;}
   }
   for(const [input,o] of notes){const issue=byField.get(input),visible=issue&&(!issue.missing||showMissing||touched.has(input));text(o.note,visible?issue.message:'');if(visible)input.setAttribute('aria-invalid','true');else input.removeAttribute('aria-invalid');if(o.fmt)text(o.fmt,display(input.value));}
   problems=list;const countIssues=list.length;
   const actionable=list.find(x=>!x.missing)||list[0];
   if(countIssues){validationBox.dataset.state='error';text(summaryText, countIssues+' ملاحظة قبل الحفظ — '+actionable.message);text(bottom,'الحفظ متوقف حتى تصحيح الملاحظات ('+countIssues+').');jump.hidden=false;}
   else if(profiles.some(p=>p.effective_from===effective.value)){validationBox.dataset.state='warning';text(summaryText,'يوجد توقيت مستقبلي لهذا التاريخ. سيُطلب تأكيد حفظ نسخة أحدث مع بقاء السجل السابق.');text(bottom,'التوقيت مكتمل وصحيح؛ راجع التنبيه قبل الحفظ.');jump.hidden=true;}
   else{validationBox.dataset.state='ready';text(summaryText,'✓ التوقيت صحيح: '+inputs.length+' حصص مكتملة دون تداخل. جاهز للحفظ.');text(bottom,'جاهز للحفظ.');jump.hidden=true;}
   if(submit)submit.disabled=busy||savedAwaitingRefresh||countIssues>0;return list;
  }
  jump.onclick=()=>{const issue=problems.find(x=>!x.missing)||problems[0];if(issue){touched.add(issue.input);validate(true);issue.input.focus();}};

  function currentSlots(){return inputs.map(x=>({period_no:x.period_no,start_time:x.start.value,end_time:x.end.value}));}
  function drawSlots(source=[]){
   const nums=periodNumbers.length?periodNumbers:Array.from({length:Math.max(1,Math.min(16,Number(count.value)||1))},(_,i)=>i+1);
   for(const r of inputs){notes.delete(r.start);notes.delete(r.end);}rowsHost.replaceChildren();inputs=[];
   const th=el('div');th.className='tsbell27-time-row tsbell27-tablehead';th.append(el('strong','الحصة'),el('strong','البداية'),el('strong','النهاية'));rowsHost.append(th);
   for(const n of nums){const prev=source.find(x=>x.period_no===n);const row=el('div');row.className='tsbell27-time-row';const st=field('time',prev?.start_time||''),en=field('time',prev?.end_time||'');st.required=true;en.required=true;st.setAttribute('aria-label','بداية الحصة '+n);en.setAttribute('aria-label','نهاية الحصة '+n);st.step=60;en.step=60;const sc=el('div'),ec=el('div');sc.className=ec.className='bell-v1-cell';sc.append(st);ec.append(en);attach(st,sc,true);attach(en,ec,true);row.append(el('span',String(n)),sc,ec);rowsHost.append(row);inputs.push({period_no:n,start:st,end:en});}validate();
  }
  count.addEventListener('change',()=>{if(Number.isInteger(Number(count.value))&&Number(count.value)>=1&&Number(count.value)<=16)drawSlots(currentSlots());else validate();});
  if(active){kind.value=active.schedule_kind;drawSlots(active.slots);}else drawSlots();
  formStatus=el('p');formStatus.className='bell-v1-status';formStatus.setAttribute('role','status');submit=el('button','حفظ توقيت الحصص');submit.type='submit';const snapshot=()=>JSON.stringify([effective.value,kind.value,count.value,currentSlots()]);initialSnapshot=snapshot();const reload=button('تحديث الإعدادات',()=>{if(!savedAwaitingRefresh&&snapshot()!==initialSnapshot&&!window.confirm('لديك تغييرات لم تُحفظ. هل تريد إعادة تحميل الإعدادات؟'))return;void load();});reload.type='button';
  const actions=el('div');actions.className='tsbell27-actions';actions.append(submit,reload);
  form.append(actions,bottom,formStatus);content.append(form);validate();
  form.onsubmit=async e=>{
   e.preventDefault();if(busy||savedAwaitingRefresh)return;
   const slots=currentSlots(),d=effective.value,prev=profiles.find(p=>p.effective_from===d);
   const issues=validate(true);if(issues.length){issues[0].input.focus();return;}
   if(prev&&!window.confirm('توجد نسخة مستقبلية لهذا التاريخ. هل تريد حفظ نسخة أحدث مع الإبقاء على السابقة في السجل؟'))return;
   busy=true;submit.disabled=true;reload.disabled=true;formStatus.textContent='جارٍ الحفظ…';delete formStatus.dataset.state;
   try{
    await rpc({action:'save',effective_from:d,schedule_kind:kind.value,slots,expected_revision:prev?.revision||0});
    if(!panel.isConnected)return;
    savedAwaitingRefresh=true;busy=false;status.textContent='تم حفظ التوقيت بنجاح. جارٍ تحديث السجل…';
    const loaded=await load('تم حفظ التوقيت بنجاح مع المحافظة على السجل السابق.');if(!loaded&&panel.isConnected){status.textContent='تم حفظ التوقيت بنجاح، لكن تعذر إعادة قراءة السجل. اضغط تحديث الإعدادات.';formStatus.dataset.state='success';formStatus.textContent='الحفظ مؤكد؛ حدّث الإعدادات قبل أي تعديل آخر.';}
    if(panel.isConnected&&typeof onSaved==='function'){try{await onSaved({effective_from:d});}catch{if(panel.isConnected)status.textContent='تم حفظ التوقيت، وتعذر تحديث حالة التأمين. اضغط تحديث للقراءة فقط.';}}
   }catch(err){if(panel.isConnected){formStatus.dataset.state='error';formStatus.textContent=errors[err.message]||'تعذر حفظ التوقيت. لم يُؤكّد الحفظ.';}}
   finally{busy=false;reload.disabled=false;if(panel.isConnected&&form.isConnected)validate();}
  };
  const history=el('div');history.className='tsbell27-history';history.append(el('h3','سجل التوقيتات'));
  if(!profiles.length)history.append(el('p','لم تُحفظ توقيتات لهذه المدرسة بعد.'));
  for(const p of profiles){
   const detail=el('details'),summary=el('summary',labels[p.schedule_kind]+' · '+p.effective_from+' · نسخة '+p.revision+(p.id===active?.id?' (سارية)':''));detail.append(summary);
   const times=el('div');times.className='tsbell27-times';for(const x of p.slots||[])times.append(el('span','الحصة '+x.period_no+': '+x.start_time+' – '+x.end_time));detail.append(times);
   const copy=button('نسخ التوقيت إلى تاريخ جديد',()=>{
    effective.value=tomorrow(date);kind.value=p.schedule_kind;if(!periodNumbers.length)count.value=String(p.slots.length);drawSlots(p.slots);formStatus.textContent='تم نسخ الأوقات إلى نموذج جديد؛ لم تُحفظ بعد.';delete formStatus.dataset.state;validate();effective.focus();
   });copy.type='button';detail.append(copy);history.append(detail);
  }
  content.append(history);
 }
 async function load(success='تم التحقق من صلاحية الإدارة.'){
  if(!panel.isConnected)return;
  try{status.textContent='جارٍ تحميل إعدادات المدرسة…';data=await rpc({action:'list'});if(!panel.isConnected)return;if(!data||!Array.isArray(data.profiles)||typeof data.today!=='string')throw new Error('CONNECTION_FAILED');status.textContent=success;render();return true;}
  catch(e){if(!panel.isConnected)return;status.textContent=errors[e.message]||'تعذر تحميل إعدادات التوقيت.';if(!data){content.replaceChildren();const retry=button('إعادة المحاولة',()=>load());retry.type='button';content.append(retry);}}
 }
 await load();
}
const indicators=[["clean_classrooms","نظافة الصفوف"],["clean_ground_corridors","نظافة ممرات الدور الأرضي"],["clean_toilets","نظافة دورات المياه"],["clean_stairs","نظافة الطرقات والسلالم"],["classroom_discipline","الانضباط الصفي"],["student_safety","سلامة الطلاب والسلوك"],["electrical_safety","سلامة الكهرباء"],["school_safety","السلامة المدرسية ومخارج الطوارئ"],["school_facilities","سلامة المرافق والتجهيزات"]];
/* Isolated report practice, never calls the school's API. */
async function t360FieldPreview(root,day,onBack=null){
 const wrap=el("section");wrap.className="t360liveField";
 wrap.append(el("h2","معاينة التقرير الميداني (تجريبي)"),el("p","تاريخ المعاينة: "+day+" — استخدم بيانات افتراضية فقط. الحفظ والإرسال والتنبيهات هنا تجريبية ولا تصل إلى المدرسة ولا تسجل تنفيذ التكليف."));
 const bar=el("div");bar.className="fieldrow";const content=el("div");wrap.append(bar,content);root.append(wrap);
 const demoId="demo-duty",items=new Map(),alerts=new Map();let created=false,submitted=false,mode=null;
 const demo=async(action,p={})=>{
  if(action==="day")return p.date===day?[{assignment_id:demoId,duty_date:day,location_name:"ساحة المدرسة (تجريبي)",teacher_name:"معلم تجريبي",notes:"مسؤولية اليوم الدراسي",status:submitted?"completed":"assigned",report_id:created?demoId:null,report_status:created?(submitted?"submitted":"draft"):null}]:[];
  if(action==="summary")return {assignments:1,submitted:submitted?1:0,drafts:created&&!submitted?1:0,completion_pct:submitted?100:0,indicators:submitted?[...items.values()].filter(x=>["good","fair","poor"].includes(x.rating)).map(x=>({indicator_label:x.label,good:Number(x.rating==="good"),fair:Number(x.rating==="fair"),poor:Number(x.rating==="poor")})):[]};
  if(action==="alerts")return [...alerts.values()].map(x=>({...x}));
  if(action==="alert_action"){const a=alerts.get(p.alert_id);if(!a)throw Error("OPS_REQUEST_DENIED");a.status=p.transition==="resolve"?"resolved":"acknowledged";a.resolution=p.resolution||null;return true;}
  if(p.duty_id!==demoId)throw Error("OPS_REQUEST_DENIED");
  if(action==="open"){if(!submitted)created=true;return demoId;}
  if(action==="read"){if(!created)throw Error("OPS_REQUEST_DENIED");return {status:submitted?"submitted":"draft",editable:!submitted,items:[...items.values()].map(x=>({...x}))};}
  if(submitted)throw Error("FIELD_ALREADY_SUBMITTED");
  if(action==="save"){const label=indicators.find(([k])=>k===p.key)?.[1];if(!label)throw Error("INVALID_REQUEST");
   items.set(p.key,{...p,label});
   if(["urgent","important"].includes(p.priority))alerts.set(p.key,{alert_id:p.key,indicator_label:label,priority:p.priority,status:"open",duty_date:day,location_name:"ساحة المدرسة (تجريبي)",observation:p.observation||label});
   return "demo-item-"+p.key;
  }
  if(action==="submit"){if(![...items.values()].some(x=>["good","fair","poor"].includes(x.rating)))throw Error("FIELD_EMPTY_REPORT");submitted=true;return true;}
  throw Error("INVALID_REQUEST");
 };
 const teacher=button("نموذج الرصد التجريبي",()=>show(false)),admin=button("نتائج الإدارة التجريبية",()=>show(true));bar.append(teacher,admin);
 if(onBack)bar.append(button("إنهاء المعاينة",()=>{if(confirm("إنهاء التجربة وحذف نتائجها؟"))onBack();}));
 async function show(manage){if(mode===manage)return;mode=manage;teacher.disabled=!manage;admin.disabled=manage;content.replaceChildren();await fieldReport(content,{role:manage?"school_admin":"teacher"},day,manage?null:demoId,demo);}
 await show(false);
}
async function fieldReport(root,school,initialDate=null,initialDuty=null,demo=null){
 const panel=el("section");panel.className="t360liveField tlField05";root.append(panel);
 const today=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Riyadh"}).format(new Date());
 const admin=school.role==="school_admin",ratings={good:"جيد",fair:"متوسط",poor:"يحتاج معالجة",not_applicable:"لا ينطبق",not_observed:"لم يرصد"},priorities={normal:"عادي",important:"مهم",urgent:"عاجل"};
 const observed=r=>["good","fair","poor"].includes(r);
 const style=el("style");style.textContent=`
 .tlField05{--fr-green:#176b45;--fr-ink:#163f46;--fr-muted:#48666a;--fr-line:#c4dbd7;--fr-base:#eaf3f0;--fr-accent:#207d73;box-sizing:border-box;background:var(--fr-base);border:1px solid #ccdfda;border-radius:18px;color:var(--fr-ink);max-width:1180px;margin:12px auto;padding:16px;line-height:1.6}
 .tlField05 *, .tlField05 *:before,.tlField05 *:after{box-sizing:border-box}
 .tlField05 .fr-hero{padding:22px 24px;background:linear-gradient(112deg,#123b43,#116a61 76%,#218477);color:#fff;border-radius:16px;margin-bottom:18px;border-bottom:4px solid #79c0aa;box-shadow:0 5px 12px #17474020}
 .tlField05 .fr-hero h2{margin:0 0 8px;font-size:clamp(1.2rem,3vw,1.6rem);color:#fff;letter-spacing:0}
 .tlField05 .fr-hero p{margin:0;line-height:1.65;color:#e7f7f1}
 .tlField05>.fieldrow{background:#d7e9e4;border:1px solid #bfd7d1;border-radius:12px;padding:10px 12px;margin-bottom:12px;align-items:end}
 .tlField05>.fieldrow label{font-weight:bold;color:#163f46;margin:0}
 .tlField05 input,.tlField05 select,.tlField05 textarea{color:#163f46;background:#f2f8f6;border:1px solid #9cbfb7;border-radius:8px;padding:9px;max-width:100%}
 .tlField05 input:focus,.tlField05 select:focus,.tlField05 textarea:focus,.tlField05 button:focus-visible{outline:3px solid #218477;outline-offset:2px}
 .tlField05 button{background:#dceee7;color:#194f43;border:1px solid #a5cbbd;border-radius:8px;font-weight:700;min-height:40px}
 .tlField05 button:hover:not(:disabled){background:#c9e5d9}
 .tlField05>p[role=status]{color:#15546b;background:#dfeff3;border-inline-start:4px solid #448faf;padding:9px 12px;border-radius:8px;margin:10px 0;font-weight:600}
 .tlField05 .fr-card{margin:13px 0;padding:16px;background:#f3f8f5;border:1px solid #c7dcd5;border-radius:12px;box-shadow:0 2px 8px #14493f0c;overflow-wrap:anywhere}
 .tlField05 .fr-card h3{margin:0 0 12px;padding:0 0 8px;border-bottom:1px solid #c7dcd5;color:#154f4a;font-size:1.08rem}
 .tlField05 .fr-card[data-section="summary"]{background:#dfeee9;border-color:#bdd8ce}
 .tlField05 .fr-card[data-section="indicators"]{background:#e5f0f1;border-color:#bdd8d9}
 .tlField05 .fr-card[data-section="staff"]{background:#eae7f6;border-color:#cec7e5}
 .tlField05 .fr-card[data-section="alerts"]{background:#f4ead4;border-color:#dbc69c}
 .tlField05 .fr-card[data-section="alerts"] h3{color:#775413;border-color:#dbc69c}
 .tlField05 .fr-card[data-section="staff"] h3{color:#514583;border-color:#cec7e5}
 .tlField05 .fr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px}
 .tlField05 .fr-metric{--tone:#28768a;--tone-bg:#dcecf3;--tone-text:#174b68;display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-height:92px;padding:12px;border:1px solid color-mix(in srgb,var(--tone) 28%,#d9e0de);border-top:4px solid var(--tone);background:var(--tone-bg);border-radius:10px;color:var(--tone-text)}
 .tlField05 .fr-metric[data-tone=teal]{--tone:#228276;--tone-bg:#d2ebe3;--tone-text:#14584d}.tlField05 .fr-metric[data-tone=green]{--tone:#258854;--tone-bg:#d8eedb;--tone-text:#145a31}.tlField05 .fr-metric[data-tone=amber]{--tone:#b18128;--tone-bg:#f5e9c9;--tone-text:#6d4d16}.tlField05 .fr-metric[data-tone=slate]{--tone:#657e85;--tone-bg:#e1eaeb;--tone-text:#3b5960}.tlField05 .fr-metric[data-tone=purple]{--tone:#8072b2;--tone-bg:#e6e0f5;--tone-text:#514382}
 .tlField05 .fr-metric strong{display:block;font-size:1.85rem;line-height:1.1;color:var(--tone-text);font-variant-numeric:tabular-nums}
 .tlField05 .fr-metric small{color:var(--tone-text);font-size:.88rem;font-weight:700}
 .tlField05 .fr-status{display:inline-block;padding:4px 10px;border-radius:999px;border:1px solid #b9cdcb;background:#e2edeb;color:#405e60;font-weight:700;font-size:.86rem}
 .tlField05 .fr-status[data-state=submitted],.tlField05 .fr-status[data-state=good]{background:#d0ead8;color:#14572f;border-color:#92c8a3}
 .tlField05 .fr-status[data-state=draft],.tlField05 .fr-status[data-state=fair]{background:#f8e5b8;color:#6c4a10;border-color:#dab976}
 .tlField05 .fr-status[data-state=poor]{background:#f7dcd6;color:#922d25;border-color:#e2a49b}
 .tlField05 .fr-status[data-state=not_applicable]{background:#e5e0f4;color:#504480;border-color:#c6bce4}
 .tlField05 .fr-item{margin:8px 0;padding:11px 12px;background:#edf5f1;border:1px solid #d0e2dc;border-radius:8px}
 .tlField05 .fr-card[data-section=indicators] .fr-item{background:#f0f7f6;border-color:#c4dcda}
 .tlField05 .fr-card[data-section=staff] .fr-item{background:#f0edf8;border-color:#d4cce8}
 .tlField05 .fr-item p{margin:5px 0;white-space:pre-wrap}
 .tlField05 .fr-bar{display:flex;height:12px;width:100%;border:1px solid #cedfdb;border-radius:8px;overflow:hidden;background:#d9e7e2;margin:7px 0}
 .tlField05 .fr-bar span{display:block;height:100%}
 .tlField05 .fr-line{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:7px}
 .tlField05 .fr-muted{font-size:.88rem;color:#426367;line-height:1.65}
 .tlField05 .fr-progress{height:10px;background:#d1e5dc;border-radius:9px;overflow:hidden;margin:6px 0 10px}
 .tlField05 .fr-progress span{height:100%;display:block;border-radius:9px;background:#288758;transition:width .18s ease}
 .tlField05 .fr-actions{display:flex;gap:8px;flex-wrap:wrap;position:sticky;bottom:0;background:#d4e8df;padding:10px;border:1px solid #a7cabe;border-radius:10px;margin-top:12px;z-index:2;box-shadow:0 -4px 12px #21483d12}
 .tlField05 .fr-actions button{flex:1;min-width:130px}.tlField05 .fr-primary{background:#176c47;color:#fff;border:1px solid #165e40}
 .tlField05 .fr-primary:hover:not(:disabled){background:#105c3b}
 .tlField05 .fr-warning{background:#f9ebc7;border:1px solid #d9bc76;border-inline-start:4px solid #bf8d2c;padding:10px;border-radius:8px;color:#705016;line-height:1.65}
 .tlField05 .fr-editor-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:12px}
 .tlField05 .fr-editor-grid .fr-card{margin:0;border-inline-start:5px solid #8eaca8;background:#e3efeb;transition:background .15s,border-color .15s}
 .tlField05 .fr-editor-grid .fr-card[data-rating=good]{background:#dcefe0;border-color:#80bd93;border-inline-start-color:#278653}
 .tlField05 .fr-editor-grid .fr-card[data-rating=fair]{background:#f7ecd0;border-color:#d7ba81;border-inline-start-color:#ae7e25}
 .tlField05 .fr-editor-grid .fr-card[data-rating=poor]{background:#f7e3df;border-color:#dcb0a8;border-inline-start-color:#ad4238}
 .tlField05 .fr-editor-grid .fr-card[data-rating=not_applicable]{background:#e9e4f4;border-color:#c8bce2;border-inline-start-color:#8070b4}
 .tlField05 .fr-editor-grid .fr-card.fr-urgent,.tlField05 .fr-urgent{border:2px solid #b43b31;background:#fce9e5}
 .tlField05 .fr-editor-grid .fr-card h3{font-size:1.05rem;margin-bottom:7px}
 .tlField05 .fr-editor-grid select,.tlField05 textarea{width:100%;min-width:0;background:#f5faf7}
 .tlField05 .fr-editor-grid label{color:#214b4d;font-size:.88rem;font-weight:700}
 @media(max-width:580px){.tlField05{padding:8px;border-radius:12px;margin:6px auto}.tlField05 .fr-card,.tlField05 .fr-hero{padding:12px}.tlField05 .fr-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.tlField05 .fr-metric{padding:10px;min-height:85px}.tlField05 .fr-metric strong{font-size:1.5rem}.tlField05 .fr-actions{position:static}.tlField05 .fieldrow label{min-width:0}.tlField05>.fieldrow button{flex:1}}
 @media(prefers-reduced-motion:reduce){.tlField05 *{transition:none!important}}
`;panel.append(style);
 const hero=el("header");hero.className="fr-hero";hero.append(el("h2",admin?"التقرير الرقمي للإشراف اليومي":"تقرير الإشراف اليومي"),el("p",demo?"معاينة تجريبية منفصلة — لا تُرسل إلى المدرسة.":admin?"متابعة تكليفات المعلمين والتقارير المرسلة من المعلمين والإداريين.":"رصد عناصر الإشراف وحفظها وإرسال التقرير إلى الإدارة."));panel.append(hero);
 const date=el("input");date.type="date";date.value=initialDate||today();date.disabled=!!demo;
 const dateLabel=el("label","تاريخ التقرير");dateLabel.append(date);
 const controls=el("div");controls.className="fieldrow";controls.append(dateLabel,button("تحديث",()=>{if(!busy)void load();}));panel.append(controls);
 const status=el("p");status.setAttribute("role","status");const list=el("div"),editor=el("div");panel.append(status,list,editor);
 if(!demo)controls.append(button("معاينة نموذج الرصد (تجريبي)",()=>{if(busy)return;editor.replaceChildren();++seq;void t360FieldPreview(editor,date.value,()=>editor.replaceChildren());}));
 const err={AUTH_REQUIRED:"يلزم تسجيل الدخول مجددًا.",AUTH_FAILED:"يلزم تسجيل الدخول مجددًا.",SCHOOL_DENIED:"لا توجد صلاحية لهذه المدرسة.",FIELD_NOT_STARTED:"لا يمكن إرسال تقرير قبل تاريخ التكليف.",FIELD_ALREADY_SUBMITTED:"سبق إرسال التقرير.",FIELD_EMPTY_REPORT:"سجّل مؤشرًا ملاحظًا واحدًا على الأقل.",DUTY_NOT_ENDED:"يمكن إرسال التقرير بعد انتهاء فترة التكليف.",OPS_REQUEST_DENIED:"التقرير غير متاح لهذه الصلاحية.",CONNECTION_FAILED:"تعذر الاتصال بالخدمة.",INVALID_REQUEST:"تحقق من اكتمال البيانات.",OPS_DENIED:"لا توجد صلاحية لهذه العملية."};
 let seq=0,busy=false;
 const request=async(action,payload={})=>{if(demo)return demo(action,payload);const r=await rpc("field-report",{action,payload,source_school_id:school.source_school_id});if(r.ok!==true||r.source_school_id!==school.source_school_id)throw Error("CONNECTION_FAILED");return r.data;};
 const card=title=>{const c=el("article");c.className="fr-card";c.append(el("h3",title));return c;};
 const choose=(options,value)=>{const s=el("select");for(const [k,v] of Object.entries(options)){const o=el("option",v);o.value=k;s.append(o);}s.value=value;return s;};
 const label=(title,node)=>{const l=el("label",title);l.append(node);return l;};
 const badge=(state,title)=>{const b=el("span",title);b.className="fr-status";b.dataset.state=state;return b;};
 const displayError=e=>{status.textContent=err[e.message]||"تعذر إتمام العملية؛ لم يتأكد الحفظ.";};
 async function operation(fn){if(busy)return;busy=true;const nodes=[...panel.querySelectorAll("button,input,select,textarea")].map(n=>[n,n.disabled]);nodes.forEach(([n])=>n.disabled=true);try{await fn();}catch(e){displayError(e);}finally{busy=false;nodes.forEach(([n,was])=>{if(n.isConnected)n.disabled=was;});}}
 const reportState=d=>({submitted:"مرسل",draft:"مسودة"}[d.report_status]||"لم يبدأ");
 function renderReadOnly(items,target){
  const map=new Map((items||[]).map(x=>[x.key,x]));for(const [key,name] of indicators){
   const item=map.get(key), row=el("div");row.className="fr-item";const line=el("div");line.className="fr-line";
   line.append(el("strong",name),badge(item?.rating||"not_observed",ratings[item?.rating]||"لم يرصد"));row.append(line);
   if(item?.priority&&item.priority!=="normal")row.append(el("p","الأهمية: "+(priorities[item.priority]||item.priority)));
   if(item?.observation)row.append(el("p",item.observation));target.append(row);
  }
 }
 function reportHeader(d,report){const head=card(d.location_name||"تقرير ميداني");const line=el("div");line.className="fr-line";line.append(el("strong",d.teacher_name||"المكلف"),badge(report.status,report.status==="submitted"?"مرسل":"مسودة"));head.append(line,el("p","التاريخ: "+d.duty_date+(d.notes?" · "+d.notes:"")));if(report.submitted_at)head.append(el("small","وقت الإرسال: "+new Date(report.submitted_at).toLocaleString("ar-SA",{timeZone:"Asia/Riyadh"})));return head;}
 function metric(label,value,tone="blue"){const c=el("div");c.className="fr-metric";c.dataset.tone=tone;c.append(el("small",label),el("strong",String(value??"—")));return c;}
 function renderSummary(s,staffReports){
  const summary=card("ملخص التقرير اليومي — "+date.value), metrics=el("div");summary.dataset.section="summary";metrics.className="fr-grid";
  const n=Number(s.assignments),submitted=Number(s.submitted),drafts=Number(s.drafts);
  metrics.append(metric("تكليفات الإشراف",n,"blue"),metric("تقارير المعلمين المرسلة",submitted,"green"),metric("مسودات المعلمين",drafts,"amber"),metric("لم يبدأ التقرير",Math.max(0,n-submitted-drafts),"slate"),metric("إنجاز التكليفات",s.completion_pct==null?"—":s.completion_pct+"%","teal"),metric("التقارير الإدارية المرسلة",staffReports.length,"purple"));
  summary.append(metrics);const hint=el("p","نسبة الإنجاز تخص تكليفات الإشراف فقط. التقارير الإدارية مستقلة عنها.");hint.className="fr-muted";summary.append(hint);
  if(!submitted&&!staffReports.length){const msg=el("p",date.value>today()?"التاريخ مستقبلي؛ تقارير المعاينة لا تظهر في سجل المدرسة.":"لا توجد تقارير فعلية مرسلة في التاريخ المحدد.");msg.className="fr-warning";summary.append(msg);}
  const chart=card("نتائج عناصر التقرير الميداني");chart.dataset.section="indicators";const counts=new Map(indicators.map(([key,name])=>[key,{name,good:0,fair:0,poor:0}]));
  for(const x of s.indicators||[]){const key=x.indicator_key||indicators.find(([,name])=>name===x.indicator_label)?.[0];if(!counts.has(key))continue;const y=counts.get(key);for(const k of ["good","fair","poor"])y[k]+=Number(x[k])||0;}
  for(const report of staffReports)for(const item of report.items||[]){if(counts.has(item.key)&&observed(item.rating))counts.get(item.key)[item.rating]++;}
  const legend=el("p","جيد (أخضر) · متوسط (ذهبي) · يحتاج معالجة (أحمر). النسبة من العناصر المرصودة فقط؛ غير المرصود ولا ينطبق لا يدخلان في التقييم.");legend.className="fr-muted";chart.append(legend);
  for(const [key,x] of counts){const total=x.good+x.fair+x.poor,row=el("div");row.className="fr-item";const line=el("div");line.className="fr-line";line.append(el("strong",x.name),el("strong",total?Math.round(100*x.good/total)+"% جيد":"لا توجد نتائج"));row.append(line);
   const bar=el("div");bar.className="fr-bar";bar.setAttribute("aria-label",total?"جيد "+x.good+"، متوسط "+x.fair+"، يحتاج معالجة "+x.poor:"لا توجد نتائج");
   if(total)for(const [k,color] of [["good","#278457"],["fair","#d4a242"],["poor","#b84a40"]]){const seg=el("span");seg.style.width=(100*x[k]/total)+"%";seg.style.background=color;bar.append(seg);}
   const text=el("small","جيد: "+x.good+" | متوسط: "+x.fair+" | يحتاج معالجة: "+x.poor+" | المرصود: "+total);text.className="fr-muted";row.append(bar,text);chart.append(row);
  }list.append(summary,chart);
 }
 function printReport(){const w=window.open("","_blank","width=1000,height=800");if(!w){status.textContent="تعذر فتح نافذة الطباعة.";return;}const doc=w.document;doc.documentElement.lang="ar";doc.documentElement.dir="rtl";doc.title="تقرير الإشراف اليومي — "+date.value;const st=doc.createElement("style");st.textContent="body{font:14px Tahoma,Arial,sans-serif;color:#244b4c;margin:20px}h1{font-size:20px}h3{font-size:15px}.fr-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.fr-card,.fr-metric{border:1px solid #dce7e3;padding:10px;margin:8px 0;border-radius:6px;break-inside:avoid}.fr-metric strong{display:block;font-size:20px}.fr-item{border-bottom:1px solid #ddd;padding:5px 0;break-inside:avoid}.fr-bar{display:flex;height:10px;background:#eee;overflow:hidden}.fr-bar span{print-color-adjust:exact;-webkit-print-color-adjust:exact}.fr-status{font-weight:bold}p{overflow-wrap:anywhere;white-space:pre-wrap}@page{size:A4;margin:12mm}";doc.head.append(st);const h=doc.createElement("h1");h.textContent=doc.title;doc.body.append(h);for(const src of [list,...(editor.querySelector(".t360liveField")?[]:[editor])]){const copy=src.cloneNode(true);copy.querySelectorAll("button,input,textarea,select,style").forEach(n=>n.remove());copy.querySelectorAll("details").forEach(n=>n.open=true);doc.body.append(doc.importNode(copy,true));}w.print();}
 if(admin&&!demo)controls.append(button("طباعة التقرير A4",printReport));
 async function openReport(d){
  if(busy)return;const n=++seq;editor.replaceChildren(el("p","جارٍ تحميل التقرير…"));
  if(!demo&&!admin&&d.report_status!=="submitted"&&d.duty_date>today()){editor.replaceChildren();await t360FieldPreview(editor,d.duty_date,()=>editor.replaceChildren());return;}
  try{
   if(!d.report_id&&!admin)await request("open",{duty_id:d.assignment_id});
   const report=await request("read",{duty_id:d.assignment_id});if(n!==seq||!panel.isConnected)return;
   const head=reportHeader(d,report);editor.replaceChildren(head);
   if(!report.editable){const detail=card("نتائج الرصد الميداني");renderReadOnly(report.items,detail);editor.append(detail);head.scrollIntoView({block:"start",behavior:"smooth"});return;}
   const itemMap=new Map((report.items||[]).map(x=>[x.key,x])),form=el("div");form.className="fr-editor-grid";const fields=[];
   const progress=el("p");progress.className="fr-muted";const progressTrack=el("div"),progressFill=el("span");progressTrack.className="fr-progress";progressTrack.setAttribute("role","progressbar");progressTrack.setAttribute("aria-label","استكمال عناصر الرصد");progressTrack.setAttribute("aria-valuemin","0");progressTrack.setAttribute("aria-valuemax",String(indicators.length));progressTrack.append(progressFill);head.append(progress,progressTrack);
   const payload=f=>({duty_id:d.assignment_id,key:f.key,rating:f.rating.value,priority:f.priority.value,observation:f.obs.value.trim()||null});
   const signature=x=>JSON.stringify([x.rating,x.priority,x.observation||null]);
   function refresh(){const n=fields.filter(f=>observed(f.rating.value)||f.rating.value==="not_applicable").length,dirty=fields.filter(f=>signature(payload(f))!==f.saved).length;progress.textContent="تم تحديد "+n+" من "+indicators.length+" عناصر · "+dirty+" تعديلات غير محفوظة";progressTrack.setAttribute("aria-valuenow",String(n));progressFill.style.width=(100*n/indicators.length)+"%";}
   for(const [key,name] of indicators){const old=itemMap.get(key),c=card(name),rating=choose(ratings,old?.rating||"not_observed"),priority=choose(priorities,old?.priority||"normal"),obs=el("textarea");obs.value=old?.observation||"";obs.maxLength=4000;obs.placeholder="ملاحظة أو إجراء متخذ (عند الحاجة)";const row=el("div");row.className="fieldrow";row.append(label("التقييم",rating),label("الأهمية",priority));c.append(row,label("الملاحظة",obs));const f={key,name,rating,priority,obs,saved:signature({rating:rating.value,priority:priority.value,observation:obs.value.trim()||null})};fields.push(f);for(const input of [rating,priority,obs])input.addEventListener("input",()=>{c.dataset.rating=rating.value;c.classList.toggle("fr-urgent",priority.value==="urgent");refresh();});c.dataset.rating=rating.value;c.classList.toggle("fr-urgent",priority.value==="urgent");form.append(c);}
   async function saveChanges(){const changed=fields.filter(f=>signature(payload(f))!==f.saved);const invalid=fields.find(f=>f.priority.value==="urgent"&&!f.obs.value.trim());if(invalid){status.textContent="أدخل ملاحظة عاجلة في عنصر: "+invalid.name;return false;}for(const f of changed){const p=payload(f);const saved=await request("save",p);if(!saved)throw Error("CONNECTION_FAILED");f.saved=signature(p);refresh();}return true;}
   const actions=el("div");actions.className="fr-actions";const save=button(demo?"حفظ مسودة تجريبية":"حفظ المسودة",()=>operation(async()=>{if(await saveChanges())status.textContent=demo?"تم حفظ المسودة داخل المعاينة.":"تم حفظ المسودة. يمكنك إكمالها لاحقًا.";}));
   const submit=button(demo?"إرسال التقرير التجريبي":"حفظ وإرسال التقرير",()=>operation(async()=>{if(!fields.some(f=>observed(f.rating.value))){displayError(Error("FIELD_EMPTY_REPORT"));return;}if(!confirm(demo?"إرسال التقرير داخل المعاينة فقط؟":"حفظ جميع التعديلات وإرسال التقرير للإدارة؟"))return;if(!await saveChanges())return;const ok=await request("submit",{duty_id:d.assignment_id});if(ok!==true)throw Error("FIELD_ALREADY_SUBMITTED");await load(demo?"تم إرسال التقرير التجريبي. افتح نتائج الإدارة التجريبية.":"تم إرسال التقرير إلى الإدارة بنجاح.");}));submit.className="fr-primary";actions.append(save,submit);editor.append(form,actions);refresh();head.scrollIntoView({block:"start",behavior:"smooth"});
  }catch(e){if(n===seq&&panel.isConnected){editor.replaceChildren();displayError(e);}}
 }
 async function load(message=""){
  const n=++seq;list.replaceChildren();editor.replaceChildren();status.textContent="جارٍ تحميل التقرير…";
  try{
   if(!date.value)throw Error("INVALID_REQUEST");
   const data=await Promise.all([request("day",{date:date.value}),...(admin?[request("summary",{date:date.value}),request("alerts")]:[])]);
   if(n!==seq||!panel.isConnected)return;if(!Array.isArray(data[0]))throw Error("CONNECTION_FAILED");status.textContent=message||(demo?"بيانات معاينة تجريبية.":"بيانات المدرسة — "+date.value);
   if(admin){
    const s=data[1],staffReports=Array.isArray(s.staff_reports)?s.staff_reports:[];renderSummary(s,staffReports);
    const teachers=card("تكليفات المعلمين وتقاريرهم");if(!data[0].length)teachers.append(el("p","لا توجد تكليفات إشراف في التاريخ المحدد."));
    for(const d of data[0]){const item=el("div");item.className="fr-item";const line=el("div");line.className="fr-line";line.append(el("strong",d.teacher_name||"المكلف"),badge(d.report_status||"pending",reportState(d)));item.append(line,el("p",(d.location_name||"—")+(d.notes?" · "+d.notes:"")));if(d.report_status==="submitted")item.append(button("عرض التقرير",()=>openReport(d)));teachers.append(item);}list.append(teachers);
    const staff=card("التقارير الإدارية المرسلة");staff.dataset.section="staff";if(!staffReports.length)staff.append(el("p","لا توجد تقارير إدارية مرسلة لهذا التاريخ."));
    for(const r of staffReports){const c=el("details");c.className="fr-item";const summary=el("summary",r.author_name||"إداري");c.append(summary);renderReadOnly(r.items,c);staff.append(c);}list.append(staff);
    const alerts=card("التنبيهات المهمة والعاجلة");alerts.dataset.section="alerts";const active=(data[2]||[]).filter(a=>a.status!=="resolved");if(!active.length)alerts.append(el("p","لا توجد تنبيهات مفتوحة."));
    for(const a of active){const c=card(a.indicator_label+" — "+(a.priority==="urgent"?"عاجل":"مهم"));if(a.priority==="urgent")c.classList.add("fr-urgent");c.append(el("p",a.duty_date+" | "+a.location_name),el("p",a.observation));if(a.status==="open")c.append(button("تم الاطلاع",()=>operation(async()=>{const ok=await request("alert_action",{alert_id:a.alert_id,transition:"acknowledge"});if(ok!==true)throw Error("OPS_REQUEST_DENIED");await load("تم تسجيل الاطلاع.");})));
     const resolution=el("textarea");resolution.placeholder="الإجراء المتخذ";resolution.maxLength=4000;c.append(resolution,button("إغلاق التنبيه",()=>operation(async()=>{if(!resolution.value.trim()){displayError(Error("INVALID_REQUEST"));return;}if(!confirm("اعتماد معالجة التنبيه وإغلاقه؟"))return;const ok=await request("alert_action",{alert_id:a.alert_id,transition:"resolve",resolution:resolution.value.trim()});if(ok!==true)throw Error("OPS_REQUEST_DENIED");await load("تم تسجيل المعالجة.");})));alerts.append(c);}
    list.append(alerts);
   }else{
    if(date.value>today()&&!demo){const warning=el("p","التاريخ المختار مستقبلي. المعاينة للتدريب فقط ولا تصل إلى المدير. يفتح التقرير الفعلي في يوم التكليف.");warning.className="fr-warning";list.append(warning);}
    if(!data[0].length){list.append(el("p","لا توجد تكليفات إشراف في التاريخ المحدد."));return;}
    for(const d of data[0]){const c=card(d.location_name||"تكليف إشراف");const line=el("div");line.className="fr-line";line.append(el("strong",d.teacher_name||"المكلف"),badge(d.report_status||"pending",reportState(d)));c.append(line,el("p",d.notes||""));if(["assigned","completed"].includes(d.status)||d.report_status==="submitted")c.append(button(d.report_status==="submitted"?"عرض التقرير":!demo&&d.duty_date>today()?"معاينة التقرير (تجريبي)":"فتح التقرير",()=>openReport(d)));list.append(c);}
   }
   if(initialDuty){const target=data[0].find(d=>d.assignment_id===initialDuty);initialDuty=null;if(target&&!admin&&(["assigned","completed"].includes(target.status)||target.report_status==="submitted"))await openReport(target);}
  }catch(e){if(n===seq&&panel.isConnected)displayError(e);}
 }
 date.addEventListener("change",()=>{if(!busy)void load();});
 await load();
}

 async function init(){
  try{
   const result=await rpc("bridge",{action:"check"});
   if(!root.isConnected)return;
   if(!result.authenticated||!result.authorization_ready||!Array.isArray(result.schools))throw Error("SCHOOL_DENIED");
   const matches=result.schools.filter(s=>s.can_view);if(!matches.length)throw Error("SCHOOL_DENIED");
   let selected=matches.find(s=>s.source_school_id==="5e196ab7-11e4-46d0-9957-e1ccc4b8c498")||matches[0];
   const chooseSchool=el("select");chooseSchool.setAttribute("aria-label","المدرسة");for(const [i,s] of matches.entries()){const o=el("option",s.source_school_id==="5e196ab7-11e4-46d0-9957-e1ccc4b8c498"?sourceName:"مدرسة مرتبطة "+(i+1));o.value=s.source_school_id;chooseSchool.append(o);}chooseSchool.value=selected.source_school_id;
   function bind(s){school=s;const name=s.source_school_id==="5e196ab7-11e4-46d0-9957-e1ccc4b8c498"?sourceName:chooseSchool.selectedOptions[0].textContent;status.textContent="تم التحقق من الحساب والمدرسة — "+(s.can_edit?"الإدارة":"المعلم");
     tabs.replaceChildren();if(matches.length>1)tabs.append(chooseSchool);const entries=[["weekly","الجدول الأسبوعي",p=>tsLiveIdentityTest(p,s.source_school_id,name,options.logoUrl||"",options.principalName||"","boys")],["supervision","الإشراف اليومي",p=>tsSupervisionPanel27(p,s.source_school_id,name,"boys")],["report","التقرير الميداني والتنبيهات",p=>fieldReport(p,s)],["waiting","تأمين حصص الانتظار",p=>tsOpsPanel27(p,s.source_school_id,name,"boys","waiting")],["absence","الغياب والاستئذان",p=>tsOpsPanel27(p,s.source_school_id,name,"boys","request")]];
     if(s.can_edit)entries.push(["timing","توقيت الحصص",p=>tsBellSettings27(p,s.source_school_id,name)]);
     if(options.openOriginal)tabs.append(button("الجدول الحالي المرتبط بالتحضير",options.openOriginal));
     const buttons=entries.map(([key,title,fn])=>{const b=button(title,()=>show(b,fn));tabs.append(b);return b;});
     function show(b,fn){const n=++serial;buttons.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));const target=el("div");view.replaceChildren(target);Promise.resolve(fn(target)).catch(()=>{if(n===serial&&target.isConnected)target.append(el("p","تعذر تحميل الخدمة."));});}
     const chosen=entries.findIndex(([key])=>key===options.initialService);buttons[chosen>=0?chosen:0].click();
   }
   chooseSchool.onchange=()=>{const s=matches.find(x=>x.source_school_id===chooseSchool.value);if(s)bind(s);};bind(selected);
  }catch(e){if(root.isConnected)status.textContent="تعذر تأكيد صلاحية الوصول إلى تمكين LIVE. تحقق من تسجيل الدخول ثم أعد فتح الخدمة.";}
 }
 init();
}

function mountNotice(host,db,opts={}){
 if(!host||!db||!opts.ownerId)return;
 const previous=host.querySelector('#t360-live-notice-v2');if(previous)previous.remove();
 const wrap=el("div");wrap.id="t360-live-notice-v2";wrap.className="t360LiveNoticeWrap";wrap.dataset.obsState="loading";
 const trigger=button("تنبيهات LIVE",()=>{details.hidden=!details.hidden;if(!details.hidden)void refresh();});
 trigger.setAttribute("aria-expanded","false");trigger.addEventListener("click",()=>trigger.setAttribute("aria-expanded",String(!details.hidden)));
 const details=el("div");details.className="t360LiveNoticeDetails";details.hidden=true;wrap.append(trigger,details);host.append(wrap);
 let pending=false,closed=false;
 const current=()=>!closed&&wrap.isConnected&&opts.isCurrent?.()===true;
 async function call(service,token,payload){
  const r=await fetch("https://qorcescvkfhwgqgphzcj.supabase.co/functions/v1/teacher360-live/"+service,{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(payload),cache:"no-store"});
  const data=await r.json().catch(()=>({}));if(!r.ok)throw Error(data.error||"CONNECTION_FAILED");return data;
 }
 async function refresh(){
  if(pending||!current())return;pending=true;
  try{
   const {data,error}=await db.auth.getSession();const session=data?.session;
   if(error||!session?.access_token||session.user?.id!==opts.ownerId)throw Error("AUTH_REQUIRED");
   const token=session.access_token;
   const bridge=await call("bridge",token,{action:"check"});
   const school=bridge.schools?.find(x=>x.source_school_id==="5e196ab7-11e4-46d0-9957-e1ccc4b8c498"&&x.can_view);
   if(!current())return;if(!school)throw Error("SCHOOL_DENIED");
   const id=school.source_school_id,admin=school.can_edit===true,date=admin?nextSchoolDate():new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Riyadh"}).format(new Date());
   const requests=[call("operations",token,{action:"day",source_school_id:id,date}),admin?call("field-report",token,{action:"alerts",source_school_id:id,payload:{}}):call("operations",token,{action:"supervision_day",source_school_id:id,date})];
   const r=await Promise.allSettled(requests);if(!current())return;
   const ops=r[0].status==="fulfilled"&&r[0].value.ok===true?r[0].value.data:null;
   const second=r[1].status==="fulfilled"&&r[1].value.ok===true?r[1].value.data:null;
   const rows=admin?[["طلبات بانتظار المراجعة",ops?((ops.pending_dates||[]).reduce((n,x)=>n+Number(x.count||0),0)):null,"absence"],["تنبيهات التقرير المفتوحة",second?second.filter(x=>x.status!=="resolved").length:null,"report"]]:[["تأمين الحصص اليوم",ops?(ops.date===date?(ops.assignments||[]).filter(x=>["approved","completed"].includes(x.status)).length:0):null,"waiting"],["الإشراف اليومي",second?(second.duties||[]).filter(x=>x.date===date&&["assigned","completed"].includes(x.status)).length:null,"supervision"]];
   const total=rows.reduce((n,x)=>n+(x[1]||0),0),unknown=rows.some(x=>x[1]===null);
   if(admin){wrap.dataset.obsState=unknown?"partial":"ready";wrap.dataset.obsPending=Array.isArray(ops?.pending_dates)&&ops.pending_dates.every(x=>Number.isInteger(Number(x.count))&&Number(x.count)>=0)?String(rows[0][1]):"";wrap.dataset.obsReport=rows[1][1]===null?"":String(rows[1][1]);}
   trigger.textContent="🔔 تنبيهات LIVE"+(total?" ("+total+")":unknown?" (—)":"");trigger.classList.toggle("t360LiveHasAlert",total>0);
   details.replaceChildren();
   for(const [name,count,key] of rows)if(admin||count===null||count>0)details.append(button(name+" — "+(count===null?"غير متاح":count),()=>{details.hidden=true;trigger.setAttribute("aria-expanded","false");opts.onOpen?.(key);}));
   if(!admin&&!total&&!unknown)details.append(el("p","لا توجد تكليفات إشراف أو تأمين لليوم."));
   if(unknown)details.append(el("p","بعض بيانات التنبيهات غير متاحة الآن."));
  }catch(e){if(current()){wrap.dataset.obsState="error";delete wrap.dataset.obsPending;delete wrap.dataset.obsReport;trigger.textContent="🔔 تنبيهات LIVE (—)";trigger.classList.remove("t360LiveHasAlert");details.replaceChildren(el("p","تعذر تحديث التنبيهات."));}}
  finally{pending=false;}
 }
 const timer=setInterval(()=>{if(!current()){closed=true;clearInterval(timer);wrap.remove();return;}if(document.visibilityState==="visible")void refresh();},60000);
 void refresh();
}

window.T360Live=Object.freeze({mount,mountNotice});
})();

