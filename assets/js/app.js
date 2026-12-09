   const id=button.getAttribute("data-priority-up")||button.getAttribute("data-priority-down");
   const direction=button.hasAttribute("data-priority-up")?-1:1;
   const ordered=(db.priorities||[]).slice().sort((a,b)=>{
    const rankA=parseInt(String(a.rank||"").replace("P",""),10)||0;
    const rankB=parseInt(String(b.rank||"").replace("P",""),10)||0;
    return rankA-rankB;
   });
   const index=ordered.findIndex(item=>String(item.id)===String(id));
   const target=index+direction;
   if(index<0||target<0||target>=ordered.length)return;
   const moved=ordered[index];
   ordered.splice(index,1);
   ordered.splice(target,0,moved);
   ordered.forEach((item,i)=>{item.rank="P"+(i+1);});
   db.priorities=ordered;
   const id=button.getAttribute("data-priority-up")||button.getAttribute("data-priority-down");
   const direction=button.hasAttribute("data-priority-up")?-1:1;
   const priorities=(db.priorities||[]).slice().sort((a,b)=>{
    const rankA=parseInt(String(a.rank||"").replace("P",""),10)||0;
    const rankB=parseInt(String(b.rank||"").replace("P",""),10)||0;
    return rankA-rankB;
   });
   const shop=(db.categories||[]).find(g=>g.id==="cg3"||g.name==="ค่าใช้จ่ายร้านค้า");
   const validIds=new Set(priorities.map(item=>String(item.id)));
   if(shop)validIds.add("shop");
   const fallback=priorities.map(item=>String(item.id));
   if(shop)fallback.push("shop");
   const saved=Array.isArray(db.priorityOrder)?db.priorityOrder.map(String).filter(key=>validIds.has(key)):[];
   const ordered=[...saved,...fallback.filter(key=>!saved.includes(key))];
   const index=ordered.indexOf(String(id));
   const target=index+direction;
   if(index<0||target<0||target>=ordered.length)return;
   const [moved]=ordered.splice(index,1);
   ordered.splice(target,0,moved);
   db.priorityOrder=ordered;
   ordered.forEach((key,i)=>{
    const item=priorities.find(entry=>String(entry.id)===key);
    if(item)item.rank="P"+(i+1);
   });
   persist();
   drawWindows();
  });
 });

 $$("[data-window]",host).forEach(el=>el.addEventListener("pointerdown",()=>focus(el.dataset.window)));
 $$("[data-drag]",host).forEach(head=>head.addEventListener("pointerdown",e=>{
  if(e.button!==0||e.target.closest("button"))return;
  const w=find(head.dataset.drag);if(!w)return;
  // Keep maximized geometry while dragging; normalize only after a successful drop.
  focus(w.id);drag={kind:"move",id:w.id,startX:e.clientX,startY:e.clientY,moved:false};

 }));
 $$("[data-resize]",host).forEach(handle=>handle.addEventListener("pointerdown",e=>{
  const w=find(handle.dataset.resize);if(!w||w.maximized)return;
  const win=host.querySelector(`[data-window="${w.id}"]`);
  const body=win?.querySelector(".window-body");
  const bodyRect=body?.getBoundingClientRect();
  const edge=handle.dataset.edge||"bottom";
  if(body&&bodyRect){
   const verticalScrollbar=Math.max(0,body.offsetWidth-body.clientWidth);
   const horizontalScrollbar=Math.max(0,body.offsetHeight-body.clientHeight);
   if(edge==="right"&&verticalScrollbar>0&&e.clientX>=bodyRect.right-verticalScrollbar)return;
   if(edge==="bottom"&&horizontalScrollbar>0&&e.clientY>=bodyRect.bottom-horizontalScrollbar)return;
  }
  e.preventDefault();e.stopPropagation();focus(w.id);
  const rect=host.querySelector(`[data-window="${w.id}"]`).getBoundingClientRect();
  const workspace=$("#desktop-welcome");
  const column=Number(handle.closest("[data-window]")?.dataset.column||0);
  const tracks=getComputedStyle(workspace).gridTemplateColumns.split(" ").map(parseFloat);
  const available=Math.max(620,workspace.clientWidth-60);
  const startLeft=tracks[0]||available/2;
  const startRight=tracks[1]||available-startLeft;
  drag={kind:"resize",id:w.id,edge,startX:e.clientX,startY:e.clientY,startHeight:rect.height,column,startLeft,startRight,available};

 }));
 $$("[data-min]",host).forEach(b=>b.onclick=()=>{const w=find(b.dataset.min);if(!w)return;w.minimized=true;if(active===w.id){const next=windows.find(x=>!x.minimized);active=next?.id||null;}saveLayout();drawWindows()});
 $$("[data-max]",host).forEach(b=>b.onclick=()=>{const w=find(b.dataset.max);w.maximized=!w.maximized;if(w.maximized){w.minimized=false;windows=[w,...windows.filter(x=>x.id!==w.id)];}saveLayout();drawWindows()});
 $$("[data-close]",host).forEach(b=>b.onclick=()=>{windows=windows.filter(w=>w.id!==b.dataset.close);active=windows.filter(w=>!w.minimized).at(-1)?.id||null;saveLayout();drawWindows()});
 $$("[data-restore]").forEach(b=>b.onclick=()=>{const w=find(b.dataset.restore);if(!w)return;w.minimized=false;focus(w.id);saveLayout();drawWindows()});
 $$("[data-open]",host).forEach(b=>b.onclick=()=>openWindow(b.dataset.open));
 $$("[data-add]",host).forEach(b=>b.onclick=()=>addForm(b.dataset.add));
 $$("[data-tx-del]",host).forEach(b=>b.onclick=()=>{if(confirm("ลบรายการนี้หรือไม่")){db.transactions=db.transactions.filter(t=>t.id!==b.dataset.txDel);persist();drawWindows()}});
 $$("[data-search],[data-scope]",host).forEach(el=>el.oninput=()=>{const win=el.closest("[data-window]"),q=$("[data-search]",win)?.value.toLowerCase()||"",sc=$("[data-scope]",win)?.value||"all";const items=db.transactions.filter(t=>(t.description+" "+t.category).toLowerCase().includes(q)&&(sc==="all"||t.scope===sc));$("[data-tx-table]",win).innerHTML=transactionTable(items,true);bindTransactionDeleteMenus($("[data-tx-table]",win))});
 $$("[data-category-add-group]",host).forEach(b=>b.onclick=()=>showDialog("เพิ่มหมวดหมู่หลัก",[["name","ชื่อหมวดหมู่หลัก","text"]],v=>{const palette=["#0EA5E9","#F43F5E","#949494","#14B8A6","#FACC15","#F97316","#84CC16","#6366F1"];const used=new Set(db.categories.map(g=>String(g.color||"").toUpperCase()));const color=palette.find(c=>!used.has(c))||"#94A3B8";db.categories.push({id:uid(),name:v.name,color,children:[]});persist();drawWindows()}));
  $$("[data-category-add-child]",host).forEach(b=>b.onclick=()=>{const group=db.categories.find(g=>g.id===b.dataset.categoryAddChild);if(!group)return;showDialog("เพิ่มหมวดหมู่ย่อย",[["name","ชื่อหมวดหมู่ย่อย","text"]],v=>{group.children.push({id:uid(),name:v.name,priorityId:group.priorityId});persist();drawWindows()})});
 $$("[data-category-group-color]",host).forEach(input=>input.onchange=()=>{const group=db.categories.find(g=>g.id===input.dataset.categoryGroupColor);if(group){group.color=input.value;persist();drawWindows()}});
 $$("[data-category-delete]",host).forEach(b=>b.onclick=()=>{const [groupId,childId]=b.dataset.categoryDelete.split(":");const group=db.categories.find(g=>g.id===groupId);if(!group||!confirm("ลบหมวดหมู่ย่อยนี้หรือไม่?"))return;group.children=group.children.filter(c=>c.id!==childId);persist();drawWindows()});
 $$("[data-category-delete-group]",host).forEach(b=>b.onclick=()=>{if(!confirm("ลบหมวดหมู่หลักและหมวดหมู่ย่อยทั้งหมดหรือไม่?"))return;db.categories=db.categories.filter(g=>g.id!==b.dataset.categoryDeleteGroup);persist();drawWindows()});
 host.querySelectorAll("[data-priority-assign]").forEach(select=>select.onchange=()=>{
  const [groupId,childId]=select.dataset.priorityAssign.split(":");
  const child=db.categories.find(group=>String(group.id)===groupId)?.children?.find(item=>String(item.id)===childId);
  if(!child)return;
  if(select.value)child.priorityId=select.value;else delete child.priorityId;
  persist();
  drawWindows();
 });
 $$("[data-budget-edit]",host).forEach(b=>b.onclick=()=>editForm("budget",b.dataset.budgetEdit));
 $$("[data-account-field]",host).forEach(input=>{
   const save=()=>{const account=db.accounts.find(a=>a.id===input.dataset.accountId);if(!account)return;const field=input.dataset.accountField;const value=input.value;if(field==="name"&&!value.trim()){input.value=account.name;toast("ชื่อบัญชีห้ามว่าง");return}if(field==="balance"){const parsed=Number(value.replace(/,/g,"").replace(/[^0-9.-]/g,""));if(!Number.isFinite(parsed)){input.value=Number(account.balance||0).toLocaleString("en-US");return}account.balance=parsed;input.value=parsed.toLocaleString("en-US",{maximumFractionDigits:2})}else account[field]=value;persist();};
   input.addEventListener("change",save);
   if(input.dataset.accountField==="balance")input.addEventListener("blur",save);
  });
 $$("[data-debt-edit]",host).forEach(b=>b.onclick=()=>editForm("debt",b.dataset.debtEdit));
 $$("[data-custom-addcol]",host).forEach(b=>b.onclick=()=>{const name=prompt("ชื่อคอลัมน์");if(!name)return;const t=db.customTables.find(x=>x.id===b.dataset.customAddcol);t.columns.push({id:uid(),name});persist();drawWindows()});
 $$("[data-custom-addrow]",host).forEach(b=>b.onclick=()=>{const t=db.customTables.find(x=>x.id===b.dataset.customAddrow),r={id:uid()};for(const c of t.columns){const v=prompt("กรอก "+c.name);if(v===null)return;r[c.id]=v}t.rows.push(r);persist();drawWindows()});
 $$("[data-custom-del]",host).forEach(b=>b.onclick=()=>{const [tid,rid]=b.dataset.customDel.split(","),t=db.customTables.find(x=>x.id===tid);t.rows=t.rows.filter(r=>r.id!==rid);persist();drawWindows()});
 $$("[data-chat-form]",host).forEach(f=>f.onsubmit=e=>{e.preventDefault();chatSend(f)});
}
function focus(id){active=id;const w=find(id);if(!w)return;w.z=++z;$$("[data-window]").forEach(el=>{el.classList.toggle("active",el.dataset.window===id);const item=find(el.dataset.window);el.style.zIndex=String(item?.z??1)});$$(".task-window").forEach(el=>el.classList.toggle("active",el.dataset.restore===id))}

function find(id){return windows.find(w=>w.id===id)}
document.addEventListener("pointermove",e=>{
 if(!drag)return;
 const el=$(`[data-window="${drag.id}"]`);if(!el)return;
 if(drag.kind==="resize"){const workspace=$("#desktop-welcome");const w=find(drag.id);if(drag.edge==="bottom"){const h=Math.max(240,Math.min(1200,drag.startHeight+e.clientY-drag.startY));el.style.height=h+"px";if(w)w.height=h;}else{const edgeDirection=drag.edge==="right"?1:-1;const columnDirection=drag.column===0?1:-1;const delta=columnDirection*edgeDirection*(e.clientX-drag.startX);const left=Math.max(310,Math.min(drag.available-310,drag.startLeft+delta));const right=drag.available-left;columnWidths=[left,right];workspace.style.gridTemplateColumns=`${left}px ${right}px`;}return}
 const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
 if(Math.hypot(dx,dy)>5)drag.moved=true;
 if(drag.moved){
  el.classList.add("dragging");
  el.style.transform="translate("+dx+"px,"+dy+"px)";
  $$("[data-window]").forEach(x=>x.classList.remove("drop-target"));
  const target=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-window]");
  if(target&&target.dataset.window!==drag.id)target.classList.add("drop-target");
 }
});
document.addEventListener("pointerup",e=>{
 if(!drag)return;
 const current=drag;drag=null;
 if(current.kind==="move"&&current.moved){
  const source=find(current.id),targetEl=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-window]");
  if(source&&targetEl&&targetEl.dataset.window!==current.id){
   const target=find(targetEl.dataset.window);
   const from=windows.indexOf(source),to=windows.indexOf(target);
   if(from>=0&&to>=0){
    // Swap both grid positions and window sizes: the maximized state moves
    // to the window that occupied the dragged window's original position.
    [source.maximized,target.maximized]=[target.maximized,source.maximized];
    [windows[from],windows[to]]=[windows[to],windows[from]];
   }
  }
 }
 $$("[data-window]").forEach(x=>{x.classList.remove("dragging","drop-target");x.style.transform="";});
 saveLayout();drawWindows();
});
document.addEventListener("pointercancel",()=>{if(!drag)return;drag=null;$$("[data-window]").forEach(x=>{x.classList.remove("dragging","drop-target");x.style.transform="";});saveLayout();drawWindows()});

function addForm(kind){const schemas={
 transaction:["เพิ่มธุรกรรม",[["description","รายละเอียด","text"],["amount","จำนวนเงิน","number"],["type","ประเภท","select:income,expense"],["category","หมวดหมู่","text"],["date","วันที่","date"],["time","เวลา","time"],["scope","ขอบเขต","select:personal,business"]]],
 budget:["เพิ่มงบประมาณ",[["name","ชื่องบ","text"],["limit","วงเงิน","number"],["used","ใช้ไป","number"],["scope","ขอบเขต","select:personal,business"]]],
 account:["เพิ่มบัญชี",[["name","ชื่อบัญชี","text"],["type","ประเภท","text"],["balance","ยอดเริ่มต้น","number"],["scope","ขอบเขต","select:personal,business"]]],
 debt:["เพิ่มหนี้",[["name","ชื่อหนี้","text"],["person","ผู้รับผิดชอบ","text"],["principal","ยอดเริ่มต้น","number"],["remaining","ยอดคงเหลือ","number"],["payment","ค่างวด","number"],["due","วันครบกำหนด","date"]]],
 "custom-table":["สร้างตาราง",[["name","ชื่อตาราง","text"]]]
 };const [title,fields]=schemas[kind];showDialog(title,fields,values=>{const id=uid();if(kind==="custom-table")db.customTables.push({id,name:values.name,columns:[{id:"name",name:"ชื่อรายการ"}],rows:[]});else{const target={transaction:"transactions",budget:"budgets",account:"accounts",debt:"debts"}[kind];const record={id,...values};for(const [k,,type] of fields)if(type==="number")record[k]=Number(record[k]||0);if(kind==="transaction")record.accountId=db.accounts[0]?.id;db[target].push(record)}persist();drawWindows()})}
function editForm(kind,id){const maps={transaction:["transactions",[["description","รายละเอียด","text"],["amount","จำนวนเงิน","number"],["type","ประเภท","select:income,expense"],["category","หมวดหมู่","text"],["date","วันที่","date"],["time","เวลา","time"],["scope","ขอบเขต","select:personal,business"]]],priority:["priorities",[["rank","ระดับ","text"],["name","ชื่อ","text"],["description","รายละเอียด","text"],["budget","งบประมาณ","number"],["spent","ใช้ไป","number"]]],budget:["budgets",[["name","ชื่องบ","text"],["limit","วงเงิน","number"],["used","ใช้ไป","number"],["scope","ขอบเขต","select:personal,business"]]],account:["accounts",[["name","ชื่อบัญชี","text"],["type","ประเภท","text"],["balance","ยอดเงิน","number"],["scope","ขอบเขต","select:personal,business"]]],debt:["debts",[["name","ชื่อหนี้","text"],["person","ผู้รับผิดชอบ","text"],["principal","ยอดเริ่มต้น","number"],["remaining","ยอดคงเหลือ","number"],["payment","ค่างวด","number"],["due","วันครบกำหนด","date"]]]};const [target,fields]=maps[kind],item=db[target].find(x=>x.id===id);showDialog("แก้ไขข้อมูล",fields,values=>{for(const [k,,type] of fields)item[k]=type==="number"?Number(values[k]||0):values[k];persist();drawWindows()},item)}
function showDialog(title,fields,onSave,item={}){const overlay=document.createElement("div");overlay.className="dialog-backdrop";overlay.innerHTML=`<form class="dialog ${title==="แก้ไขข้อมูล"?"dialog-edit":""}"><h3>${title}</h3><div class="field-grid">${fields.map(([k,label,type])=>{const [kind,opts]=type.split(":");return `<label class="field">${label}${kind==="select"?`<select name="${k}">${opts.split(",").map(o=>`<option value="${o}" ${item[k]===o?"selected":""}>${o}</option>`).join("")}</select>`:`<input name="${k}" type="${kind}" value="${esc(item[k]??"")}" required>`}</label>`}).join("")}</div><div class="dialog-actions"><button type="button" class="btn" data-cancel>ยกเลิก</button><button class="btn primary">บันทึก</button></div></form>`;document.body.append(overlay);overlay.querySelector("[data-cancel]").onclick=()=>overlay.remove();overlay.onclick=e=>{if(e.target===overlay)overlay.remove()};overlay.querySelector("form").onsubmit=e=>{e.preventDefault();onSave(Object.fromEntries(new FormData(e.currentTarget)));overlay.remove();toast("บันทึกข้อมูลแล้ว")}}
let pendingReceipt=null;
function receiptDraft(data){
 const item={id:uid(),description:data.description||data.merchant||"รายการจากสลิป",amount:Number(data.amount||0),type:data.type==="income"?"income":"expense",category:data.category||"ค่าใช้จ่ายทั่วไป",date:data.date||date(),time:data.time||time(),scope:data.scope==="business"?"business":"personal",accountId:db.accounts[0]?.id};
 return item;
}
function showReceiptDraft(data,log){
 const item=receiptDraft(data),box=document.createElement("div");box.className="confirm-box";
 const fields=[["description","รายการ",item.description],["amount","จำนวนเงิน",item.amount],["date","วันที่",item.date],["time","เวลา",item.time],["category","หมวดหมู่",item.category]];
 box.innerHTML='<b>ตรวจสอบข้อมูลจากสลิป</b><div class="receipt-fields">'+fields.map(([key,label,value])=>'<label>'+label+'<input data-field="'+key+'" value="'+esc(value)+'" '+(key==="amount"?'type="number" step="0.01" min="0"':'')+'></label>').join("")+'</div><div class="receipt-actions"><button class="btn primary" type="button" data-receipt-confirm>ยืนยันบันทึก</button><button class="btn" type="button" data-receipt-cancel>ยกเลิก</button></div>';
 box.querySelector("[data-receipt-confirm]").onclick=()=>{for(const [key] of fields){const input=box.querySelector('[data-field="'+key+'"]');item[key]=key==="amount"?Number(input.value):input.value}if(!item.description||!(item.amount>0)){toast("กรุณาตรวจสอบรายการและจำนวนเงิน");return}db.transactions.push(item);persist();drawWindows();box.innerHTML="<b>บันทึกรายการเรียบร้อยแล้ว</b>";};
 box.querySelector("[data-receipt-cancel]").onclick=()=>box.remove();log.append(box);log.scrollTop=log.scrollHeight;
}
async function processReceipt(file){
 const log=$("[data-chat-log]"),bubble=(s,cls="bot")=>{const el=document.createElement("div");el.className="bubble "+cls;el.textContent=s;log.append(el);return el};
 if(!file||!file.type.startsWith("image/")){toast("กรุณาเลือกไฟล์ภาพสลิป");return}
 const preview=$("[data-receipt-preview]"),url=URL.createObjectURL(file);
 preview.hidden=false;preview.innerHTML='<img alt="ตัวอย่างสลิป" src="'+url+'"><button type="button" class="btn" data-remove-receipt>เอาไฟล์ออก</button>';
 $("[data-receipt-name]").textContent=file.name;
 preview.querySelector("[data-remove-receipt]").onclick=()=>{pendingReceipt=null;preview.hidden=true;preview.replaceChildren();$("#receipt-file").value="";$("[data-receipt-name]").textContent="รองรับ JPG, PNG, WEBP";URL.revokeObjectURL(url)};
 bubble("แนบไฟล์แล้ว: "+file.name,"user");
 const status=bubble("กำลังส่งภาพให้ระบบอ่านข้อมูล…");
 try{
  const formData=new FormData();formData.append("file",file);
  const response=await fetch("/api/receipts/parse",{method:"POST",body:formData});
  if(!response.ok)throw new Error(response.status===404?"ยังไม่ได้ติดตั้งบริการ OCR ที่ /api/receipts/parse":"ระบบอ่านสลิปไม่สำเร็จ ("+response.status+")");
  const result=await response.json();status.remove();
  if(!result||typeof result!=="object")throw new Error("รูปแบบผลลัพธ์ไม่ถูกต้อง");
  showReceiptDraft(result,log);bubble("อ่านข้อมูลเสร็จแล้ว กรุณาตรวจสอบก่อนยืนยันบันทึก");
 }catch(error){status.textContent=error.message+" · ภาพยังไม่ถูกบันทึก กรุณาลองใหม่เมื่อเชื่อมต่อบริการ OCR";status.classList.add("error")}
}
function chatSend(form){
 const input=form.elements.message,text=input.value.trim();if(!text&&!pendingReceipt)return;
 const log=$("[data-chat-log]"),bubble=(s,cls)=>{const el=document.createElement("div");el.className="bubble "+cls;el.textContent=s;log.append(el)};
 if(text){bubble(text,"user");input.value=""}
 if(pendingReceipt){const file=pendingReceipt;pendingReceipt=null;processReceipt(file);return}
 const match=text.match(/([0-9][0-9,]*(?:\\.[0-9]{1,2})?)/);
 if(/บันทึก|จ่าย|ซื้อ|ค่า/.test(text)&&match){const item={id:uid(),description:text.replace(match[0],"").replace(/บันทึก|บาท/g,"").trim()||"รายการจากแชท",amount:Number(match[0].replace(/,/g,"")),type:"expense",category:"ค่าใช้จ่ายทั่วไป",date:date(),time:time(),scope:"personal",accountId:db.accounts[0]?.id};const box=document.createElement("div");box.className="confirm-box";box.innerHTML='ตรวจพบ '+esc(item.description)+' จำนวน '+money(item.amount)+'<br><button class="btn primary" type="button">ยืนยันบันทึก</button> <button class="btn" type="button">ยกเลิก</button>';const [yes,no]=box.querySelectorAll("button");yes.onclick=()=>{db.transactions.push(item);persist();drawWindows();box.textContent="บันทึกรายการแล้ว"};no.onclick=()=>box.remove();log.append(box)}
 else if(/สรุป|รายรับ|รายจ่าย|เหลือ/.test(text))bubble("รายรับ "+money(total("income"))+" · รายจ่าย "+money(total("expense"))+" · คงเหลือ "+money(total("income")-total("expense")),"bot");
 else bubble("ผู้ช่วยข้อความยังอยู่ในโหมดตัวอย่าง สามารถแนบสลิปเพื่อส่งไปยังบริการ OCR ได้เมื่อเชื่อมต่อ Backend","bot");
 log.scrollTop=log.scrollHeight;
}
function loadLayout(){try{return JSON.parse(localStorage.getItem(LAYOUT))||[]}catch{return []}}
function saveLayout(){localStorage.setItem(LAYOUT,JSON.stringify(windows.map(({id,height,minimized,maximized})=>({id,height,minimized,maximized}))));localStorage.setItem("flowmoney.workspace.columns.v1",JSON.stringify(columnWidths))}
function applyTheme(theme){const selected=theme==="light"?"light":"dark";document.body.dataset.theme=selected;document.querySelectorAll('input[name="theme"]').forEach(input=>{input.checked=input.value===selected});localStorage.setItem("flowmoney.theme",selected)}
function start(){try{const saved=JSON.parse(localStorage.getItem(KEY));db=saved&&typeof saved==="object"&&!Array.isArray(saved)?saved:structuredClone(seed)}catch{db=structuredClone(seed)}
// Repair incomplete or outdated local data before rendering any workspace windows.
for(const key of ["categories","transactions","accounts","priorities","budgets","debts","customTables"]){
 if(!Array.isArray(db[key]))db[key]=structuredClone(seed[key]||[]);
 db[key]=db[key].filter(item=>item&&typeof item==="object"&&!Array.isArray(item));
}
db.categories=db.categories.map(group=>({...group,children:Array.isArray(group.children)?group.children.filter(child=>child&&typeof child==="object"&&!Array.isArray(child)):[]}));
db.customTables=db.customTables.map(table=>({...table,columns:Array.isArray(table.columns)?table.columns.filter(column=>column&&typeof column==="object"):[],rows:Array.isArray(table.rows)?table.rows.filter(row=>row&&typeof row==="object"):[]}));
 // Migrate personal categories to the eight agreed priority groups without dropping shop categories.
 if(db.priorityCategoryVersion!==1){
  const specs=[
   {id:"pc1",priorityId:"p1",name:"ค่าใช้จ่ายจำเป็น",color:"#38bdf8",children:["อาหาร","น้ำดื่ม","ค่าน้ำ","ค่าไฟ","อินเทอร์เน็ต"]},
   {id:"pc2",priorityId:"p2",name:"หนี้สิน",color:"#a78bfa",children:["ค่างวดรถ","บัตรเครดิต","หนี้ส่วนบุคคล","ผ่อนสินค้า"]},
   {id:"pc3",priorityId:"p3",name:"ครอบครัว",color:"#facc15",children:["ค่าเลี้ยงดูครอบครัว","ค่าเล่าเรียนบุตร","สัตว์เลี้ยง"]},
   {id:"pc4",priorityId:"p4",name:"สุขภาพ",color:"#ec4899",children:["ค่ายา","ค่ารักษาพยาบาล","ตรวจสุขภาพ","ประกันสุขภาพ"]},
   {id:"pc5",priorityId:"p5",name:"บ้านและรถ",color:"#22d3ee",children:["บ้าน","ค่าเช่าบ้าน","ค่าซ่อมบ้าน","รถ","ค่าน้ำมัน","ค่าซ่อมรถ","เดินทาง","ประกันรถ"]},
   {id:"pc6",priorityId:"p6",name:"การพัฒนาตนเอง",color:"#818cf8",children:["คอร์สเรียน","หนังสือ","อบรม"]},
   {id:"pc7",priorityId:"p7",name:"การเงิน",color:"#c084fc",children:["เงินออม","เงินสำรองฉุกเฉิน","เงินลงทุน"]},
   {id:"pc8",priorityId:"p8",name:"ไลฟ์สไตล์",color:"#e879f9",children:["ความต้องการส่วนตัว","ช้อปปิ้ง","ท่องเที่ยว","กาแฟและขนม","ความบันเทิง","งานอดิเรก","ของขวัญ","บริจาค"]}
  ];
  const oldGroups=db.categories||[],allChildren=oldGroups.flatMap(g=>g.children||[]);
  const shopGroup=oldGroups.find(g=>g.id==="cg3"||g.name==="ค่าใช้จ่ายร้านค้า");
  const used=new Set();
  const groups=specs.map(spec=>{
   const children=[];
   for(const name of spec.children){
    const existing=allChildren.find(c=>c.name===name&&!used.has(c.id));
    if(existing){used.add(existing.id);children.push({...existing,priorityId:spec.priorityId})}
    else children.push({id:uid(),name,priorityId:spec.priorityId});
   }
   return {...spec,children};
  });
  for(const child of allChildren){
   if(used.has(child.id)||shopGroup?.children?.some(c=>c.id===child.id))continue;
   groups[7].children.push({...child,priorityId:"p8"});used.add(child.id);
  }
  if(shopGroup)groups.push({...shopGroup,name:"ค่าใช้จ่ายร้านค้า"});
  db.categories=groups;
  const oldPriorities=db.priorities||seed.priorities||[];
  db.priorities=specs.map((spec,i)=>{
   const old=oldPriorities.find(p=>p.id===spec.priorityId)||{};
   return {...old,id:spec.priorityId,rank:"P"+(i+1),name:spec.name,description:[
    "ค่าอาหาร น้ำดื่ม และสาธารณูปโภคที่ต้องใช้ในชีวิตประจำวัน",
    "ภาระผ่อนชำระและหนี้ที่ต้องรับผิดชอบ",
    "ค่าใช้จ่ายสำหรับครอบครัวและผู้ที่ต้องดูแล",
    "ค่าใช้จ่ายเพื่อสุขภาพ การรักษา และการป้องกันความเสี่ยง",
    "ค่าใช้จ่ายเกี่ยวกับที่อยู่อาศัยและยานพาหนะ",
    "ค่าเรียนรู้ เพิ่มทักษะ และพัฒนาความสามารถ",
    "เงินออม เงินสำรองฉุกเฉิน และเงินลงทุน",
    "ค่าใช้จ่ายเพื่อความสุข งานอดิเรก และสังคม"
   ][i],color:spec.color,budget:Number(old.budget)||0,spent:Number(old.spent)||0};
  });
  db.priorityCategoryVersion=1;
 }else{
  db.priorities||=structuredClone(seed.priorities||[]);
 }
 // Apply one clearly separated palette to the eight linked category groups.
 if(db.priorityColorVersion!==3){
  const priorityPalette=["#0EA5E9","#F43F5E","#949494","#14B8A6","#FACC15","#F97316","#84CC16","#6366F1"];
  for(const group of db.categories||[]){
   const index=Number(String(group.priorityId||"").replace("p",""))-1;
   if(index>=0&&index<priorityPalette.length)group.color=priorityPalette[index];
  }
  db.priorityColorVersion=3;
 }
 // Backfill sample times into previously saved local transactions that predate the time column.
for(const sample of seed.transactions){const saved=db.transactions.find(t=>t.id===sample.id);if(saved&&!saved.time)saved.time=sample.time}
for(const item of db.transactions){if(!item.time)item.time="09:00"}
localStorage.setItem(KEY,JSON.stringify(db));
applyTheme(localStorage.getItem("flowmoney.theme")||"dark");document.querySelectorAll('input[name="theme"]').forEach(input=>input.addEventListener("change",()=>{if(input.checked)applyTheme(input.value)}));$("#boot").remove();$("#app").hidden=false;$("#today").textContent=new Intl.DateTimeFormat("th-TH",{dateStyle:"medium"}).format(new Date());$("#clock").textContent=new Intl.DateTimeFormat("th-TH",{hour:"2-digit",minute:"2-digit"}).format(new Date());$("#app").addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b){if(b.dataset.open==="assistant"){const panel=$("#ai-chat-panel");panel.hidden=!panel.hidden;if(!panel.hidden)panel.querySelector("input[name=message]").focus();}else openWindow(b.dataset.open);}if(e.target.closest("[data-chat-close]"))$("#ai-chat-panel").hidden=true;if(e.target.closest('[data-action="reset"]')&&confirm("คืนค่าข้อมูลตัวอย่างทั้งหมด?")){db=structuredClone(seed);persist();drawWindows();toast("คืนค่าข้อมูลตัวอย่างแล้ว")}});$("#ai-chat-panel").hidden=true;$("#ai-chat-panel").querySelector("[data-chat-form]").onsubmit=e=>{e.preventDefault();chatSend(e.currentTarget)};$("#ai-chat-panel").querySelector("[data-receipt-pick]").onclick=()=>$("#receipt-file").click();$("#receipt-file").onchange=e=>{const file=e.target.files?.[0];if(file)processReceipt(file)};const saved=loadLayout();try{const cols=JSON.parse(localStorage.getItem("flowmoney.workspace.columns.v1"));if(Array.isArray(cols)&&cols.length===2)columnWidths=cols.map(v=>Number.isFinite(v)?v:null)}catch{}if(Array.isArray(saved)&&saved.length){windows=saved.filter(w=>w&&typeof w==="object"&&definitions[w.id]);active=windows.find(w=>!w.minimized)?.id||null;z=windows.length+10;drawWindows()}else{openWindow("dashboard");openWindow("transactions")} }
try{start()}catch(error){
 console.error("FlowMoney startup failed:",error);
 const boot=$("#boot"),app=$("#app");
 if(boot)boot.textContent="เปิด Workspace ไม่สำเร็จ: "+(error?.message||"เกิดข้อผิดพลาด")+" · เปิด Developer Console เพื่อดูรายละเอียด";
 if(app)app.hidden=true;
}
window.addEventListener("beforeunload",saveLayout);