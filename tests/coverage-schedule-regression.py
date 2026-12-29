from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os
html=Path("index.html").read_text(encoding="utf-8")
source=html if "async function tsOpsPanel27(" in html else Path("teacher360-live-v3.js").read_text(encoding="utf-8")
def extract(name):
 a=source.index("async function "+name+"(")
 b=source.index("\n}\n",a)+2
 return source[a:b]
helper=source[source.index("function tlCoverToday("):source.index("async function tsLiveIdentityTest(")]
fixture="""const el=(tag,label)=>{const e=document.createElement(tag);if(label!==undefined)e.textContent=label;return e};
const button=(label,fn)=>{const b=el('button',label);b.type='button';b.addEventListener('click',fn);return b};
const nextSchoolDate=()=>tlCoverToday();
const db={auth:{getSession:async()=>({data:{session:{access_token:'synthetic-only',user:{id:'synthetic-user'}}}})}};
let role='admin',signed=false,assigned=true;const calls=[];
function day(date){const date5=tlCoverWeek()[2];return {role,date,today:tlCoverToday(),term:{start_date:'2020-01-01',end_date:'2099-12-31'},instruction_day:true,timing_ready:true,coverage_signing_ready:true,coverage_signatures:signed?{'cover-test':'2026-12-29T10:00:00Z'}:{},teachers:[{id:'teacher',name:'معلم غائب تجريبي'}],requests:[],pending_dates:[],assignment_dates:assigned?[{date:date5,count:1}]:[],due_notifications:[],assignments:role==='teacher'&&assigned&&date===date5?[{id:'cover-test',lesson_date:date,period_no:5,status:'approved',snapshot:{subject:'لغتي',classrooms:['خامس ب'],teacher:'معلم غائب تجريبي'},coverage_type:'teaching'},{id:'cancelled',lesson_date:date,period_no:6,status:'cancelled',snapshot:{subject:'علوم',classrooms:['خامس ج']}}]:[]};}
window.fetch=async(url,options)=>{const q=JSON.parse(options.body);calls.push(q);
 let data;
 if(url.includes('bridge')){if(q.action==='check')return {ok:true,json:async()=>({authenticated:true,schools:[{source_school_id:'school-test',school_id:'live-school',role:'teacher',can_view:true,can_edit:false}]})};
 if(q.action==='list_timetables')return {ok:true,json:async()=>({timetables:[{version_id:'current',status:'published',title:'جدول منشور',total_sessions:1}]})};
 if(q.action==='get_timetable')return {ok:true,json:async()=>({role:'teacher',can_edit:false,sessions:[{staff_id:'teacher',teacher_name:'معلم تجريبي',day_no:3,period_no:4,subject_name:'رياضيات',classroom_names:'خامس أ',session_id:'own'}],conflicts:[]})};}
 if(q.action==='day')data=day(q.date||tlCoverToday());
 else if(q.action==='cover_plan')data={date:q.date,staff_id:q.staff_id,timing_ready:true,workload_ready:true,selection_ready:true,lessons:[{session_id:'l1',period_no:4,subject:'لغتي',classrooms:['خامس ب'],affected:true,elapsed:false,candidates:[{staff_id:'backup',teacher:'بديل',weekly_lessons:20,daily_lessons:3,daily_cover:0}]}]};
 else if(q.action==='sign_cover'){if(role!=='teacher'||q.assignment_id!=='cover-test')throw Error('unexpected signing');signed=true;data={signed_at:'2026-12-29T10:00:00Z'};}
 else throw Error('Unexpected action '+q.action);
 return {ok:true,json:async()=>({ok:true,source_school_id:'school-test',data})};
};
const root=()=>document.getElementById('content');
window.ops=async(expected='admin')=>{root().replaceChildren();await tsOpsPanel27(root(),'school-test','مدرسة تجريبية','boys','waiting',{expectedRole:expected,ownerId:'synthetic-user',initialDate:tlCoverWeek()[2]})};
window.schedule=async()=>{role='teacher';root().replaceChildren();await tsLiveIdentityTest(root(),'school-test','مدرسة تجريبية','','','boys')};"""
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,args=['--no-sandbox'],**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}))
 page=browser.new_page(viewport={'width':1280,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
 page.set_content('<html lang="ar" dir="rtl"><body><main id="content"></main></body></html>')
 for x in [fixture,helper,extract('tsOpsPanel27'),extract('tsLiveIdentityTest')]:page.add_script_tag(content=x)
 page.evaluate("tlCoverToday=()=> '2026-12-29';ops()")
 expect(page.get_by_role('button',name='تأمين معلم',exact=True)).to_be_visible()
 expect(page.get_by_role('button',name='عرض التأمينات',exact=True)).to_be_visible()
 expect(page.get_by_role('button',name='تأمين الحصص مباشرة',exact=True)).to_be_visible()
 page.locator('.tsops27-fields select').first.select_option('teacher')
 expect(page.locator('.tl-cover-table-v2')).to_be_visible()
 expect(page.get_by_role('button',name='تأمين الحصص مباشرة',exact=True)).to_be_enabled()
 page.get_by_role('button',name='عرض التأمينات',exact=True).click()
 expect(page.get_by_role('button',name='تأمين الحصص مباشرة',exact=True)).not_to_be_visible()
 page.get_by_role('button',name='تأمين معلم',exact=True).click()
 expect(page.get_by_role('button',name='تأمين الحصص مباشرة',exact=True)).to_be_visible()
 page.evaluate("role='teacher';ops('admin')")
 expect(page.get_by_text('لم تتطابق صلاحية الحساب مع الخدمة.')).to_be_visible()
 expect(page.get_by_role('button',name='إرسال الطلب')).to_have_count(0)
 page.evaluate("ops('teacher')")
 expect(page.get_by_role('button',name='توقيع استلام التكليف')).to_be_visible()
 assert page.evaluate("calls.filter(x=>x.action==='sign_cover').length")==0
 assert page.evaluate("async()=>{const r=await tlCoverAlertRead(db,'school-test','teacher360-live/operations','synthetic-user');return r.rows.length}")==1
 page.evaluate("schedule()")
 expect(page.locator('.tl-cover-overlay')).to_have_count(1)
 expect(page.locator('.tl-cover-overlay')).to_contain_text('لغتي')
 expect(page.locator('.tl-cover-overlay')).to_contain_text('خامس ب')
 expect(page.locator('.tl23-personal tbody tr').nth(2).locator('td').nth(4)).to_contain_text('تأمين')
 expect(page.locator('.tl23-personal tbody tr').nth(2).locator('td').nth(3)).to_contain_text('رياضيات')
 page.get_by_role('button',name='توقيع استلام التكليف').click()
 expect(page.locator('.tl-cover-overlay')).to_contain_text('تم توقيع الاستلام')
 assert page.evaluate("calls.filter(x=>x.action==='sign_cover').length")==1
 assert page.evaluate("async()=>{const r=await tlCoverAlertRead(db,'school-test','teacher360-live/operations','synthetic-user');return r.rows.length}")==0
 page.evaluate("assigned=false;schedule()")
 expect(page.locator('.tl-cover-overlay')).to_have_count(0)
 expect(page.locator('.tl23-personal')).to_contain_text('رياضيات')
 assert page.evaluate("calls.filter(x=>['move_session','direct_cover','direct_cover_selected'].includes(x.action)).length")==0
 assert not errors, errors
 browser.close()
print('Coverage role, simplified admin view, dated timetable overlay, signing and isolation regression passed')
