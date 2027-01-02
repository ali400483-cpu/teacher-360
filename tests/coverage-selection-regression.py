from pathlib import Path
from playwright.sync_api import sync_playwright, expect

# Synthetic requests only: no real credentials, schools, mutations or network.
def extract(source, name):
    a=source.index("async function "+name+"(")
    return source[a:source.index("\n}\n",a)+2]
fixture="""const el=(tag,label)=>{const e=document.createElement(tag);if(label!==undefined)e.textContent=label;return e};
const button=(label,fn)=>{const b=el('button',label);b.type='button';b.addEventListener('click',fn);return b};
const today='2026-12-29';const nextSchoolDate=()=>today;
const db={auth:{getSession:async()=>({data:{session:{access_token:'synthetic-only'}}})}};
window.profiles=[{effective_from:'2026-12-01'}];window.manual=true;window.register=false;window.signed=false;window.failCover=false;window.calls=[];window.failSave=false;window.role='admin';
window.fetch=async(url,opt)=>{
 const q=JSON.parse(opt.body);calls.push(q);
 let data;
 if(url.includes('period-settings')){
  if(q.action==='list')data={today,period_numbers:[1,2,3,4,5,6,7,8],profiles:structuredClone(profiles)};
  else if(q.action==='save'){
   if(failSave)return {ok:false,json:async()=>({ok:false,error:'SAVE_FAILED'})};
   profiles.unshift({id:'synthetic',revision:1,effective_from:q.effective_from,schedule_kind:q.schedule_kind,slots:structuredClone(q.slots)});
   data={id:'synthetic'};
  }else throw Error('Unexpected bell action:'+q.action);
 }else{
  if(q.action==='cover_plan') {
   const ready=profiles.some(x=>x.effective_from<=q.date);
   data={date:q.date,staff_id:q.staff_id,timing_ready:ready,selection_ready:manual,workload_ready:true,lessons:[
     {session_id:'elapsed1',period_no:1,subject:'رياضيات',classrooms:['فصل تجريبي'],lesson_start:'07:00',lesson_end:'07:40',affected:true,elapsed:true,candidates:[]},
     {session_id:'active1',period_no:4,subject:'رياضيات',classrooms:['الأول متوسط / 2'],lesson_start:'09:25',lesson_end:'10:05',affected:true,elapsed:false,candidates:[{staff_id:'backup1',teacher:'بديل متاح تجريبي',exact_subject_match:true,department_match:true,weekly_lessons:20,daily_lessons:3,daily_cover:0,substitution_count:1,coverage_type:'teaching'},{staff_id:'backup2',teacher:'بديل ثان',weekly_lessons:18,daily_lessons:2,daily_cover:0}]},
     {session_id:'active2',period_no:4,subject:'علوم',classrooms:['فصل آخر'],affected:true,elapsed:false,candidates:[{staff_id:'backup1',teacher:'بديل متاح تجريبي',weekly_lessons:20,daily_lessons:3,daily_cover:0},{staff_id:'backup2',teacher:'بديل ثان',weekly_lessons:18,daily_lessons:2,daily_cover:0}]},
     {session_id:'active3',period_no:5,subject:'لغتي',classrooms:['فصل ثالث'],affected:true,elapsed:false,candidates:[]}
   ]};
  }else if(q.action==='direct_cover_selected'){
   if(failCover)return {ok:false,json:async()=>({ok:false,error:'OPS_SUBSTITUTE_UNAVAILABLE'})};
   data={covered:2,uncovered:1};
  }else if(q.action==='sign_cover'){
   if(role!=='teacher'||q.assignment_id!=='assignment1')throw Error('unauthorized synthetic signing');signed=true;data={signed_at:'2026-12-29T07:30:00Z'};
  }else{
  if(q.action!=='day')throw Error('No real cover actions permitted in this regression');
  const date=q.date||today;data={today,date,role,term:{start_date:'2026-08-01',end_date:'2027-01-16'},instruction_day:true,timing_ready:profiles.some(x=>x.effective_from<=date),teachers:[{id:'t1',name:'معلم تجريبي'}],requests:[],assignments:[],pending_dates:[],assignment_dates:[],coverage_signing_ready:register,coverage_signatures:signed?{assignment1:'2026-12-29T07:30:00Z'}:{}};
  if(register){const snap={period_no:4,subject:'رياضيات',classrooms:['الأول متوسط / 2']},assignment={id:'assignment1',teacher:'بديل ثان',status:'approved',coverage_type:'teaching',acknowledged_at:'2026-12-29T06:00:00Z'};
   if(role==='admin')data.requests=[{id:'r1',status:'approved',teacher:'معلم تجريبي',type:'absence',date,affected:[{id:'af1',snapshot:snap,status:'covered',assignment,candidates:[]}]}];
   else data.assignments=[{...assignment,snapshot:snap}];
  }
  }
 }
 return {ok:true,json:async()=>({ok:true,source_school_id:'school-test',data})};
};
window.start=async()=>{const root=document.getElementById('content');root.replaceChildren();await tsOpsPanel27(root,'school-test','مدرسة تجريبية',window.schoolKind||'boys','waiting')};"""

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    for filename in ["teacher360-live-v3.js"]:
        source=Path(filename).read_text(encoding="utf-8")
        page=browser.new_page(viewport={"width":390,"height":844})
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.on("dialog",lambda d:d.accept())
        page.set_content('<html dir="rtl" lang="ar"><body><main id="content"></main></body></html>')
        page.add_script_tag(content=fixture)
        page.add_script_tag(content=extract(source,"tsBellSettings27"))
        page.add_script_tag(content=extract(source,"tsOpsPanel27"))
        page.evaluate("start()")
        direct=page.get_by_role("button",name="تأمين الحصص مباشرة",exact=True)
        expect(direct).to_be_disabled()
        page.locator(".tsops27-fields select").nth(0).select_option("t1")
        table=page.locator(".tl-cover-table-v2")
        expect(table).to_be_visible()
        assert table.locator("th").all_text_contents()==["اسم المعلم المؤمّن","الصف","الفصل","المادة","الحصة","التوقيع"]
        assert table.locator("tbody tr").nth(1).locator("td").nth(1).inner_text()=="الأول متوسط"
        assert table.locator("tbody tr").nth(1).locator("td").nth(2).inner_text()=="2"
        expect(table).to_contain_text("حصة منتهية")
        expect(table).to_contain_text("لا يوجد بديل")
        selects=table.locator("select")
        expect(selects).to_have_count(2)
        expect(selects.nth(0)).to_have_value("backup1")
        expect(selects.nth(1)).to_have_value("backup2")
        expect(direct).to_be_enabled()
        selects.nth(1).select_option("backup1")
        expect(direct).to_be_disabled()
        selects.nth(0).select_option("backup2")
        expect(direct).to_be_enabled()
        page.evaluate("failCover=true")
        direct.click()
        expect(page.get_by_text("البديل المحدد غير متاح الآن. حدّث القائمة.",exact=True)).to_be_visible()
        expect(direct).to_be_enabled()
        expected=[{"session_id":"active1","staff_id":"backup2"},{"session_id":"active2","staff_id":"backup1"},{"session_id":"active3","staff_id":None}]
        assert page.evaluate("calls.filter(c=>c.action==='direct_cover_selected').at(-1).choices")==expected
        page.evaluate("failCover=false")
        direct.click()
        expect(page.get_by_text("تم التأمين المباشر: 2 حصة مؤمّنة، 1 تحتاج تأمينًا.",exact=True)).to_be_visible()
        assert page.evaluate("calls.filter(c=>c.action==='direct_cover_selected').at(-1).choices")==expected
        assert page.evaluate("calls.filter(c=>c.action==='direct_cover_selected').length")==2
        page.evaluate("manual=false; start()")
        page.locator(".tsops27-fields select").nth(0).select_option("t1")
        expect(table).to_be_visible()
        expect(table.locator("select")).to_have_count(0)
        expect(table).to_contain_text("بديل متاح تجريبي")
        expect(direct).to_be_enabled()
        page.evaluate("role='teacher'; start()")
        expect(direct).to_have_count(0)
        page.evaluate("register=true; role='admin'; start()")
        register=page.locator(".tl-cover-register-v2")
        expect(register).to_be_visible()
        assert register.locator("th").all_text_contents()==["اسم المعلم المؤمّن","الصف","الفصل","المادة","الحصة","التوقيع"]
        expect(register).to_contain_text("اطلاع سابق — لم يوقّع")
        page.evaluate("role='teacher'; start()")
        teacher_table=page.locator('.tl-cover-teacher-v3')
        expect(teacher_table).to_be_visible()
        assert teacher_table.locator('th').all_text_contents()==["اسم المعلم المؤمّن","الصف","الفصل","المادة","الحصة","التوقيع"]
        assert teacher_table.locator('tbody tr').count()==1
        expect(teacher_table.locator('tbody tr td').nth(0)).to_contain_text('بديل ثان')
        assert teacher_table.locator('tbody tr td').nth(1).inner_text()=='الأول متوسط'
        assert teacher_table.locator('tbody tr td').nth(2).inner_text()=='2'
        sign=page.get_by_role("button",name="توقيع استلام التكليف",exact=True)
        expect(sign).to_be_visible()
        sign.click()
        expect(page.get_by_text("تم توقيع استلام التكليف.",exact=True)).to_be_visible()
        expect(sign).to_have_count(0)
        assert page.evaluate("calls.filter(c=>c.action==='sign_cover').length")==1
        page.evaluate("role='admin'; start()")
        expect(register).to_contain_text("تم توقيع الاستلام")
        page.evaluate("window.schoolKind='girls'; role='teacher'; start()")
        expect(teacher_table).to_be_visible()
        assert teacher_table.locator("th").first.inner_text()=="اسم المعلمة المؤمّنة"
        assert not errors, (filename,errors)
        page.close()
    browser.close()
print("Smart coverage selection regression passed in Teacher 360")
