import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const css=fs.readFileSync(new URL('../teacher-home-v16922.css',import.meta.url),'utf8');
const embedded=html.match(/<style id="teacher-home-v16922-inline">([\s\S]*?)<\/style>/)?.[1];
assert.equal(embedded?.trim(),css.trim(),'production HTML contains the complete CSS so custom domains need no asset routing');
assert.ok(!html.includes('href="teacher-home-v16922.css?v=1"'));
const style=(id)=>html.match(new RegExp('<style id="'+id+'">[\\s\\S]*?<\\/style>'))[0];
const base=html.match(/<style>[\s\S]*?<\/style>/)[0];
const groupFn=html.match(/function t360TeacherHome1697\([\s\S]*?\n}\n/)[0];
const daily=html.match(/const t360LiveDailyV2=[\s\S]*?\nfunction t360UnifiedNavV2/)[0].replace(/\nfunction t360UnifiedNavV2$/,'');
assert.ok(groupFn.includes('container.append(node)'),'existing tile nodes are reused');
assert.ok(html.includes("if(charterStatus)window.TamkeenCharterV1.homeNotice($('content'),charterStatus,()=>page('ethicsV1'));if(member.role==='teacher')t360DailyBarV2"));
const names=['اجتاز الذكي','جدولي الدراسي','توزيع المنهج','تحضير الدروس','الخطة الأسبوعية','الاختبارات الذكية','المكتبة التعليمية','الوسائل التعليمية التفاعلية الذكية','متابعة تفعيل الحصص التفاعلية','المعلم الداعم','متابعة الغياب','السلوك الوظيفي','التكاليف','التقويم التربوي','نتائج التقويم والتطوير المهني','ملف الإنجاز','المبادرات والمشاركات','الخطة التشغيلية','منصة اجتاز','Pioneer – المنصة التعليمية','نظام نور','الأنشطة المدرسية','المكتبة الرقمية','المسابقات المشرف عليها'];
const pendingNames=['الواجبات والمهام الأدائية','متابعة أعمال الطلاب','متابعة تنفيذ المنهج','تفعيل المنصة التعليمية','الأداء المهني ومؤشرات الأداء والزيارات','التطوير المهني','التقارير'];
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:950}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.setContent('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'+base+style('teacher-home-v1697')+style('ibn-roshd-unified-v16912')+'<style>'+css+'</style></head><body><div id="app" class="layout"><aside><h2>تمكين</h2></aside><main><div class="hero"><h1>لوحتي التعليمية</h1></div><div id="content"></div></main></div></body></html>');
 await page.evaluate(({groupFn,daily,names,pendingNames})=>{
  window.actions=[];
  window.el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
  window.page=(key,ctx)=>window.actions.push([key,ctx]);
  const g=document.getElementById('content'),hero=el('section',undefined,'personal teacherHero1697'),d=el('div');hero.append(d);d.append(el('span','حساب المعلم','teacher-role1697'),el('h2','أهلاً بك، معلم الاختبار'),el('p','مدارس ابن رشد ثنائية اللغة – جازان','teacherWelcome'),el('p','القسم: العلوم | معلم'));g.append(hero); const n=el('div','تنبيه: استكمال ميثاق التعليم مطلوب','notice');n.setAttribute('role','status');g.append(n);
  const make=(name,pending=false)=>{const t=el('div',undefined,'tile');t.dataset.originalName=name;t.append(el('h3',name));if(pending){t.append(el('p','قيد التجهيز'));return t;}const b=el('button',name==='تحضير الدروس'?'توليد تطبيق درس جديد':'فتح الخدمة');b.onclick=()=>window.actions.push(name);t.append(b);if(['تحضير الدروس','توزيع المنهج'].includes(name)){const b2=el('button',name==='تحضير الدروس'?'فتح التحضير':'إجراء ثانٍ');b2.onclick=()=>window.actions.push(name+':2');t.append(b2);}if(name==='ملف الإنجاز'){const a=el('a','فتح الملف');a.href='#portfolio';t.append(a);}if(name==='التكاليف')t.append(el('p','بانتظار التوقيع: 2'));return t;};
  const active=el('div'),pending=el('div');active.append(...names.map(n=>make(n)));pending.append(...pendingNames.map(n=>make(n,true)));
  window.originalTiles=[...active.children,...pending.children];
  new Function(daily+';t360DailyBarV2(document.getElementById("content"),false);')();
  new Function('root','active','pending',groupFn+';t360TeacherHome1697(root,active,pending);')(g,active,pending);
 },{groupFn,daily,names,pendingNames});
 for(const width of [1440,1024,768,390,320]){
   await page.setViewportSize({width,height:950});
   const layout=await page.evaluate(()=>{
    const rect=x=>x.getBoundingClientRect();
    const root=document.getElementById('content');const groups=[...root.querySelectorAll('.th-group1697:not([hidden])')];
    const cards=[...root.querySelectorAll('.th-group1697 .th-service1697:not([hidden])')];
    const first=groups[0].querySelector('.th-list1697');const cols=getComputedStyle(first).gridTemplateColumns.split(' ').length;
    const ordered=groups.every((g,i)=>i===0||rect(g).top>=rect(groups[i-1]).bottom-1);
    const inside=[...cards,...root.querySelectorAll('.t360DailyCardV2,.th-corner16924 input,.th-corner16924 select,.th-corner16924 button')].every(c=>rect(c).left>=rect(root).left-1&&rect(c).right<=rect(root).right+1);
    const tap=[...root.querySelectorAll('.th-group1697 button,.t360DailyCardV2,.th-corner16924 input,.th-corner16924 select,.th-corner16924 button')].filter(x=>x.getClientRects().length).every(x=>rect(x).height>=43);
    return {cols,ordered,inside,tap,scroll:document.documentElement.scrollWidth,view:innerWidth,count:cards.length,rootWidth:rect(root).width,oldNodes:window.originalTiles.every(n=>n.isConnected)};
   });
   assert.equal(layout.count,names.length);assert.ok(layout.oldNodes);assert.ok(layout.ordered);assert.ok(layout.inside,JSON.stringify(layout));assert.ok(layout.tap);assert.ok(layout.scroll<=layout.view+1,JSON.stringify(layout));
   if(width===1440)assert.ok(layout.cols===3&&layout.rootWidth<=1320);
   if(width<=390)assert.equal(layout.cols,1);
   console.log('PASS viewport',width,JSON.stringify(layout));
 }
 await page.setViewportSize({width:1440,height:950});
 assert.equal(await page.locator('.th-group1697 .th-serviceicon16923[aria-hidden="true"] svg').count(),names.length);
 assert.equal(await page.locator('.th-daily16924 .t360DailyIconV2 svg').count(),5);
 assert.equal(await page.locator('.th-group1697 .th-groupicon1697 svg').count(),4);
 assert.equal(await page.getByRole('heading',{name:'خدماتي',exact:true}).count(),0);
 assert.equal(await page.locator('.teacherHero1697 .th-corner16924 input[type=search]').count(),1);
 assert.equal(await page.locator('.teacherHome1697 .th-controls1697').count(),0);
 assert.equal(await page.locator('.th-group1697 .th-service1697[data-th-priority="true"]').count(),5);
 const prepare=page.locator('.th-service1697[data-original-name="تحضير الدروس"]');
 assert.deepEqual(await prepare.locator('button').allTextContents(),['فتح التحضير','توليد تطبيق درس جديد']);
 await prepare.getByRole('button',{name:'فتح التحضير',exact:true}).click();
 await prepare.getByRole('button',{name:'توليد تطبيق درس جديد',exact:true}).click();
 assert.ok((await page.evaluate(()=>window.actions)).includes('تحضير الدروس:2'));
 assert.ok((await page.evaluate(()=>window.actions)).includes('تحضير الدروس'));
 const students=await page.locator('.th-group1697[data-th-group="students"] .th-list1697').evaluate(x=>({columns:getComputedStyle(x).gridTemplateColumns.split(' ').filter(v=>parseFloat(v)>0).length,width:x.clientWidth,cardWidths:[...x.children].map(c=>c.getBoundingClientRect().width)}));
 assert.equal(students.columns,2);assert.ok(students.cardWidths.every(w=>w>students.width*.4));
 const search=page.getByRole('searchbox',{name:'البحث في خدمات المعلم'});
 await search.fill('المعلم الداعم');assert.equal(await page.locator('.th-service1697:visible').count(),1);
 await search.fill('المكتبة التعليمية');assert.equal(await page.locator('.th-service1697:visible').count(),1);
 await page.locator('.th-service1697:visible button').click();assert.ok((await page.evaluate(()=>window.actions)).includes('المكتبة التعليمية'));
 await page.getByRole('button',{name:'مسح الفلاتر'}).click();assert.equal(await page.locator('.th-group1697 .th-service1697:visible').count(),names.length);
 await page.getByRole('combobox',{name:'اختيار مجموعة الخدمات'}).selectOption('professional');assert.equal(await page.locator('.th-group1697:visible').count(),1);
 await page.getByRole('button',{name:'مسح الفلاتر'}).click();
 for(const [i,key] of ['weekly','supervision','report','waiting','absence'].entries()){await page.locator('.th-daily16924 .t360DailyCardV2').nth(i).click();assert.ok((await page.evaluate(()=>window.actions)).some(a=>Array.isArray(a)&&a[0]==='tamkeenLive'&&a[1].service===key));}
 await page.getByRole('combobox',{name:'اختيار مجموعة الخدمات'}).selectOption('pending');assert.equal(await page.locator('.th-pending1697 .th-service1697:visible').count(),pendingNames.length);
 assert.deepEqual(errors,[]);
 // Existing admin daily bar remains unmodified when teacher home is absent.
 await page.evaluate(({daily})=>{const root=document.getElementById('content');root.replaceChildren();new Function(daily+';t360DailyBarV2(document.getElementById("content"),true);')();},{daily});
 assert.equal(await page.locator('.t360DailyCardV2').count(),6);
 assert.equal(await page.locator('.t360DailyGridV2').evaluate(x=>getComputedStyle(x).gridTemplateColumns.split(' ').length),6);
 console.log('PASS existing click handlers, daily routes, filters, pending services and admin isolation');
}finally{await browser.close()}
