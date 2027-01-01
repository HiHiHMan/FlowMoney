const $=(selector,root=document)=>root.querySelector(selector);
let selectedChip=0,selectedMonth=null;
const uid=()=>Math.random().toString(36).slice(2,10);
const monthNow=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")};
const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const money=value=>new Intl.NumberFormat("th-TH",{style:"currency",currency:"THB",maximumFractionDigits:0}).format(Number(value)||0);
const getPlan=(db,month)=>{db.moneyPlans=Array.isArray(db.moneyPlans)?db.moneyPlans:[];let plan=db.moneyPlans.find(item=>item.month===month);if(!plan){plan={id:uid(),month,budget:0,items:[]};db.moneyPlans.push(plan);}plan.items=Array.isArray(plan.items)?plan.items:[];return plan;};
const sum=(items,field)=>items.reduce((total,item)=>total+((field==="allocated"&&item.marked)?0:Math.max(0,Number(item[field])||0)),0);
const recalculatePlan=plan=>{const items=Array.isArray(plan?.items)?plan.items:[],budget=Math.max(0,Number(plan?.budget)||0),allocated=items.reduce((total,item)=>total+(!item.marked?Math.max(0,Number(item.allocated)||0):0),0),completed=items.reduce((total,item)=>total+(!item.marked&&item.done?Math.max(0,Number(item.allocated)||0):0),0);return {allocated,completed,available:budget-allocated};};
export function renderAllocationGame(db,language="th"){
 const en=language==="en",month=selectedMonth||monthNow(),plan=(db.moneyPlans||[]).find(item=>item.month===month)||{budget:0,items:[]},items=plan.items||[],budget=Math.max(0,Number(plan.budget)||0),summary=recalculatePlan(plan),{allocated,completed,available}=summary;
 const t=(th,eng)=>en?eng:th;
 const excludedGoalNames=new Set(Array.isArray(db.moneyPlanGoalNameExclusions)?db.moneyPlanGoalNameExclusions:[]);const reusableGoalNames=[...new Set((Array.isArray(db.moneyPlans)?db.moneyPlans:[]).flatMap(savedPlan=>Array.isArray(savedPlan?.items)?savedPlan.items.map(savedItem=>String(savedItem?.title||"").trim()).filter(name=>name&&!excludedGoalNames.has(name)):[]))].sort((a,b)=>a.localeCompare(b,language==="en"?"en":"th"));
 const currentBalance=Math.max(0,budget-completed);
 const itemCards=items.map(item=>{const target=Math.max(0,Number(item.target)||0),value=Math.max(0,Number(item.allocated)||0);return `<article class="allocation-item ${item.done?"is-done":""}" data-allocation-drop="${escapeHTML(item.id)}">
 <div class="allocation-item-head"><div><span class="allocation-item-icon" aria-hidden="true"><svg viewBox="0 0 48 40" focusable="false"><path d="M5 12.5A4.5 4.5 0 0 1 9.5 8H39a4 4 0 0 1 4 4v21a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="currentColor" opacity=".16"/><path d="M5 14h34a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M5 14V9.5A4.5 4.5 0 0 1 9.5 5H36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M32 22h11v9H32a4.5 4.5 0 0 1 0-9Z" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="34" cy="26.5" r="1.4" fill="currentColor"/></svg></span><strong>${escapeHTML(item.title)}</strong></div><button type="button" class="allocation-remove" data-allocation-remove="${escapeHTML(item.id)}" aria-label="Remove">×</button></div>
 <div class="allocation-item-amount"><b>${money(target)}</b></div>
 <div class="allocation-item-foot"><div class="allocation-item-checks"><label class="allocation-check"><input type="checkbox" data-allocation-mark="${escapeHTML(item.id)}" ${item.marked?"checked":""}><span>${t("ทำเครื่องหมาย","Mark")}</span></label><label class="allocation-check"><input type="checkbox" data-allocation-done="${escapeHTML(item.id)}" ${item.done?"checked":""}><span>${t("จ่ายแล้ว","Paid")}</span></label></div></div>
 </article>`;}).join("");
 const chips=[100,500,1000,2000,5000].map(value=>`<button type="button" class="allocation-chip ${selectedChip===value?"selected":""}" draggable="true" data-allocation-chip="${value}"><span class="allocation-coin">฿</span><b>${money(value)}</b></button>`).join("");
 return `<div class="allocation-game" data-allocation-game>
 <header class="allocation-heading"><div><h2>${t("เกมจัดสรรเงิน","Money Allocation")}</h2><p>${t("ลากเงินจากกระเป๋าไปวางในเป้าหมายของคุณ","Drag money from your wallet into your goals.")}</p></div><div class="allocation-heading-actions"><button type="button" class="allocation-refresh" data-allocation-refresh><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5M5.6 9a7 7 0 0 1 12-2L20 12M4 12l2.4 5a7 7 0 0 0 12-2"/></svg><span>${t("รีเฟรชข้อมูล","Refresh data")}</span></button><label class="allocation-month"><span>${t("เดือน","Month")}</span><input type="month" data-allocation-month value="${month}"></label></div></header>
 <section class="allocation-wallet"><div><span>${t("เงินตั้งต้น","Starting money")}</span><label class="allocation-budget"><span>฿</span><input type="number" min="0" step="100" data-allocation-budget value="${budget}" aria-label="Starting money"></label></div><div class="allocation-wallet-stats"><div><small>${t("ยังไม่จัดสรร","Available")}</small><b class="is-positive">${money(available)}</b></div><div><small>${t("จัดสรรแล้ว","Allocated")}</small><b>${money(allocated)}</b></div><div><small>${t("จ่ายแล้ว","Paid")}</small><b>${money(completed)}</b></div><div><small>${t("คงเหลือปัจจุบัน","Current balance")}</small><b class="allocation-current-value">${money(currentBalance)}</b></div></div></section>
 <section class="allocation-play-area"><div class="allocation-section-head"><div><h3>${t("กระเป๋าเงิน","Money wallet")}</h3><small>${t("เลือกหรือ ลากจำนวนเงินไปวางในช่องเป้าหมาย","Select or drag an amount into a goal.")}</small></div><span class="allocation-available">${money(available)}</span></div><div class="allocation-chips">${chips}</div>
 <div class="allocation-goal-history-area"><div class="allocation-goal-history" data-allocation-goal-history>${reusableGoalNames.map(name=>`<span class="allocation-goal-history-entry"><button type="button" class="allocation-goal-history-chip" data-allocation-goal-history-name="${escapeHTML(name)}">${escapeHTML(name)}</button><button type="button" class="allocation-goal-history-remove" data-allocation-goal-history-remove="${escapeHTML(name)}" aria-label="${t("ลบชื่อออกจากรายการใช้ซ้ำ","Remove from reusable names")}" title="${t("ลบออกจากรายการใช้ซ้ำ","Remove from reusable names")}">×</button></span>`).join("")}</div></div><form class="allocation-add-form" data-allocation-add><div class="allocation-goal-name-wrap"><input name="title" maxlength="60" autocomplete="off" required placeholder="${t("เลือกชื่อเป้าหมายด้านบน หรือพิมพ์ชื่อใหม่","Choose a goal above or type a new name")}" aria-label="${t("ชื่อเป้าหมาย","Goal name")}"></div><label class="allocation-target-wallet" aria-label="${t("จำนวนเงินเป้าหมาย","Target amount")}"><svg viewBox="0 0 48 40" aria-hidden="true" focusable="false"><path d="M5 14V9.5A4.5 4.5 0 0 1 9.5 5H36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M5 14h34a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M32 22h11v9H32a4.5 4.5 0 0 1 0-9Z" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="34" cy="26.5" r="1.4" fill="currentColor"/></svg><span>฿</span><input name="target" type="number" min="1" step="1" required placeholder="${t("ยอดเป้าหมาย","Target amount")}" aria-label="${t("ยอดเป้าหมายเป็นบาท","Target amount in baht")}"></label><button type="submit" class="btn primary">${t("+ เพิ่มช่อง","＋ Add goal")}</button></form>
 <div class="allocation-section-head allocation-goal-heading"><div><h3>${t("ช่องเป้าหมาย","Your goals")}</h3><small>${t("วางเงินเพื่อเติมยอดที่ต้องการ","Drop money to fill each target.")}</small></div><span>${items.length} ${t("รายการ","items")}</span></div>
 <div class="allocation-goals">${itemCards||`<div class="allocation-empty">${t("ยังไม่มีเป้าหมาย ลองเพิ่มรายการแรกของคุณ","No goals yet. Add your first goal.")}</div>`}</div>
 </section><footer class="allocation-footer"><span>✦ ${t("จัดสรรครบตามแผน รับดาวความสำเร็จเล็ก ๆ","Complete your plan to earn a little star.")}</span><button type="button" data-allocation-reset>${t("คืนเงินที่จัดสรร","Return all money")}</button></footer>
 </div>`;
}
function flyGoalName(source,input,name){
 const from=source.getBoundingClientRect(),to=input.getBoundingClientRect();
 const start={x:from.left+from.width/2,y:from.top+from.height/2},end={x:to.left+Math.min(to.width*.35,110),y:to.top+to.height/2};
 const flyer=source.cloneNode(true);flyer.classList.add("allocation-arc-flight","allocation-goal-name-flight");
 flyer.removeAttribute("data-allocation-goal-history-name");flyer.setAttribute("aria-hidden","true");
 Object.assign(flyer.style,{position:"fixed",left:start.x+"px",top:start.y+"px",width:Math.max(90,from.width)+"px",height:from.height+"px",margin:"0",zIndex:"99999",pointerEvents:"none"});
 document.body.appendChild(flyer);
 input.value=name;input.dispatchEvent(new Event("input",{bubbles:true}));input.focus();
 const finish=()=>{flyer.remove();input.closest(".allocation-goal-name-wrap")?.classList.remove("is-catching");};
 const wrap=input.closest(".allocation-goal-name-wrap");wrap?.classList.add("is-catching");
 if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||!flyer.animate){finish();return;}
 const dx=end.x-start.x,dy=end.y-start.y,lift=Math.min(95,Math.max(45,Math.abs(dx)*.18+Math.abs(dy)*.2));
 flyer.animate([
  {transform:"translate(-50%,-50%) translate(0,0) scale(1)",opacity:1},
  {transform:"translate(-50%,-50%) translate("+dx*.3+"px,"+(dy*.3-lift)+"px) scale(1.06)",opacity:1,offset:.3},
  {transform:"translate(-50%,-50%) translate("+dx*.72+"px,"+(dy*.72-lift*.55)+"px) scale(.94)",opacity:1,offset:.72},
  {transform:"translate(-50%,-50%) translate("+dx+"px,"+dy+"px) scale(.35)",opacity:.12}
 ],{duration:620,easing:"cubic-bezier(.22,.75,.25,1)",fill:"forwards"}).onfinish=finish;
}
function flyChipIntoWallet(source,wallet,amount,onArrive){
 const from=source?.getBoundingClientRect(),to=wallet.getBoundingClientRect();
 const start=from?{x:from.left+from.width/2,y:from.top+from.height/2}:{x:to.left+to.width/2,y:to.top+to.height/2-90};
 const end={x:to.left+to.width/2,y:to.top+to.height/2};
 const flyer=source?.cloneNode(true)||document.createElement("span");
 flyer.classList.add("allocation-arc-flight");
 flyer.removeAttribute("data-allocation-chip");
 flyer.removeAttribute("draggable");
 flyer.setAttribute("aria-hidden","true");
 flyer.style.position="fixed";
 flyer.style.left=start.x+"px";flyer.style.top=start.y+"px";
 flyer.style.width=(from?.width||76)+"px";flyer.style.height=(from?.height||40)+"px";
 flyer.style.margin="0";flyer.style.zIndex="99999";flyer.style.pointerEvents="none";
 document.body.appendChild(flyer);
 wallet.classList.remove("is-catching");
 void wallet.offsetWidth;
 wallet.classList.add("is-catching");
 const finish=()=>{flyer.remove();wallet.classList.remove("is-catching");onArrive?.();};
 if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||!flyer.animate){finish();return;}
 const dx=end.x-start.x,dy=end.y-start.y,lift=Math.min(105,Math.max(55,Math.abs(dx)*.22+Math.abs(dy)*.18));
 flyer.animate([
  {transform:"translate(-50%,-50%) translate(0,0) scale(1)",opacity:1},
  {transform:"translate(-50%,-50%) translate("+dx*.24+"px,"+(dy*.24-lift*.72)+"px) scale(1.08)",opacity:1,offset:.24},
  {transform:"translate(-50%,-50%) translate("+dx*.68+"px,"+(dy*.68-lift)+"px) scale(.92)",opacity:1,offset:.68},
  {transform:"translate(-50%,-50%) translate("+dx+"px,"+dy+"px) scale(.35)",opacity:.15}
 ],{duration:620,easing:"cubic-bezier(.22,.75,.25,1)",fill:"forwards"}).onfinish=finish;
}
export function bindAllocationGame(host,db,persist,toast,drawWindows,language="th",refreshData){
 if(!host)return;
 // Always delegate allocation events from the shared windows root.
 // bindWindows() may be called for both #windows and an individual window;
 // normalizing here prevents the same bubbling drop from being handled twice.
 host=host.closest("#windows")||host;
 host.removeEventListener("click",host._allocationClick);
 host._allocationClick=async event=>{
  const root=event.target.closest("[data-allocation-game]");if(!root||!host.contains(root))return;
  const refresh=event.target.closest("[data-allocation-refresh]");
  if(refresh){if(typeof refreshData!=="function")return;refresh.disabled=true;refresh.classList.add("is-refreshing");try{await refreshData();}finally{refresh.disabled=false;refresh.classList.remove("is-refreshing");}return;}
  const historyRemove=event.target.closest("[data-allocation-goal-history-remove]");
  if(historyRemove){
   const name=historyRemove.dataset.allocationGoalHistoryRemove,previous=Array.isArray(db.moneyPlanGoalNameExclusions)?[...db.moneyPlanGoalNameExclusions]:[];
   db.moneyPlanGoalNameExclusions=[...new Set([...previous,name])];
   if(!await persist()){db.moneyPlanGoalNameExclusions=previous;drawWindows();return;}
   drawWindows();return;
  }
  const historyChip=event.target.closest("[data-allocation-goal-history-name]");
  if(historyChip){
   const input=root.querySelector('input[name="title"]');
   if(input){flyGoalName(historyChip,input,historyChip.dataset.allocationGoalHistoryName);}
   return;
  }
  const chip=event.target.closest("[data-allocation-chip]");
  if(chip){
   const amount=Math.max(0,Number(chip.dataset.allocationChip)||0),wallet=root.querySelector(".allocation-target-wallet");
   if(!amount||!wallet)return;
   selectedChip=0;
   root.querySelectorAll("[data-allocation-chip]").forEach(button=>button.classList.remove("selected"));
   flyChipIntoWallet(chip,wallet,amount,()=>{
    const input=wallet.querySelector('input[name="target"]');
    if(input)input.value=String((Number(input.value)||0)+amount);
   });
   return;
  }
  const remove=event.target.closest("[data-allocation-remove]");
  if(remove){
   event.preventDefault();
   event.stopPropagation();
   const month=root.querySelector("[data-allocation-month]")?.value||monthNow(),plan=getPlan(db,month),id=String(remove.dataset.allocationRemove||""),index=plan.items.findIndex(item=>String(item.id)===id);
   if(index<0)return;
   const removed=plan.items.splice(index,1)[0];
   if(!await persist()){plan.items.splice(index,0,removed);drawWindows();toast(language==="en"?"Could not remove goal":"ลบเป้าหมายไม่สำเร็จ กรุณาลองอีกครั้ง");return;}
   drawWindows();
   return;
  }
  const dropCard=event.target.closest("[data-allocation-drop]");if(dropCard&&Date.now()<(host._allocationSuppressDropClickUntil||0))return;if(dropCard&&selectedChip&&!event.target.closest("button,input,label")){await allocate(root,dropCard.dataset.allocationDrop,selectedChip);return;}
  if(event.target.closest("[data-allocation-reset]")){const month=root.querySelector("[data-allocation-month]")?.value||monthNow(),plan=getPlan(db,month),old=JSON.parse(JSON.stringify(plan));plan.items=plan.items.map(item=>({...item,allocated:0,done:false}));if(!await persist()){Object.assign(plan,old);return;}drawWindows();return;}
 };
 host.addEventListener("click",host._allocationClick);
 host.removeEventListener("change",host._allocationChange);
 host._allocationChange=async event=>{
  const root=event.target.closest("[data-allocation-game]");if(!root||!host.contains(root))return;
  const monthInput=event.target.closest("[data-allocation-month]");
  if(monthInput){selectedMonth=/^\d{4}-\d{2}$/.test(monthInput.value)?monthInput.value:monthNow();const body=root.closest(".window-body");if(body)body.innerHTML=renderAllocationGame(db,language);return;}
  const budgetInput=event.target.closest("[data-allocation-budget]");
  if(budgetInput){const month=root.querySelector("[data-allocation-month]")?.value||monthNow(),plan=getPlan(db,month),old=Number(plan.budget)||0,next=Math.max(0,Number(budgetInput.value)||0);plan.budget=next;if(!await persist()){plan.budget=old;return;}drawWindows();return;}
  const mark=event.target.closest("[data-allocation-mark]");
  if(mark){const month=root.querySelector("[data-allocation-month]")?.value||monthNow(),plan=getPlan(db,month),item=plan.items.find(row=>String(row.id)===String(mark.dataset.allocationMark));if(!item)return;const oldMarked=!!item.marked;item.marked=mark.checked;if(!await persist()){item.marked=oldMarked;drawWindows();return;}if(typeof refreshData==="function")await refreshData({silent:true});else drawWindows();return;}
  const check=event.target.closest("[data-allocation-done]");
  if(check){const month=root.querySelector("[data-allocation-month]")?.value||monthNow(),plan=getPlan(db,month),item=plan.items.find(row=>String(row.id)===String(check.dataset.allocationDone));if(!item)return;const oldDone=!!item.done,oldAllocated=Number(item.allocated)||0;item.done=check.checked;if(check.checked)item.allocated=Math.max(oldAllocated,Math.max(0,Number(item.target)||0));if(!await persist()){item.done=oldDone;item.allocated=oldAllocated;drawWindows();return;}if(typeof refreshData==="function")await refreshData({silent:true});else drawWindows();}
 };
 host.addEventListener("change",host._allocationChange);
 // Reusable goal chips remain visible; typing in the goal name never filters or hides them.
 host.removeEventListener("input",host._allocationGoalHistoryInput);
 host._allocationGoalHistoryInput=null;


 host.removeEventListener("input",host._allocationInput);
 host._allocationInput=event=>{
  const input=event.target.closest("[data-allocation-budget]");if(!input||!host.contains(input))return;
  const root=input.closest("[data-allocation-game]"),month=root?.querySelector("[data-allocation-month]")?.value||monthNow();
  const plan=getPlan(db,month),budget=Math.max(0,Number(input.value)||0);
  plan.budget=budget;
  const allocated=sum(plan.items||[],"allocated"),available=budget-allocated,completed=(plan.items||[]).reduce((total,item)=>total+(!item.marked&&item.done?Math.max(0,Number(item.allocated)||0):0),0),currentBalance=Math.max(0,budget-completed);
  const stats=root.querySelector(".allocation-wallet-stats"),availableValue=money(available);
  const first=stats?.querySelector("div:first-child b");if(first)first.textContent=availableValue;
  const sectionValue=root.querySelector(".allocation-available");if(sectionValue)sectionValue.textContent=availableValue;const currentValue=root.querySelector(".allocation-current-value");if(currentValue)currentValue.textContent=money(currentBalance);
  // Save as the value is typed, not only when the field loses focus.
  host._allocationBudgetSaveQueue=(host._allocationBudgetSaveQueue||Promise.resolve())
   .catch(()=>false).then(()=>persist());
 };
 host.addEventListener("input",host._allocationInput);
 host.removeEventListener("submit",host._allocationSubmit);
 host._allocationSubmit=async event=>{const form=event.target.closest("[data-allocation-add]");if(!form||!host.contains(form))return;event.preventDefault();const root=form.closest("[data-allocation-game]"),month=root.querySelector("[data-allocation-month]")?.value||monthNow(),values=new FormData(form),title=String(values.get("title")||"").trim(),target=Math.max(0,Number(values.get("target"))||0);if(!title||target<=0)return;const plan=getPlan(db,month),old=JSON.parse(JSON.stringify(plan));const remaining=Math.max(0,Number(plan.budget||0)-sum(plan.items,"allocated")),allocated=Math.min(target,remaining);plan.items.push({id:uid(),title,target,allocated,done:false,marked:false});recalculatePlan(plan);if(!await persist()){Object.assign(plan,old);return;}drawWindows();};
 host.addEventListener("submit",host._allocationSubmit);
 host.removeEventListener("dragstart",host._allocationDragStart);
 host._allocationDragStart=event=>{const chip=event.target.closest("[data-allocation-chip]");if(!chip)return;event.dataTransfer.setData("text/plain","");event.dataTransfer.setData("application/x-flowmoney-allocation-chip",chip.dataset.allocationChip);event.dataTransfer.effectAllowed="copy";};
 host.addEventListener("dragstart",host._allocationDragStart);
 host.removeEventListener("dragover",host._allocationDragOver);
 host._allocationDragOver=event=>{if(event.target.closest("[data-allocation-drop],.allocation-target-wallet")){event.preventDefault();event.dataTransfer.dropEffect="copy";}};
 host.addEventListener("dragover",host._allocationDragOver);
 host.removeEventListener("drop",host._allocationPreventWalletNativeDrop,true);
 host._allocationPreventWalletNativeDrop=event=>{if(event.target.closest?.(".allocation-target-wallet"))event.preventDefault();};
 host.addEventListener("drop",host._allocationPreventWalletNativeDrop,true);
 host.removeEventListener("drop",host._allocationDrop);
 host._allocationDrop=async event=>{const wallet=event.target.closest(".allocation-target-wallet"),target=event.target.closest("[data-allocation-drop]");host.querySelectorAll(".allocation-item.drag-over").forEach(item=>item.classList.remove("drag-over"));if(!host.contains(wallet||target))return;event.preventDefault();const amount=Math.max(0,Number(event.dataTransfer.getData("application/x-flowmoney-allocation-chip"))||0);if(!amount)return;if(wallet){host._allocationSuppressWalletClickUntil=Date.now()+800;const source=host.querySelector(`[data-allocation-chip="${amount}"]`);flyChipIntoWallet(source,wallet,amount,()=>{const input=wallet.querySelector('input[name="target"]');if(input)input.value=String((Number(input.value)||0)+amount);});return;}host._allocationSuppressDropClickUntil=Date.now()+900;const root=target.closest("[data-allocation-game]");await allocate(root,target.dataset.allocationDrop,amount);};
 host.addEventListener("drop",host._allocationDrop);
 async function allocate(root,itemId,amount){const month=root.querySelector("[data-allocation-month]")?.value||monthNow(),plan=getPlan(db,month),item=plan.items.find(row=>String(row.id)===String(itemId));if(!item||item.done||item.marked)return;const remaining=Math.max(0,Number(plan.budget)-sum(plan.items,"allocated")),need=Math.max(0,Number(item.target)-Number(item.allocated));const add=Math.min(amount,remaining,need);if(add<=0){toast(language==="en"?"No available money or this goal is full":"เงินไม่พอจัดสรร หรือรายการนี้ครบแล้ว");return;}const old=Number(item.allocated)||0;item.allocated=old+add;if(!await persist()){item.allocated=old;return;}drawWindows();}
}
