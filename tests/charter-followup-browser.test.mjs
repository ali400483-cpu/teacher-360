import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const html=await fs.readFile(new URL('../index.html',import.meta.url),'utf8');
const module=html.match(/<script id="tamkeen-charter-module-v1">([\s\S]*?)<\/script>/)?.[1];
assert.ok(module,'charter module exists');
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({acceptDownloads:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.clock.install();
 await page.setContent('<main id="fixture"></main>');
 await page.addScriptTag({content:module});
 await page.evaluate(async()=>{
  const read=[1,2,3,4,5,6,7,8],scores=Object.fromEntries(Array.from({length:64},(_,i)=>[String(i+1),'5']));
  window.data={role:'admin',user_id:'admin',school_id:'school-a',cycle_key:'first-cycle',cycle_title:'دورة تجريبية',people:[{id:'a',name:'أحمد مكتمل'},{id:'b',name:'سالم مسودة'},{id:'c',name:'محمد لم يبدأ'}],records:{a:{self:{read,scores,status:'submitted',acknowledged_at:'2026-12-28T00:00:00Z',submitted_at:'2026-12-28T00:00:00Z'},admin:{status:'submitted'}},b:{self:{read,answered:45,status:'draft'}}}};
  window.calls=0;window.dbMock={rpc:async()=>{window.calls++;return {data:structuredClone(window.data),error:null};}};
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async s=>{window.copied=s;}}});
  window.open=()=>({opener:null,document:{open(){},write(s){window.printMarkup=s},close(){}},focus(){},print(){window.printed=true}});
  await window.TamkeenCharterV1.mount(document.getElementById('fixture'),window.dbMock,'t360');
 });
 const rows=page.locator('tbody tr:visible');
 assert.equal(await rows.count(),3);assert.ok((await rows.nth(1).innerText()).includes('45/64'),'draft answered count visible without draft answers');
 assert.ok((await rows.nth(0).innerText()).includes('مكتمل'));
 await page.locator('#followup-status').selectOption('pending');assert.equal(await rows.count(),2);
 await page.locator('#followup-search').fill('سالم');assert.equal(await rows.count(),1);
 await page.getByRole('button',{name:'نسخ تذكير',exact:true}).click();await page.waitForFunction(()=>window.copied?.includes('45/64'));
 await page.getByRole('button',{name:'نسخ تذكير جماعي',exact:true}).click();await page.waitForFunction(()=>window.copied?.includes('الزملاء'));
 const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'تصدير Excel'}).click();const download=await downloadPromise;assert.match(download.suggestedFilename(),/\.xlsx$/);const bytes=await fs.readFile(await download.path());assert.equal(bytes.subarray(0,2).toString(),'PK');assert.ok(bytes.includes(Buffer.from('سالم مسودة')));assert.ok(!bytes.includes(Buffer.from('أحمد مكتمل')),'filtered export excludes unmatched rows');
 await page.getByRole('button',{name:'طباعة التقرير'}).click();await page.waitForFunction(()=>window.printed);assert.ok((await page.evaluate(()=>window.printMarkup)).includes('سالم مسودة'));assert.ok(!(await page.evaluate(()=>window.printMarkup)).includes('أحمد مكتمل'));
 await page.locator('#followup-search').fill('');await page.locator('#followup-status').selectOption('all');await page.getByRole('heading',{name:'تقرير متابعة استكمال ميثاق التعليم'}).click();
 assert.equal(await page.evaluate(()=>!!document.querySelector('.tamkeen-charter-v1')?.shadowRoot?.activeElement?.matches('input,textarea,select')),false);
 await page.evaluate(()=>{window.data.records.b.self.answered=46;});await page.clock.runFor(61000);await page.waitForFunction(()=>window.calls>=2);await page.getByText('46/64',{exact:true}).waitFor();
 await page.evaluate(async()=>{document.getElementById('fixture').replaceChildren();window.data={role:'teacher',user_id:'a',school_id:'school-a',cycle_key:'first-cycle',cycle_title:'دورة تجريبية',people:[{id:'a',name:'أحمد'}],records:{}};await window.TamkeenCharterV1.mount(document.getElementById('fixture'),window.dbMock,'ts',{girls:true});});
 assert.equal(await page.getByRole('button',{name:'تصدير Excel'}).count(),0);await page.getByRole('button',{name:'ملخصي'}).waitFor();assert.deepEqual(errors,[]);
 console.log('PASS: school admin progress, filters, reminder copy, real XLSX, filtered print, live refresh, teacher isolation');
}finally{await browser.close();}
