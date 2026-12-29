from pathlib import Path
import re
from playwright.sync_api import sync_playwright, expect

html=Path("index.html").read_text(encoding="utf-8")
assert '<meta name="tamkeen-observatory-release" content="1.1.0">' in html
assert "تمكين 360 — المرصد المدرسي" in html
if "function renderAdminHome1592(" in html:
    assert "V16.9.26" in html and 'teacher360-live-v3.js?v=16.9.26' in html
else:
    assert "الإصدار 4.1.45" in html and "obs.overviewHeading(grid)" in html
module=re.search(r'<script id="tamkeen-observatory-v1">([\s\S]*?)</script>',html).group(1)
def between(start,end):
    a=html.index(start)
    return html[a:html.index(end,a)]

prelude="""const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}; const $=id=>document.getElementById(id);
window.calls=[];function page(...a){calls.push(a)};function action(parent,label,fn){const b=el('button',label);b.type='button';b.onclick=fn;parent.append(b);return b}function button(label,fn){const b=el('button',label);b.type='button';b.onclick=fn;return b}"""

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    page=browser.new_page(viewport={"width":1280,"height":900})
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.set_content('<html lang="ar" dir="rtl"><head></head><body><div id="globalHomeBar"><div id="t360-live-notice-v2" data-obs-state="ready" data-obs-pending="2" data-obs-report="0"></div></div><main id="content"></main></body></html>')
    page.add_script_tag(content=prelude)
    page.add_script_tag(content=module)
    if "function renderAdminHome1592(" in html:
        page.add_script_tag(content=between("const t360LiveDailyV2=","function t360UnifiedNavV2("))
        page.add_script_tag(content=between("function renderAdminHome1592(","async function homePerformance1595("))
        page.evaluate("""()=>{
          const r=$('content');r.innerHTML='<div class="grid"><div class="tile"><p>المعلمون النشطون</p><div class="number">45</div></div></div>';
          renderAdminHome1592(1);r.insertAdjacentHTML('beforeend','<div class="grid metrics"><div>سجلات فعلية</div></div>');
          window.oldServices=[...r.querySelectorAll('.t360DailyCardV2,.leadItem1594')];
          TamkeenObservatoryV1.boys(r,t360LiveOpenV2);
        }""")
        assert page.evaluate("oldServices.every(x=>x.isConnected)") 
        assert page.evaluate("oldServices.length") == page.locator(".obs360-list > button,.obs360-list > .leadPending1594").count()
        expect(page.locator(".obs360-alert strong").nth(0)).to_have_text("2")
        expect(page.locator(".obs360-alert strong").nth(1)).to_have_text("0")
        page.evaluate("""()=>{const n=$('t360-live-notice-v2');n.dataset.obsState='error';delete n.dataset.obsPending;delete n.dataset.obsReport}""")
        expect(page.locator(".obs360-alert strong").nth(0)).to_have_text("غير متاح")
        page.get_by_role("button",name="طلبات الغياب والاستئذان المعلقة",exact=False).click()
        assert page.evaluate("calls.at(-1)[1].service")=="absence"
    else:
        page.add_script_tag(content=between("const tsQodratGroups=","function tsQodratLeadHero("))
        page.add_script_tag(content=between("function tsSchoolLeadershipGroups432(","/* V3.0"))
        page.add_script_tag(content=between("function tsIsInactive30(","function tsQodratDayName("))
        page.evaluate("""()=>{
           const r=$('content');
           const entries=[];for(const g of tsQodratGroups)for(const [icon,label,aliases] of g.items){const name=aliases[0];if(!entries.some(x=>x.name===name))entries.push({name,open:()=>calls.push(name),native:true});}
           entries.push({name:'خدمة إضافية خاصة',open:()=>calls.push('extra'),native:true});
           entries.push({name:'خدمة غير مفعلة',open:()=>calls.push('bad'),native:false,disabled:true,status:'غير مفعلة'});
           entries.push({name:'شاهد مرتبط خارجيًا',open:()=>calls.push('linked'),native:false,status:'جارٍ التحقق',onState:s=>window.linkState=s});
           window.entryCount=entries.length;
           tsQodratLeadGroups(r,entries,{admin:true,girls:true,observatory:true});
        }""")
        assert page.locator(".obs360-list > button").count()==page.evaluate("entryCount")
        assert page.locator(".obs360-inactive button").count()==2
        page.evaluate("linkState.textContent='رابط المدرسة'")
        expect(page.locator(".obs360-inactive button")).to_have_count(1)
        page.evaluate("linkState.textContent='تعذر التحقق'")
        expect(page.locator(".obs360-inactive button")).to_have_count(2)
        page.evaluate("""()=>{
           const t=el('div');document.body.append(t);tsQodratLeadGroups(t,[{name:'جدولي الدراسي',open:()=>{},native:true}],{admin:false});
           window.teacherRoot=t;
        }""")
        assert page.evaluate("teacherRoot.querySelectorAll('.qteacher-groups').length===1 && !teacherRoot.querySelector('.obs360-groups')")
    if "function renderAdminHome1592(" not in html:
        page.evaluate("""()=>{const r=$('content'),g=el('div');g.className='qlead-metrics';r.prepend(g);TamkeenObservatoryV1.overviewHeading(g);TamkeenObservatoryV1.overviewHeading(g)}""")
    expect(page.get_by_role("heading",name="المؤشرات والتنبيهات والأعمال اليومية",exact=True)).to_have_count(1)
    expect(page.locator(".obs360-domain")).to_have_count(6)
    expect(page.locator(".obs360-domain[open]")).to_have_count(1)
    search=page.get_by_role("searchbox",name="بحث في خدمات المرصد")
    search.fill("السلوك الوظيفي")
    service=page.locator(".obs360-list button").filter(has_text="السلوك الوظيفي")
    expect(service).to_be_visible()
    expect(page.locator('.obs360-domain[data-domain="commitment"]')).to_be_visible()
    service.click()
    assert page.evaluate("calls.length")>0
    search.fill("خدمة غير موجودة بالمرة")
    expect(page.get_by_text("لا توجد خدمات مطابقة.",exact=True)).to_be_visible()
    search.fill("")
    expect(page.locator(".obs360-domain[open]")).to_have_count(1)
    page.set_viewport_size({"width":375,"height":800})
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2"), "mobile horizontal overflow"
    assert not errors, errors
    browser.close()
print("Tamkeen observatory regression passed")