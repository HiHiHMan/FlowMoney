import { transactionStore } from "../data/store.js";

const fmt = n => new Intl.NumberFormat("th-TH",{style:"currency",currency:"THB",maximumFractionDigits:0}).format(Number(n)||0);
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const labels = {accounts:"Accounts",assets:"Assets",debts:"Debts",goals:"Savings & Goals",categories:"Categories",budgets:"Budgets",custom:"Custom Tables",business:"Business Finance"};
const icons = {accounts:"▣",assets:"◇",debts:"▤",goals:"◎",categories:"⌘",budgets:"▥",custom:"▦",business:"▧"};
let db;
let changed = false;

function loadSaved(seed){
  try { const saved=JSON.parse(localStorage.getItem("flowmoney.demo.v1")||"null"); return saved ? {...seed,...saved} : structuredClone(seed); }
  catch { return structuredClone(seed); }
}
function save(){ localStorage.setItem("flowmoney.demo.v1",JSON.stringify(db)); changed=true; const s=document.querySelector("#sync-status"); if(s) s.innerHTML="<i></i> Demo data saved"; }
function table(headers, rows, empty="No records"){
  return `<div class="table-scroll"><table class="data-table"><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.length?rows.join(""):`<tr><td class="table-empty" colspan="${headers.length}">${empty}</td></tr>`}</tbody></table></div>`;
}
function row(cells){return `<tr>${cells.map(c=>`<td>${c}</td>`).join("")}</tr>`;}
function metric(label,value,note=""){return `<article class="metric-card"><span class="metric-label">${label}</span><strong class="metric-value">${value}</strong><span class="metric-foot">${note}</span></article>`;}
function createWindow(id,title,tag,content){
  const el=document.createElement("section"); el.className="finance-window system-window"; el.dataset.window=id; el.id="window-"+id; el.hidden=true;
  el.innerHTML=`<header class="window-titlebar"><div class="window-title"><span class="window-symbol blue">${icons[id]||"◈"}</span><strong>${title}</strong><span class="window-tag">${tag}</span></div><div class="window-controls"><button data-minimize aria-label="Minimize">−</button><button data-maximize aria-label="Maximize">□</button><button data-close aria-label="Close">×</button></div></header><div class="window-content" id="content-${id}">${content}</div>`;
  document.querySelector("#workspace").append(el);
}
function actionButton(action,label){return `<button class="subtle-button" data-demo-action="${action}">${label}</button>`;}
function renderAccounts(){
 const rows=db.accounts.map(a=>row([`<strong>${esc(a.name)}</strong>`,a.type==="bank"?"ธนาคาร":a.type==="cash"?"เงินสด":"E-Wallet",a.scope==="business"?"ธุรกิจ":"ส่วนตัว",`<strong>${fmt(a.balance)}</strong>`]));
 document.querySelector("#content-accounts").innerHTML=`<div class="section-heading"><div><h2>บัญชีทั้งหมด</h2><p>แยกบัญชีส่วนตัวและบัญชีร้านค้า</p></div>${actionButton("add-account","＋ เพิ่มบัญชี")}</div><div class="metric-grid system-metrics">${metric("TOTAL ACCOUNTS",db.accounts.length+" บัญชี","ทุกช่องทาง")}${metric("PERSONAL",fmt(db.accounts.filter(a=>a.scope==="personal").reduce((s,a)=>s+a.balance,0)),"ยอดจำลอง")}${metric("BUSINESS",fmt(db.accounts.filter(a=>a.scope==="business").reduce((s,a)=>s+a.balance,0)),"ยอดจำลอง")}</div>${table(["ชื่อบัญชี","ประเภท","ขอบเขต","ยอดคงเหลือ"],rows)}`;
}
function renderAssets(){
 const total=db.assets.reduce((s,a)=>s+a.value,0);
 document.querySelector("#content-assets").innerHTML=`<div class="section-heading"><div><h2>สินทรัพย์ของคุณ</h2><p>มูลค่าทรัพย์สินและสิ่งของที่มีมูลค่า</p></div>${actionButton("add-asset","＋ เพิ่มสินทรัพย์")}</div><div class="metric-grid system-metrics">${metric("TOTAL ASSETS",fmt(total),"มูลค่าจำลอง")}${metric("PERSONAL",fmt(db.assets.filter(a=>a.scope==="personal").reduce((s,a)=>s+a.value,0)),"ส่วนตัว")}${metric("BUSINESS",fmt(db.assets.filter(a=>a.scope==="business").reduce((s,a)=>s+a.value,0)),"ธุรกิจ")}</div>${table(["รายการ","ประเภท","ขอบเขต","มูลค่าประเมิน"],db.assets.map(a=>row([esc(a.name),esc(a.type),a.scope==="business"?"ธุรกิจ":"ส่วนตัว",fmt(a.value)]))) }`;
}
function renderDebts(){
 const total=db.debts.reduce((s,d)=>s+d.remaining,0);
 document.querySelector("#content-debts").innerHTML=`<div class="section-heading"><div><h2>จัดการหนี้สิน</h2><p>ติดตามยอดคงเหลือ ค่างวด และวันครบกำหนด</p></div>${actionButton("add-debt","＋ เพิ่มหนี้")}</div><div class="metric-grid system-metrics">${metric("TOTAL DEBT",fmt(total),"ยอดหนี้คงเหลือ")}${metric("MONTHLY PAYMENT",fmt(db.debts.reduce((s,d)=>s+d.monthlyPayment,0)),"ค่างวดต่อเดือน")}${metric("DEBT ITEMS",db.debts.length+" รายการ","แยกจากค่าใช้จ่ายปกติ")}</div>${table(["หนี้สิน","ผู้รับผิดชอบ","ยอดเริ่มต้น","คงเหลือ","ค่างวด","ครบกำหนด"],db.debts.map(d=>row([esc(d.name),esc(d.person),fmt(d.principal),`<strong class="amount-expense">${fmt(d.remaining)}</strong>`,fmt(d.monthlyPayment),new Date(d.dueDate+"T00:00:00").toLocaleDateString("th-TH")]))) }`;
}
function renderGoals(){
 document.querySelector("#content-goals").innerHTML=`<div class="section-heading"><div><h2>เป้าหมายการออม</h2><p>ติดตามความคืบหน้าของแต่ละเป้าหมาย</p></div>${actionButton("add-goal","＋ เพิ่มเป้าหมาย")}</div><div class="goal-grid">${db.goals.map(g=>{const pct=Math.min(100,Math.round(g.saved/g.target*100));return `<article class="goal-card"><div class="goal-top"><strong>${esc(g.name)}</strong><span>${pct}%</span></div><div class="progress-track"><i style="width:${pct}%"></i></div><div class="goal-numbers"><strong>${fmt(g.saved)}</strong><span>จาก ${fmt(g.target)}</span></div><small>เป้าหมาย ${new Date(g.targetDate+"T00:00:00").toLocaleDateString("th-TH")}</small></article>`;}).join("")}</div>`;
}
function renderCategories(){
 document.querySelector("#content-categories").innerHTML=`<div class="section-heading"><div><h2>หมวดหมู่รายการ</h2><p>จัดหมวดหมู่รายรับ รายจ่าย และแยกส่วนตัว/ธุรกิจ</p></div>${actionButton("add-category","＋ เพิ่มหมวดหมู่")}</div>${table(["ชื่อหมวดหมู่","ประเภท","ขอบเขต","Priority"],db.categories.map(c=>row([esc(c.name),esc(c.kind),c.scope==="business"?"ธุรกิจ":"ส่วนตัว",esc(c.priority||"—")]))) }`;
}
function renderBudgets(){
 document.querySelector("#content-budgets").innerHTML=`<div class="section-heading"><div><h2>งบประมาณ</h2><p>เทียบงบที่ตั้งไว้กับยอดใช้จริง</p></div>${actionButton("add-budget","＋ เพิ่มงบ")}</div><div class="budget-list">${db.budgets.map(b=>{const pct=Math.min(100,Math.round(b.used/b.limit*100));return `<article class="budget-card"><div class="goal-top"><strong>${esc(b.name)}</strong><span>${b.scope==="business"?"ธุรกิจ":"ส่วนตัว"}</span></div><div class="progress-track"><i style="width:${pct}%"></i></div><div class="goal-numbers"><strong>${fmt(b.used)}</strong><span>ใช้ไปจาก ${fmt(b.limit)} · ${pct}%</span></div></article>`;}).join("")}</div>`;
}
function renderBusiness(){
 const tx=db.transactions.filter(t=>t.scope==="business");
 const income=tx.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0),expense=tx.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);
 document.querySelector("#content-business").innerHTML=`<div class="section-heading"><div><h2>ภาพรวมร้านค้าออนไลน์</h2><p>รายได้ ต้นทุน และค่าใช้จ่ายจากกิจการ</p></div><span class="window-tag">DEMO BUSINESS</span></div><div class="metric-grid system-metrics">${metric("REVENUE",fmt(income),"จากรายการตัวอย่าง")}${metric("COST & EXPENSE",fmt(expense),"ต้นทุนและดำเนินงาน")}${metric("NET PROFIT",fmt(income-expense),"รายได้ลบค่าใช้จ่าย")}${metric("MARGIN",income?Math.round((income-expense)/income*100)+"%":"0%","อัตรากำไรสุทธิ")}</div><div class="priority-note"><strong>หลักการคำนวณ</strong><span>ยอดขาย − ต้นทุนสินค้า − ค่าขนส่ง − ค่าธรรมเนียม − ค่าโฆษณา = กำไรสุทธิ โดยยังไม่รวมภาษี</span></div>${table(["รายการ","หมวดหมู่","วันที่","จำนวนเงิน"],tx.map(t=>row([esc(t.description),esc(t.category),t.date,fmt(t.amount)]))) }`;
}
function renderCustom(){
 document.querySelector("#content-custom").innerHTML=`<div class="section-heading"><div><h2>ตารางที่สร้างเอง</h2><p>สร้างโครงสร้างข้อมูลเสริมได้โดยไม่กระทบตารางบัญชีหลัก</p></div>${actionButton("add-custom-table","＋ สร้างตาราง")}</div>${db.customTables.map((t,i)=>`<article class="custom-table-card"><div class="goal-top"><strong>${esc(t.name)}</strong><span>${t.columns.length} columns · ${t.rows.length} rows</span></div><div class="table-toolbar"><span class="metric-foot">ตารางข้อมูลเสริม</span><button class="text-button" data-custom-column="${i}">＋ เพิ่มคอลัมน์</button><button class="text-button" data-custom-row="${i}">＋ เพิ่มแถว</button></div>${table(t.columns.map(c=>esc(c.name)),t.rows.map(r=>row(t.columns.map(c=>esc(r[c.id]??"—")))))}</article>`).join("")}`;
}
function renderPriority(){
 const income=db.transactions.filter(t=>t.type==="income"&&t.scope==="personal").reduce((s,t)=>s+t.amount,0);
 const fixed=db.priorities.filter(p=>["P1","P2"].includes(p.rank)).reduce((s,p)=>s+p.budget,0);
 document.querySelector("#window-priority .window-content").innerHTML=`<div class="section-heading"><div><h2>วางแผนตามลำดับความสำคัญ</h2><p>กันเงินสำหรับสิ่งจำเป็นก่อน แล้วจึงจัดสรรเงินที่เหลือ</p></div>${actionButton("add-priority","＋ เพิ่ม Priority")}</div><div class="priority-list">${db.priorities.map(p=>{const pct=Math.min(100,Math.round(p.spent/p.budget*100));return `<article class="priority-row priority-edit-row"><span class="priority-rank ${p.rank.toLowerCase()}">${esc(p.rank)}</span><div class="priority-copy"><strong>${esc(p.name)}</strong><span>${esc(p.description)}</span><div class="progress-track"><i style="width:${pct}%"></i></div><small>ใช้แล้ว ${fmt(p.spent)} / ${fmt(p.budget)}</small></div><strong class="priority-budget">${fmt(p.budget)}</strong></article>`;}).join("")}</div><div class="priority-note"><strong>เงินคงเหลือสำหรับ P4 (จำลอง)</strong><span>รายรับส่วนตัว ${fmt(income)} − งบ P1/P2 ${fmt(fixed)} − งบออม P3 ${fmt(db.priorities.find(p=>p.rank==="P3")?.budget||0)} = ${fmt(Math.max(0,income-fixed-(db.priorities.find(p=>p.rank==="P3")?.budget||0)))} ก่อนกำหนดงบยืดหยุ่น</span></div>`;
}
function renderAll(){renderAccounts();renderAssets();renderDebts();renderGoals();renderCategories();renderBudgets();renderBusiness();renderCustom();renderPriority();}
function askAmount(label){const raw=prompt("กรอก"+label+" (บาท)");if(raw===null)return null;const n=Number(raw);return Number.isFinite(n)&&n>=0?n:null;}
function handleAction(action){
 const names={account:["ชื่อบัญชี","type","personal"],asset:["ชื่อสินทรัพย์","type","personal"],debt:["ชื่อหนี้","name",""],goal:["ชื่อเป้าหมาย","name",""],category:["ชื่อหมวดหมู่","name",""],budget:["ชื่องบประมาณ","name",""],priority:["ชื่อ Priority","name",""]};
 if(action==="add-custom-table"){const name=prompt("ชื่อตารางใหม่");if(name){db.customTables.push({id:"ct-"+Date.now(),name,columns:[{id:"name",name:"ชื่อรายการ",type:"text"}],rows:[]});save();renderCustom();}return;}
 if(action.startsWith("add-")){
  const kind=action.slice(4);const label=names[kind]?.[0];if(!label)return;
  const name=prompt(label);if(!name?.trim())return;
  if(kind==="account"){const balance=askAmount("ยอดเริ่มต้น");if(balance===null)return;db.accounts.push({id:"acc-"+Date.now(),name,balance,type:"bank",scope:"personal"});}
  if(kind==="asset"){const value=askAmount("มูลค่า");if(value===null)return;db.assets.push({id:"asset-"+Date.now(),name,type:"ทรัพย์สิน",value,scope:"personal"});}
  if(kind==="debt"){const remaining=askAmount("ยอดหนี้คงเหลือ");if(remaining===null)return;db.debts.push({id:"debt-"+Date.now(),name,person:"คุณ",principal:remaining,remaining,monthlyPayment:0,dueDate:new Date().toISOString().slice(0,10)});}
  if(kind==="goal"){const target=askAmount("ยอดเป้าหมาย");if(target===null)return;db.goals.push({id:"goal-"+Date.now(),name,target,saved:0,targetDate:"2027-12-31"});}
  if(kind==="category"){db.categories.push({id:"cat-"+Date.now(),name,kind:"expense",scope:"personal"});}
  if(kind==="budget"){const limit=askAmount("วงเงิน");if(limit===null)return;db.budgets.push({id:"b-"+Date.now(),name,scope:"personal",limit,used:0});}
  if(kind==="priority"){const budget=askAmount("งบประมาณ");if(budget===null)return;db.priorities.push({id:"p-"+Date.now(),rank:"P4",name,description:"รายการที่เพิ่มใหม่",budget,spent:0,flexible:true});}
  save();renderAll();return;
 }
}
export async function initSystems(){
 const seed=await fetch("./assets/data/demo-data.json").then(r=>r.json());
 {
  db=loadSaved(seed);
  if (!transactionStore.getAll().length) seed.transactions.forEach(({id,...item})=>transactionStore.add(item));
  const defs=[["accounts","Accounts","ACCOUNTS",""],["assets","Assets","NET WORTH",""],["debts","Debts","LIABILITIES",""],["goals","Savings & Goals","SAVINGS",""],["categories","Categories","SETUP",""],["budgets","Budgets","PLANNING",""],["business","Business Finance","BUSINESS",""],["custom","Custom Tables","FLEXIBLE DATA",""]];
  defs.forEach(([id,title,tag])=>createWindow(id,title,tag,""));
  renderAll();
  document.querySelector("#workspace").addEventListener("click",e=>{
   const action=e.target.closest("[data-demo-action]")?.dataset.demoAction;if(action)handleAction(action);
   const col=e.target.closest("[data-custom-column]");if(col){const t=db.customTables[Number(col.dataset.customColumn)];const name=prompt("ชื่อคอลัมน์ใหม่");if(name){t.columns.push({id:"field"+Date.now(),name,type:"text"});t.rows.forEach(r=>r[t.columns.at(-1).id]="");save();renderCustom();}}
   const addRow=e.target.closest("[data-custom-row]");if(addRow){const t=db.customTables[Number(addRow.dataset.customRow)];const record={};for(const c of t.columns){const v=prompt("กรอก "+c.name);if(v===null)return;record[c.id]=v;}t.rows.push(record);save();renderCustom();}
  });
  document.querySelectorAll(".nav-list").forEach(nav=>nav.addEventListener("click",e=>{
   const b=e.target.closest("[data-open]");if(!b)return;
   document.querySelectorAll(".sidebar .nav-item").forEach(x=>x.classList.remove("active"));b.classList.add("active");
  }));
  document.querySelector("#quick-add")?.addEventListener("dblclick",()=>{});
 }
}
