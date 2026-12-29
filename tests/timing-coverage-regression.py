from pathlib import Path
from playwright.sync_api import sync_playwright, expect

source = Path("index.html").read_text(encoding="utf-8")
if "async function tsOpsPanel27(" not in source:
    source=Path("teacher360-live-v3.js").read_text(encoding="utf-8")
def extract(name):
    a=source.index("async function "+name+"(")
    b=source.index("\n}\n",a)+2
    return source[a:b]
fixture="""const el=(tag,label)=>{const e=document.createElement(tag);if(label!==undefined)e.textContent=label;return e};
const button=(label,fn)=>{const b=el('button',label);b.type='button';b.addEventListener('click',fn);return b};
const today='2026-12-29';const nextSchoolDate=()=>today;
const db={auth:{getSession:async()=>({data:{session:{access_token:'synthetic-only'}}})}};
window.profiles=[];window.calls=[];window.failSave=false;window.role='admin';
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
   data={date:q.date,staff_id:q.staff_id,timing_ready:ready,workload_ready:true,lessons:[
     {period_no:1,subject:'رياضيات',classrooms:['فصل تجريبي'],lesson_start:'07:00',lesson_end:'07:40',affected:true,elapsed:true,candidates:[]},
     {period_no:4,subject:'رياضيات',classrooms:['فصل تجريبي'],lesson_start:'09:25',lesson_end:'10:05',affected:true,elapsed:false,candidates:[{staff_id:'backup1',teacher:'بديل متاح تجريبي',exact_subject_match:true,department_match:true,weekly_lessons:20,daily_lessons:3,daily_cover:0,substitution_count:1,coverage_type:'teaching'}]}
   ]};
  }else{
  if(q.action!=='day')throw Error('No real cover actions permitted in this regression');
  const date=q.date||today;data={today,date,role,term:{start_date:'2026-08-01',end_date:'2027-01-16'},instruction_day:true,timing_ready:profiles.some(x=>x.effective_from<=date),teachers:[{id:'t1',name:'معلم تجريبي'}],requests:[],assignments:[],pending_dates:[],assignment_dates:[]};
  }
 }
 return {ok:true,json:async()=>({ok:true,source_school_id:'school-test',data})};
};
window.start=async()=>{const root=document.getElementById('content');root.replaceChildren();await tsOpsPanel27(root,'school-test','مدرسة تجريبية','boys','waiting')};"""
slots=[("07:00","07:40"),("07:40","08:20"),("08:20","09:00"),("09:25","10:05"),("10:05","10:55"),("10:55","11:35"),("11:35","12:05"),("12:05","12:45")]
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    page=browser.new_page(viewport={"width":1000,"height":900})
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.set_content('<html dir="rtl" lang="ar"><head><style>.tsbell27-time-row{display:grid;grid-template-columns:45px minmax(0,1fr) minmax(0,1fr);gap:8px}.tsbell27-time-row input{width:100%;min-width:0}</style></head><body><main id="content"></main></body></html>')
    page.add_script_tag(content=fixture)
    page.add_script_tag(content=extract("tsBellSettings27"))
    page.add_script_tag(content=extract("tsOpsPanel27"))
    page.evaluate("start()")
    direct=page.get_by_role("button",name="تأمين الحصص مباشرة",exact=True)
    expect(direct).to_be_disabled()
    page.locator(".tsops27-fields select").nth(0).select_option("t1")
    page.locator(".tsops27 textarea").fill("ملاحظة تجريبية")
    page.get_by_text("إعداد توقيت الحصص",exact=True).click()
    save=page.get_by_role("button",name="حفظ توقيت الحصص",exact=True)
    expect(save).to_be_disabled()
    def fill_slots(values):
        for n,(a,b) in enumerate(values,1):
            page.get_by_label(f"بداية الحصة {n}",exact=True).fill(a)
            page.get_by_label(f"نهاية الحصة {n}",exact=True).fill(b)
    errorslots=slots[:6]+[("11:35","00:05"),("00:05","00:45")]
    fill_slots(errorslots)
    expect(page.locator(".bell-v1-summary")).to_contain_text("3 ملاحظة")
    for label in ["نهاية الحصة 7","بداية الحصة 8","نهاية الحصة 8"]:
        field=page.get_by_label(label,exact=True)
        expect(field).to_have_attribute("aria-invalid","true")
        expect(field.locator("..").locator(".bell-v1-error")).to_contain_text("الظهر")
    expect(save).to_be_disabled()
    assert page.evaluate("calls.filter(x=>x.action==='save').length") == 0
    page.get_by_label("نهاية الحصة 7",exact=True).fill("12:05")
    page.get_by_label("بداية الحصة 8",exact=True).fill("12:05")
    page.get_by_label("نهاية الحصة 8",exact=True).fill("12:45")
    expect(page.locator(".bell-v1-summary")).to_contain_text("8 حصص مكتملة دون تداخل")
    expect(save).to_be_enabled()
    page.evaluate("failSave=true")
    save.click()
    expect(page.locator(".bell-v1-status")).to_contain_text("تعذر حفظ التوقيت")
    expect(direct).to_be_disabled()
    expect(page.get_by_label("نهاية الحصة 8",exact=True)).to_have_value("12:45")
    page.evaluate("failSave=false")
    save.click()
    expect(direct).to_be_enabled()
    expect(page.get_by_text("بديل متاح تجريبي",exact=True)).to_be_visible()
    expect(page.get_by_text("حصة منتهية — لا تُسند بأثر رجعي",exact=True)).to_be_visible()
    assert page.evaluate("calls.some(x=>x.action==='cover_plan')")
    expect(page.locator(".tsops27-fields select").nth(0)).to_have_value("t1")
    expect(page.locator(".tsops27 textarea")).to_have_value("ملاحظة تجريبية")
    assert page.evaluate("profiles[0].slots[7].end_time")=="12:45"
    assert page.evaluate("calls.filter(x=>x.action==='direct_cover').length")==0
    page.locator(".tsops27-fields select").nth(1).select_option("permission")
    expect(direct).to_be_disabled()
    page.locator(".tsops27-fields input[type=time]").nth(0).fill("09:00")
    page.locator(".tsops27-fields input[type=time]").nth(1).fill("08:00")
    expect(direct).to_be_disabled()
    page.locator(".tsops27-fields input[type=time]").nth(1).fill("10:00")
    expect(direct).to_be_enabled()
    page.get_by_label("تاريخ الطلبات وتكليفات الانتظار").fill("2026-12-28")
    expect(page.get_by_text("لا يمكن التأمين المباشر بأثر رجعي.",exact=False)).to_be_visible()
    expect(direct).to_have_count(0)
    # Saving a future profile must NOT unlock today.
    page.evaluate("profiles=[];calls=[];start()")
    expect(direct).to_be_disabled()
    page.locator(".tsops27-fields select").nth(0).select_option("t1")
    page.get_by_text("إعداد توقيت الحصص",exact=True).click()
    expect(save).to_be_disabled()
    page.locator(".tsbell27 input[type=date]").fill("2026-12-30")
    fill_slots(slots)
    expect(save).to_be_enabled()
    page.set_viewport_size({"width":375,"height":800})
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2")
    save.click()
    expect(page.get_by_text("تم حفظ التوقيت ابتداءً من 2026-12-30",exact=False)).to_be_visible()
    expect(direct).to_be_disabled()
    expect(page.locator(".tsops27-fields select").nth(0)).to_have_value("t1")
    assert page.evaluate("calls.some(x=>x.action==='direct_cover')") is False
    page.get_by_label("تاريخ الطلبات وتكليفات الانتظار").fill("2026-12-30")
    expect(page.get_by_text("توقيت الحصص معتمد للتاريخ 2026-12-30.",exact=True)).to_be_visible()
    page.locator(".tsops27-fields select").nth(0).select_option("t1")
    expect(direct).to_be_enabled()
    # Existing teacher workflow must stay outside administrative direct coverage.
    page.evaluate("role='teacher';start()")
    expect(page.get_by_role("button",name="إرسال الطلب",exact=True)).to_be_visible()
    expect(direct).to_have_count(0)
    assert not errors,errors
    browser.close()
print("Inline timing and coverage readiness regression passed")
