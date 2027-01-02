const {chromium}=require("playwright");const assert=require("node:assert/strict");const fs=require("node:fs");
// Read the school routing identifier already present in the tested source; every returned record is synthetic.
const noticeSource=fs.readFileSync("teacher360-live-v3.js","utf8").split("function mountNotice(")[1];
const school=noticeSource.match(/source_school_id==="([0-9a-f-]+)"&&x\.can_view/)[1];
const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Riyadh"}).format(new Date());
const tomorrow=new Date(today+"T12:00:00Z");tomorrow.setUTCDate(tomorrow.getUTCDate()+1);const future=tomorrow.toISOString().slice(0,10);
const prev=new Date(today+"T12:00:00Z");prev.setUTCDate(prev.getUTCDate()-1);const yesterday=prev.toISOString().slice(0,10);
const id="synthetic-duty";
(async()=>{
 const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
 for(const width of [1180,390]){
  const name=String(width);
  const page=await browser.newPage({viewport:{width,height:850}});page.on("dialog",d=>d.accept());await page.route("**/*", route=>route.abort());let errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.setContent('<html dir="rtl"><body><main id="root"></main><div id="notice"></div></body></html>');
  await page.addScriptTag({path:'teacher360-live-v3.js'});
  await page.evaluate(({school,today,future,yesterday,id})=>{
   window.state={role:"teacher",items:[],calls:[],submitted:false,opened:false,reportDate:today,failSave:false,noticeDate:null};
   const st=window.state;
   window.db={auth:{getSession:async()=>({data:{session:{access_token:"test",user:{id:"synthetic"}}},error:null})}};
   window.fetch=async(url,opt)=>{
    const service=url.split('/').pop(),b=JSON.parse(opt.body);st.calls.push([service,b.action,b.payload||{},b.date]);
    if(service==="bridge")return Response.json({authenticated:true,authorization_ready:true,schools:[{source_school_id:school,can_view:true,can_edit:st.role==="school_admin",role:st.role}]});
    if(service==="operations"){
      st.noticeDate=b.date;
      return Response.json({ok:true,source_school_id:school,data:b.action==="supervision_day"?{duties:[{date:today,status:"assigned",acknowledged_at:"test"},{date:future,status:"assigned"},{date:yesterday,status:"assigned"}]}:{date:today,assignments:[{status:"approved"},{status:"cancelled"}],due_notifications:[{date:yesterday}]}})
    }
    if(service!=="field-report")throw Error("unexpected service");
    const p=b.payload||{};
    const duty={assignment_id:id,duty_date:p.date||st.reportDate,teacher_name:"معلم اختبار",location_name:"ساحة الاختبار",notes:"تكليف افتراضي",status:st.submitted?"completed":"assigned",report_id:st.opened?id:null,report_status:st.opened?(st.submitted?"submitted":"draft"):null};
    let result;
    switch(b.action){
     case "day": result=[duty];break;
     case "open":st.opened=true;result=id;break;
     case "read":result={status:st.submitted?"submitted":"draft",editable:!st.submitted&&st.role==="teacher",items:st.items};break;
     case "save":if(st.failSave)return Response.json({error:"CONNECTION_FAILED"},{status:503});st.items=[...st.items.filter(x=>x.key!==p.key),p];result="saved";break;
     case "submit":st.submitted=true;result=true;break;
     case "summary":result={assignments:1,submitted:st.submitted?1:0,drafts:st.opened&&!st.submitted?1:0,completion_pct:st.submitted?100:0,indicators:st.submitted?st.items.map(x=>({indicator_key:x.key,good: +(x.rating==="good"),fair:+(x.rating==="fair"),poor:+(x.rating==="poor")})):[],staff_reports:[{author_name:"إداري اختبار",items:[{key:"clean_classrooms",rating:"poor",priority:"normal",observation:"ملاحظة إدارية"}]}]};break;
     case "alerts":result=[];break;
     default:throw Error("unexpected "+b.action);
    }
    return Response.json({ok:true,source_school_id:school,data:result});
   };
   window.mount=(role)=>{st.role=role;document.querySelector("#root").replaceChildren();T360Live.mount(document.querySelector("#root"),db,{initialService:"report"});};
   mount("teacher");
  },{school,today,future,yesterday,id});
  await page.getByRole("button",{name:"فتح التقرير",exact:true}).click();
  await page.locator(".fr-editor-grid select").first().selectOption("good");
  await page.locator(".fr-editor-grid textarea").first().fill("ملاحظة المعلم");
  await page.getByRole("button",{name:"حفظ وإرسال التقرير",exact:true}).click();
  await page.getByText("تم إرسال التقرير إلى الإدارة بنجاح.",{exact:true}).waitFor();
  let state=await page.evaluate(()=>window.state);assert.equal(state.items.length,1);assert.equal(state.submitted,true);assert.equal(state.items[0].observation,"ملاحظة المعلم");assert.deepEqual(state.calls.filter(x=>x[0]==="field-report").slice(-3).map(x=>x[1]),["save","submit","day"]);
  await page.evaluate(()=>window.mount("school_admin"));
  await page.getByText("تقارير المعلمين المرسلة",{exact:true}).waitFor();assert.equal(await page.locator(".fr-metric").filter({hasText:"تقارير المعلمين المرسلة"}).locator("strong").innerText(),"1");
  assert.equal(await page.locator(".fr-metric").filter({hasText:"التقارير الإدارية المرسلة"}).locator("strong").innerText(),"1");
  await page.getByText("إداري اختبار",{exact:true}).click();await page.getByText("ملاحظة إدارية",{exact:true}).waitFor();
  assert.equal(await page.locator(".fr-item").filter({has:page.locator(".fr-line strong").getByText("نظافة الصفوف",{exact:true})}).filter({hasText:"50% جيد"}).count(),1);
  await page.getByRole("button",{name:"عرض التقرير",exact:true}).click();await page.getByText("ملاحظة المعلم",{exact:true}).waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"manager layout overflow "+width);
  // Simulate teacher with future date; preview must never call save, open or submit on school API.
  await page.evaluate(()=>{Object.assign(window.state,{items:[],opened:false,submitted:false,calls:[]});window.mount("teacher");});
  await page.locator(".tlField05 input[type=date]").fill(future);
  await page.getByRole("button",{name:"معاينة التقرير (تجريبي)",exact:true}).click();
  await page.getByRole("button",{name:"فتح التقرير",exact:true}).last().click();
  await page.locator(".fr-editor-grid select").first().selectOption("good");
  await page.getByRole("button",{name:"إرسال التقرير التجريبي",exact:true}).click();
  await page.getByText("تم إرسال التقرير التجريبي. افتح نتائج الإدارة التجريبية.",{exact:true}).waitFor();
  await page.getByRole("button",{name:"نتائج الإدارة التجريبية",exact:true}).click();
  await page.getByText("تقارير المعلمين المرسلة",{exact:true}).waitFor();
  assert.equal(await page.locator(".fr-metric").filter({hasText:"تقارير المعلمين المرسلة"}).locator("strong").innerText(),"1");
  state=await page.evaluate(()=>window.state);assert.equal(state.calls.filter(x=>["open","save","submit"].includes(x[1])).length,0);
  // Failed save must not mark submitted.
  await page.evaluate(()=>{Object.assign(window.state,{items:[],opened:false,submitted:false,failSave:true,calls:[]});window.mount("teacher");});
  await page.getByRole("button",{name:"فتح التقرير",exact:true}).click();await page.locator(".fr-editor-grid select").first().selectOption("good");
  await page.getByRole("button",{name:"حفظ وإرسال التقرير",exact:true}).click();await page.getByText("تعذر الاتصال بالخدمة.",{exact:true}).waitFor();
  state=await page.evaluate(()=>window.state);assert.equal(state.submitted,false);assert.equal(state.calls.filter(x=>x[1]==="submit").length,0);
  
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"teacher layout overflow "+width);
  // Personal daily notices: only today's approved coverage and today's duties (even acknowledged).
  await page.evaluate(()=>{window.T360Live.mountNotice(document.querySelector("#notice"),db,{ownerId:"synthetic",isCurrent:()=>true,onOpen:()=>{}});});
  await page.getByRole("button",{name:"🔔 تنبيهات LIVE (2)",exact:true}).click({timeout:8000}).catch(async e=>{console.error("Notice fixture state",await page.locator("#notice").innerText(),await page.evaluate(()=>window.state.calls.slice(-4)));throw e;});
  await page.getByRole("button",{name:"تأمين الحصص اليوم — 1",exact:true}).waitFor();
  await page.getByRole("button",{name:"الإشراف اليومي — 1",exact:true}).waitFor();
  assert.equal(await page.evaluate(()=>window.state.noticeDate),today);
  assert.deepEqual(errors,[]);console.log("PASS",name,"submission, admin staff+teacher, future demo isolation, failed save, responsive layout, today's notices");await page.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
