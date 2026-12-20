// Central Ejtaaz setup V1. No hard-coded book IDs. Existing quality and publishing gates remain.
async function t360EjtazSetupWorkspace(book){
 if(!member||member.role!=='admin'||member.must_change_password||book?.resource_type!=='book'||book.status==='rejected')return;
 const v=++version,root=$('content'),host=el('section',undefined,'tile ilWorkspace kv2Workspace ejSetup');
 root.replaceChildren(host);$('heading').textContent='التجهيز الذكي لاجتاز';
 const hero=el('div',undefined,'ilHero');
 hero.append(el('h2','التجهيز الذكي لاجتاز'),el('p',book.subject_name+' • '+book.grade_key+' • الفصل '+(Number(book.semester)===1?'الأول':'الثاني')));
 const status=el('p','جارٍ قراءة حالة المادة…','notice');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const cards=el('div',undefined,'ejSetupGrid'),preview=el('section',undefined,'kv2Card');preview.hidden=true;
 const toolbar=el('div',undefined,'ilControls');host.append(hero,status,toolbar,cards,preview);
 const alive=()=>host.isConnected&&v===version&&member?.role==='admin'&&!member.must_change_password;
 let busy=false,state=null,prepared=null,fast=null;
 const msg=(t,bad=false)=>{if(alive()){status.textContent=t;status.className=bad?'notice ilError':'notice'}};
 const rpc=async(n,args)=>{const x=await db.rpc(n,args);if(x.error)throw Error(x.error.message);return x.data};
 async function run(fn){
  if(!alive()||busy)return;
  busy=true;for(const b of host.querySelectorAll('button'))b.disabled=true;
  try{await fn()}catch(e){msg(e?.message||'تعذر التنفيذ',true)}
  finally{busy=false;if(alive())draw();}
 }
 const button=(parent,label,fn,enabled=true,style='ilSecondary')=>{
  const b=el('button',label,style);b.type='button';b.disabled=!enabled||busy;b.onclick=()=>run(fn);parent.append(b);return b;
 };
 const panel=(title,description,kind='wait')=>{
  const row=el('section',undefined,'kv2Card ejSetupCard');
  row.append(el('div',kind==='good'?'جاهز':kind==='warn'?'يحتاج مراجعة':'بانتظار التجهيز','ejSetupStatus '+kind),el('h3',title),el('p',description,'muted'));
  cards.append(row);
  return row;
 };
 function candidate(s){
  if(!s.verified_pages)return {ok:false,reason:'وثّق مصدر الكتاب وعدد صفحاته أولًا.'};
  if(s.linked_count===1){
   if(!s.linked_book_id||s.linked_pages!==s.verified_pages)return {ok:false,reason:'عدد صفحات السجل المرتبط لا يطابق المصدر.'};
   if(s.bound_revision&&s.bound_revision!==s.source_revision)return {ok:false,reason:'إصدار الكتاب تغيّر؛ يلزم مراجعة الدروس والأسئلة المتأثرة قبل إعادة الربط.'};
   return {ok:true,id:s.linked_book_id,reason:'استخدم سجل الكتاب المرتبط دون إنشاء أي سجل جديد.'};
  }
  if(s.linked_count>1)return {ok:false,reason:'يوجد أكثر من سجل مرتبط؛ يلزم حل التعارض.'};
  if(s.active_books.length===0)return {ok:true,id:null,reason:'لا يوجد سجل سابق لهذه المادة والصف والفصل؛ سيُنشأ سجل مسودة واحد.'};
  if(s.active_books.length===1){
   const item=s.active_books[0];
   if(!item.resource_id&&item.pages===s.verified_pages)return {ok:true,id:item.id,reason:'عُثر على '+item.title+'؛ يرجى التأكد أنه الإصدار نفسه قبل ربطه.'};
  }
  return {ok:false,reason:'يوجد إصدار آخر أو سجلات متعارضة؛ لا ننشئ نسخة جديدة تلقائيًا.'};
 }
 function draw(){
  if(!alive())return;toolbar.replaceChildren();cards.replaceChildren();
  button(toolbar,'العودة إلى المكتبة',()=>eduLibrary1650(book));
  button(toolbar,'تحديث الحالة',async()=>{await load();msg('تم تحديث الحالة.')});
  if(!state)return;
  const s=state;
  if(s.curriculum_years.length){
   const central=s.curriculum_years.reduce((n,x)=>n+Number(x.central_lessons||0),0);
   const c=panel('توزيع المنهج',s.curriculum_years.map(x=>x.year+': '+x.lessons+' عنوان • '+x.central_lessons+' عنوان مركزي').join(' | '),central?'good':'warn');
   c.append(el('p','سجلات المعلمين المكررة لا تُعد حصصًا مستقلة. العام يخص التوزيع فقط.','muted'));
  }else panel('توزيع المنهج','لم يظهر توزيع لهذه المادة والفصل.','warn');
  const f=panel('فهرسة الكتاب',s.indexed_pages+' / '+(s.index_total||'—')+' صفحة محللة • '+s.indexed_lessons+' درسًا معتمدًا.',(s.index_complete||fast?.job?.state==='applied')?'good':'wait');
  if(fast?.job?.state==='applied')f.append(el('p','خريطة الفهرس السريع معتمدة: '+s.units+' وحدة، '+s.lessons+' درسًا. لم يُحلل محتوى كل صفحة.','muted'));
  else if(fast?.job?.state==='draft')f.append(el('p','توجد مسودة فهرس سريع محفوظة.','notice'));
  if(typeof t360EjtazFastWorkspace==='function')button(f,'الفهرسة السريعة من فهرس الكتاب',()=>t360EjtazFastWorkspace(book),!s.units||fast?.job?.state==='applied','');
  if(!s.index_titles)f.append(el('p','الفهرسة الحالية تحتاج توزيعًا مركزيًا معتمدًا مناسبًا لدفعة الكتاب.','notice'));
  button(f,'فتح الفهرسة واستكمالها',()=>biWorkspace(book.id));
  button(f,'الربط المركزي للموضوعات',()=>t360TopicMapWorkspace(book.id));
  const source=panel('توثيق الإصدار',s.verified_pages?'المصدر موثّق: '+s.verified_pages+' صفحة PDF.':'وثّق الإصدار بمعاينة المصدر عند اعتماد خريطة الفهرس السريع، أو بعد اكتمال الفهرسة التفصيلية.',s.verified_pages?'good':'wait');
  if(!s.verified_pages){
   button(source,'معاينة الغلاف وآخر صفحة',prepareSource,s.index_complete===true);
   button(source,'تأكيد توثيق المصدر',async()=>{
    if(!prepared||prepared.rev!==state.source_revision||prepared.total!==state.index_total)throw Error('أعد معاينة الإصدار الحالي أولًا.');
    if(!window.confirm('هل تحققت من هوية الكتاب وصحة عدد صفحاته من الملف المعروض؟'))return;
    await rpc('t360_ejtaz_setup_verify_source',{p_resource_id:book.id,p_revision:prepared.rev,p_confirm:true});
    prepared=null;preview.hidden=true;preview.replaceChildren();await load();msg('تم توثيق الإصدار بعد المراجعة.');
   },!!prepared&&prepared.rev===s.source_revision&&prepared.total===s.index_total);
  }
  const choice=candidate(s),reg=panel('سجل الكتاب في اجتاز',s.book_ready?'مرتبط بالإصدار الحالي؛ لا حاجة لإعادة التسجيل.':choice.reason,s.book_ready?'good':choice.ok?'wait':'warn');
  if(!s.book_ready)button(reg,choice.id?'تأكيد ربط الإصدار الموجود':'إنشاء سجل مسودة',async()=>{
   const c=candidate(state);
   if(!c.ok||!state.verified_pages||state.subject_count!==1)throw Error('شروط تسجيل الكتاب غير مكتملة.');
   if(!window.confirm(c.reason+' هل تؤكد مطابقة محتوى وإصدار الكتاب؟'))return;
   await rpc('t360_ejtaz_setup_book',{p_resource_id:book.id,p_revision:state.source_revision,p_existing_book_id:c.id,p_confirm:true});
   await load();msg('تم تسجيل الكتاب وربطه دون حذف الدروس أو الأسئلة السابقة.');
  },choice.ok&&!!s.verified_pages&&s.subject_count===1);
  if(s.subject_count!==1)reg.append(el('p','يلزم تحديد مادة واحدة مطابقة للصف في دليل المواد.','notice'));
  const map=panel('الوحدات والدروس والمهارات',s.units+' وحدة • '+s.lessons+' درسًا • '+s.skills+' مهارة • '+s.eligible_skills+' مهارة ذات مرجع صالح.',
    s.skills>0&&s.eligible_skills===s.skills?'good':'warn');
  if(!s.skills)map.append(el('p','الفهرسة وحدها لا تنشئ أهداف بنك الأسئلة. يلزم تجهيز خريطة المهارات من محتوى الكتاب ومراجعتها.','notice'));
  button(map,'التجهيز الذكي للمهارات',()=>t360EjtazSkillWorkspace(book),s.book_ready&&s.lessons>0,'');
  button(map,'التحليل المعرفي V2',()=>t360KnowledgeV2Workspace(book));
  const spec=panel('جدول المواصفات',s.specs+' سجل • '+s.approved_specs+' معتمد • '+s.spec_files+' ملف مواصفات في المكتبة.',s.approved_specs?'good':'warn');
  spec.append(el('p','الجدول المرفوع لا يعني المطابقة أو الاعتماد. يمكن إعداد تدريب مستقل عند عدم توفر مواصفة معتمدة.','muted'));
  const ready=s.book_ready&&s.skills>0&&s.skills<=100&&s.eligible_skills===s.skills;
  const gen=panel('المراجعة والأسئلة',s.questions+' سؤال في بنك الكتاب • '+(ready?'محرك المراجعة جاهز لخريطة المهارات الحالية.':'توليد المراجعة يتطلب كتابًا موثقًا وخريطة مهارات كاملة.'),ready?'good':'wait');
  if(s.skills>100)gen.append(el('p','المحرك الحالي يدعم نموذج تدريب واحدًا حتى 100 مهارة؛ تقسيم النماذج الأكبر مرحلة لاحقة.','notice'));
  button(gen,'فتح المراجعة الشاملة',()=>t360SemesterReviewWorkspace(book),ready,'');
  gen.append(el('p','نفس المولد والمراجع المستقل وفحوص الجودة السابقة. كل نتيجة مسودة ولا تُنشر تلقائيًا.','muted'));
 }
 async function load(){
  const next=await rpc('t360_ejtaz_setup_state',{p_resource_id:book.id});
  if(!next||next.resource_id!==book.id||!Array.isArray(next.active_books)||!Array.isArray(next.curriculum_years))throw Error('استجابة غير متوافقة؛ تحقق من ترقية قاعدة البيانات.');
  if(prepared&&prepared.rev!==next.source_revision){prepared=null;preview.hidden=true;preview.replaceChildren();}
  state=next;
  try{fast=await rpc('t360_ejtaz_fast_state',{p_resource_id:book.id});}catch{fast=null;}
 }
 async function prepareSource(){
  const checked=state;
  if(!checked.index_complete||!checked.source_revision||!Number.isInteger(checked.index_total))throw Error('أكمل الفهرسة أولًا.');
  msg('جارٍ استحضار صفحتي التحقق من الكتاب…');
  const idx=await rpc('t360_book_index_state',{p_resource_id:book.id}),source=idx?.source;
  if(!source||source.id!==book.id||source.storage_path+':'+source.revision!==checked.source_revision)throw Error('تغيّر إصدار الكتاب؛ حدّث الحالة.');
  const items=[];
  for(const page of [...new Set([1,checked.index_total])]){
   if(!alive())return;
   const x=await ilPdfPreview(source,page,t=>msg(t));
   if(!x?.image||x.total!==checked.index_total)throw Error('عدد صفحات الملف غير متوافق مع الفهرسة.');
   const img=el('img');img.alt='صفحة PDF '+page;img.src=x.image;img.loading='eager';
   const d=el('div');d.append(el('h4','صفحة '+page+' من '+x.total),img);items.push(d);
  }
  if(!alive())return;
  const latest=await rpc('t360_ejtaz_setup_state',{p_resource_id:book.id});
  if(!latest||latest.source_revision!==checked.source_revision||latest.index_total!==checked.index_total||!latest.index_complete)
   throw Error('تغير المصدر أثناء المعاينة؛ حدّث الحالة.');
  state=latest;prepared={rev:checked.source_revision,total:checked.index_total};
  preview.hidden=false;preview.replaceChildren(el('h3','راجع هوية الكتاب والصفحة الأخيرة'),...items);
  msg('اكتملت المعاينة. راجع الصور ثم أكد توثيق المصدر.');
  preview.scrollIntoView({behavior:'smooth',block:'start'});
 }
 draw();await run(async()=>{await load();msg('هذه حالة المادة الحالية. استكمل المرحلة الناقصة فقط.');});
}

// Shared lesson-level draft workflow. Existing skills and questions are protected.
const ejSkillLevels={knowledge:'معرفة',application:'تطبيق',higher_order:'تفكير أعلى'};
const ejSkillKinds={none:'لا يحتاج رسمًا',number_line:'خط أعداد',fraction_model:'نموذج كسور',geometry:'هندسة',table:'جدول',chart:'رسم بياني',scientific_diagram:'مخطط علمي',process_diagram:'مخطط عملية',experiment_setup:'تمثيل تجربة',other:'رسم آخر'};
function ejSkillValidate(x,pages){
 if(!Array.isArray(x)||x.length<1||x.length>6)throw Error('عدد المهارات لكل درس يجب أن يكون بين 1 و6.');
 const names=new Set();return x.map(k=>{
  const name=String(k.skill_name||'').trim(),objective=String(k.objective||'').trim(),evidence=String(k.evidence||'').trim(),note=String(k.visual_note||'').trim();
  if(name.length<2||name.length>200||objective.length<5||objective.length>700||evidence.length<5||evidence.length>500||names.has(name)||!Object.hasOwn(ejSkillLevels,k.cognitive_level)||!pages.includes(Number(k.source_page))||!Object.hasOwn(ejSkillKinds,k.visual_kind)||note.length>500||(k.visual_kind!=='none'&&note.length<5))throw Error('راجع اسم المهارة وهدفها ومستواها وصفحة الشاهد ونوع الرسم: '+name);
  names.add(name);return {skill_name:name,objective,cognitive_level:k.cognitive_level,source_page:Number(k.source_page),evidence,visual_kind:k.visual_kind,visual_note:note}
 });
}
async function t360EjtazSkillWorkspace(book){
 if(!member||member.role!=='admin'||member.must_change_password||book?.resource_type!=='book'||book.status==='rejected')return;
 const v=++version,host=el('section',undefined,'tile ilWorkspace ejSetup ejFast'),root=$('content');root.replaceChildren(host);$('heading').textContent='التجهيز الذكي للمهارات';
 const hero=el('div',undefined,'ilHero');hero.append(el('h2','خريطة المهارات من الدروس'),el('p',book.subject_name+' • '+book.grade_key+' • الفصل '+(Number(book.semester)===1?'الأول':'الثاني')+' • '+book.original_filename));
 const summary=el('section',undefined,'kv2Card'),status=el('p','جارٍ التحقق من خريطة الدروس…','notice'),bar=el('div',undefined,'ilControls'),list=el('section',undefined,'kv2Card');
 status.setAttribute('role','status');status.setAttribute('aria-live','polite');host.append(hero,summary,status,bar,list);
 let state=null,busy=false,stop=false,confirmReview=false,edits=new Map();
 const alive=()=>host.isConnected&&v===version&&member?.role==='admin'&&!member.must_change_password;
 const msg=(t,bad=false)=>{if(alive()){status.textContent=t;status.className=bad?'notice ilError':'notice'}};
 const rpc=async(n,args)=>{const r=await db.rpc(n,args);if(r.error)throw Error(r.error.message);return r.data};
 const stale=j=>j?.state==='processing'&&Date.now()-Date.parse(j.updated_at)>480000;
 const pending=l=>l.eligible&&l.existing_count===0&&(!l.job||l.job.state==='failed'||stale(l.job));
 function button(parent,t,fn,ok=true,style='ilSecondary',allowBusy=false){const b=el('button',t,style);b.type='button';b.disabled=!ok||(busy&&!allowBusy);b.onclick=allowBusy?fn:()=>run(fn);parent.append(b);return b}
 async function run(fn){if(!alive()||busy)return;busy=true;draw();try{await fn()}catch(e){msg(e?.message||'تعذر التنفيذ',true)}finally{busy=false;if(alive())draw()}}
 async function load(){
  const next=await rpc('t360_ejtaz_skill_state',{p_resource_id:book.id});
  if(next?.resource_id!==book.id||next.source?.id!==book.id||next.source.storage_path+':'+next.source.revision!==next.source_revision||!Array.isArray(next.lessons))throw Error('تعذر التحقق من خريطة المصدر.');
  if(state&&state.source_revision!==next.source_revision){edits.clear();confirmReview=false}
  state=next;
  for(const l of next.lessons){const old=edits.get(l.lesson_id);if(l.job?.state==='draft'&&Array.isArray(l.job.result?.skills)){
   if(!old||old.stamp!==l.job.updated_at||old.signature!==l.mapping_signature){confirmReview=false;edits.set(l.lesson_id,{stamp:l.job.updated_at,signature:l.mapping_signature,skills:JSON.parse(JSON.stringify(l.job.result.skills))});}
  }else edits.delete(l.lesson_id)}
 }
 async function openPage(n){const w=window.open('about:blank','_blank');if(!w)throw Error('اسمح بفتح نافذة الكتاب.');try{w.opener=null;w.location.replace((await ilSigned(state.source))+'#page='+n)}catch(e){w.close();throw e}}
 function unsetReview(){confirmReview=false;const c=list.querySelector('[data-skill-confirm]');if(c)c.checked=false;const b=list.querySelector('[data-skill-apply]');if(b)b.disabled=true;}
 async function process(){
  if(!window.confirm('تحليل دفعات الدروس الناقصة باستخدام أول وآخر صفحة لكل درس. سيتم حفظ المسودات تلقائيًا. لا تُنشر الأسئلة. هل تبدأ؟'))return;
  stop=false;confirmReview=false;
  const attempts=new Map();
  const qualityCode=code=>typeof code==='string'&&(code.startsWith('invalid_skills')||code==='ai_incomplete');
  while(alive()&&!stop){
   await load();
   const next=state.lessons.filter(pending).filter(l=>(attempts.get(l.lesson_id)||0)<2);
   const retry=next.find(l=>qualityCode(l.job?.error_code));
   const batch=retry?[retry]:next.slice(0,2);
   if(!batch.length){
    const deferred=state.lessons.filter(l=>pending(l)&&(attempts.get(l.lesson_id)||0)>=2).length;
    msg(deferred?'تم حفظ الدروس الناجحة؛ '+deferred+' درسًا يحتاج مراجعة أو استكمالًا لاحقًا بسبب فحوص الجودة. لم تُعتمد مسوداتها.':'لا توجد دفعات قابلة للاستكمال الآن. راجع المسودات والحالات.');
    break;
   }
   const pages=[...new Set(batch.flatMap(l=>l.pages))].sort((a,b)=>a-b);
   msg('جارٍ تجهيز عينة الصفحات للدروس: '+batch.map(l=>l.lesson_title).join('، '));
   const a=await ilPdfPreviews(state.source,pages,t=>msg(t));
   if(!alive()||stop){msg('تم التوقف قبل إرسال دفعة جديدة. التقدم محفوظ.');break;}
   if(!Array.isArray(a)||a.length!==pages.length||a.some(x=>!x?.image||x.total!==state.total_pages))throw Error('تعذر التحقق من صفحات المصدر.');
   const data=batch.flatMap(l=>l.pages.map(n=>({lesson_id:l.lesson_id,page:n,image:a[pages.indexOf(n)].image})));
   const rev=state.source_revision;
   for(const l of batch)attempts.set(l.lesson_id,(attempts.get(l.lesson_id)||0)+1);
   msg(retry?'إعادة تحليل الدرس منفردًا بعد فحص الجودة…':'جارٍ تحليل '+batch.length+' درسًا وحفظ المسودات…');
   const r=await db.functions.invoke('t360-ai-ejtaz-skills',{body:{resource_id:book.id,source_revision:rev,lesson_ids:batch.map(l=>l.lesson_id),pages:data}});
   await load();draw();
   if(state.source_revision!==rev)throw Error('تغير إصدار المصدر.');
   const missing=batch.map(l=>state.lessons.find(x=>x.lesson_id===l.lesson_id)).filter(l=>l?.job?.state!=='draft');
   const qualityOnly=missing.length>0&&missing.every(l=>l?.job?.state==='failed'&&qualityCode(l.job.error_code));
   if(r.error||r.data?.error){
    let d=r.data;try{if(r.error?.context?.json)d=await r.error.context.json()}catch{}
    const code=d?.error||missing.map(l=>l?.job?.error_code).find(Boolean)||'تعذر الاتصال بالدالة';
    if(code==='daily_limit')throw Error('بلغت السعة اليومية المشتركة. المسودات محفوظة؛ استكمل لاحقًا.');
    if(!qualityOnly)throw Error('توقفت الدفعات: '+code+' — حدّث الحالة ثم استأنف بعد التحقق.');
   }
   if(missing.length&&!qualityOnly)throw Error('لم تُحفظ كل المسودات. حدّث الحالة قبل إعادة المحاولة.');
   const deferred=missing.filter(l=>(attempts.get(l.lesson_id)||0)>=2).length;
   msg(deferred?'حُفظت المسودات الصحيحة؛ تخطينا '+deferred+' درسًا مؤقتًا بعد محاولتين غير ناجحتين وسنستكمل البقية.':missing.length?'حُفظت النتائج الصحيحة؛ ستُعاد الدروس غير المجتازة منفردة.':'حُفظت المسودات. '+(Number.isInteger(r.data?.remaining)?'الطلبات المتبقية اليوم '+r.data.remaining:''));
   if(stop){msg('تم التوقف بعد الدفعة. التقدم محفوظ.');break}
   if(r.data?.remaining===0){msg('انتهت السعة اليومية المشتركة. المسودات محفوظة ويمكن الاستكمال لاحقًا.');break}
  }
 }
 function edit(parent,k,field,label,area=false){
  const wrap=el('label',undefined,'ejSkillField');wrap.append(el('span',label));
  const x=el(area?'textarea':'input');x.value=String(k[field]??'');if(area)x.rows=2;else x.type='text';
  x.disabled=busy;x.oninput=()=>{k[field]=x.value;unsetReview()};wrap.append(x);parent.append(wrap)
 }
 function select(parent,k,field,label,items){
  const wrap=el('label');wrap.append(el('span',label));const x=el('select');for(const [key,desc] of Object.entries(items)){const o=el('option',desc);o.value=key;x.append(o)}x.value=String(k[field]);x.disabled=busy;x.onchange=()=>{k[field]=field==='source_page'?Number(x.value):x.value;unsetReview()};wrap.append(x);parent.append(wrap)
 }
 function counts(){const ls=state?.lessons||[],existing=ls.filter(l=>l.existing_count>0),target=ls.filter(l=>l.existing_count===0),draft=target.filter(l=>l.job?.state==='draft'&&edits.has(l.lesson_id));return {ls,existing,target,draft,valid:target.every(l=>l.eligible),skills:draft.reduce((n,l)=>n+(edits.get(l.lesson_id)?.skills.length||0),0)}}
 async function apply(){
  const c=counts();if(!confirmReview||!c.valid||!c.target.length||c.draft.length!==c.target.length)throw Error('راجع جميع المسودات أولًا.');
  const entries=c.draft.map(l=>({lesson_id:l.lesson_id,mapping_signature:l.mapping_signature,skills:ejSkillValidate(edits.get(l.lesson_id).skills,l.job.pages)}));
  if(!window.confirm('حفظ '+entries.length+' درسًا في خريطة المهارات كمسودات بعد مراجعتك؟ لن تُنشأ أو تُنشر أسئلة.'))return;
  const r=await rpc('t360_ejtaz_skill_apply',{p_resource_id:book.id,p_revision:state.source_revision,p_entries:entries,p_confirm:true});
  confirmReview=false;await load();msg('تم حفظ '+r.skills+' مهارة لمسودات '+r.lessons+' درسًا. المرحلة التالية جدول المواصفات والأسئلة.');
 }
 function draw(){
  if(!alive())return;summary.replaceChildren();bar.replaceChildren();list.replaceChildren();
  button(bar,'العودة إلى التجهيز',()=>t360EjtazSetupWorkspace(book));button(bar,'تحديث الحالة',async()=>{await load();msg('تم تحديث الحالة.')});
  if(!state)return;const c=counts();
  summary.append(el('h3',c.ls.length+' درسًا • '+c.existing.length+' درسًا به مهارات سابقة • '+c.draft.length+' مسودة من '+c.target.length+' • '+c.skills+' مهارة مقترحة'),el('p','تُحلل عينة أول وآخر صفحة (إن اختلفتا) لكل درس، لا جميع صفحات المحتوى. راجع الشواهد والأهداف والرسوم المقترحة. المهارات السابقة لا تُحذف ولا تستبدل.','muted'));
  if(!c.valid)summary.append(el('p','توجد دروس دون نطاق صفحات صالح. صحح خريطة المصدر قبل اعتماد المهارات.','notice'));
  button(bar,'تحليل / استكمال الدروس الناقصة',process,state.lessons.some(pending),'');button(bar,'إيقاف بعد الدفعة',()=>{stop=true;msg('سيُستكمل حفظ الدفعة الحالية ثم يتوقف.')},busy&&!stop,'ilSecondary',true);
  if(c.skills>100)summary.append(el('p','تجاوزت الخريطة 100 مهارة. ستحتاج نماذج مراجعة مجزأة قبل توليد الأسئلة؛ لا يتم حذف مهارات لفرض حد النموذج.','notice'));
  for(const l of c.ls){
   const d=el('details');d.className='kv2Card';const job=l.job;const st=l.existing_count?'مهارات موجودة ('+l.existing_count+')':!l.eligible?'نطاق غير صالح':job?.state==='draft'?'مسودة جاهزة':job?.state==='failed'?'تعذر التحليل':job?.state==='processing'?'قيد المعالجة':'بانتظار التحليل';
   d.append(el('summary',l.unit_title+' — '+l.lesson_title+' | PDF '+l.start_page+'–'+l.end_page+' | '+st));
   if(l.eligible){button(d,'فتح صفحة بداية الدرس',()=>openPage(l.start_page));}
   if(job?.error_code){const why={invalid_skills:'لم تجتز المسودة التحقق',invalid_skills_missing_lesson:'لم يُرجع المحلل مهارات الدرس',invalid_skills_duplicate_lesson:'تكرر معرف الدرس',invalid_skills_summary:'الملخص أو الملاحظات غير صالحة',invalid_skills_count:'عدد المهارات غير صالح',invalid_skills_fields:'نقص في الاسم أو الهدف أو الشاهد',invalid_skills_level:'مستوى معرفي غير صالح',invalid_skills_source_page:'صفحة الشاهد ليست من العينة',invalid_skills_visual:'بيانات الرسم أو نوعه غير مكتملة',invalid_skills_duplicate:'تكرار المهارات'};d.append(el('p','سبب الحاجة إلى الاستكمال: '+(why[job.error_code]||job.error_code),'notice'));}
   if(l.existing_count){d.append(el('p','المهارات السابقة محفوظة دون تعديل.','muted'));list.append(d);continue}
   if(job?.state!=='draft'||!edits.has(l.lesson_id)){list.append(d);continue}
   const j=edits.get(l.lesson_id);d.append(el('p',job.result.summary||''),el('p','صفحات الشاهد: '+job.pages.join('، ')+' • العينة لا تضمن تغطية كامل الدرس.','muted'));
   if(job.result.uncertainties?.length){const u=el('ul');job.result.uncertainties.forEach(x=>u.append(el('li',x)));d.append(u)}
   for(const [i,k] of j.skills.entries()){
    const box=el('div',undefined,'kv2Card');edit(box,k,'skill_name','المهارة');edit(box,k,'objective','هدف قابل للقياس',true);select(box,k,'cognitive_level','مستوى السؤال',ejSkillLevels);
    select(box,k,'source_page','صفحة الشاهد',Object.fromEntries(job.pages.map(n=>[n,'PDF '+n])));edit(box,k,'evidence','وصف الشاهد',true);select(box,k,'visual_kind','نوع الرسم المطلوب',ejSkillKinds);edit(box,k,'visual_note','الغرض من الرسم وضوابطه (عند الحاجة)',true);
    button(box,'حذف هذا الاقتراح',async()=>{j.skills.splice(i,1);unsetReview()},j.skills.length>1);d.append(box)
   }
   button(d,'إضافة مهارة للمراجعة',async()=>{j.skills.push({skill_name:'',objective:'',cognitive_level:'knowledge',source_page:job.pages[0],evidence:'',visual_kind:'none',visual_note:''});unsetReview()},j.skills.length<6);list.append(d);
  }
  if(c.target.length){
   const ready=c.valid&&c.draft.length===c.target.length;
   const review=el('label'),check=el('input');check.type='checkbox';check.dataset.skillConfirm='1';check.checked=confirmReview;check.disabled=busy||!ready;review.append(check,document.createTextNode(' راجعت كل المهارات مع الكتاب، وتحققت من مستوياتها وصفحاتها ونوع الرسم المطلوب.'));list.append(review);
   const b=button(list,'حفظ خريطة المهارات كمسودة',apply,ready&&confirmReview,'');b.dataset.skillApply='1';check.onchange=()=>{confirmReview=check.checked;b.disabled=!ready||!confirmReview||busy};
  }
 }
 draw();await run(async()=>{await load();msg('ابدأ تحليل الدروس الناقصة؛ كل مسودة تُحفظ تلقائيًا.')});
}
