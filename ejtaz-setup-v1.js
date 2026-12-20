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
