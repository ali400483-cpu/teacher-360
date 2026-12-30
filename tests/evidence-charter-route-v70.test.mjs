import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const source=html.match(/function t360EvidenceCharterDeepLinkV70\(member,search\)\{([\s\S]*?)\n\}/)?.[1];
assert.ok(source,'route guard is present');
const allows=new Function('member','search',source);
const valid='?school=ibn-roshd-jazan&open=ethics';
const admin={user_id:'synthetic-admin',role:'admin',is_active:true,must_change_password:false};
const teacher={...admin,role:'teacher'};

test('authorized admin and teacher can request existing charter route',()=>{assert.equal(allows(admin,valid),true);assert.equal(allows(teacher,valid),true);});
test('no route for anonymous, inactive, password-change or other roles',()=>{for(const user of [null,{}, {...admin,user_id:''},{...admin,is_active:false},{...admin,must_change_password:true},{...admin,role:'supervisor'},{...admin,role:'staff'}])assert.equal(allows(user,valid),false);});
test('does not accept wrong school, duplicate parameters or arbitrary destinations',()=>{for(const q of ['', '?open=ethics','?school=qodrat-national&open=ethics','?school=ibn-roshd-jazan&open=library','?school=ibn-roshd-jazan&open=ethics&open=library','?school=ibn-roshd-jazan&school=qodrat-national&open=ethics','?school=ibn-roshd-jazan&open=https%3A%2F%2Fexample.com'])assert.equal(allows(admin,q),false,q);});
test('existing profile and page authorization and library path remain',()=>{assert.match(html,/member=await profile\(\);[^;]*;if\(member.must_change_password\)\{changeForm\(\);return\}showProfile\(\)/);assert.ok(html.includes("if(p==='ethicsV1'){if(!member||member.must_change_password||!['teacher','admin'].includes(member.role))return;"));assert.ok(html.includes("if(t360EvidenceCharterDeepLinkV70(member,location.search))"));assert.ok(html.includes("page('ethicsV1');return}if(!member.must_change_password"));assert.ok(html.includes("new URLSearchParams(location.search).get('open')==='library'"));});
