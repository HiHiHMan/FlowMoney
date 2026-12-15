let apiKey="";
let running=false;
let syncStatus="พร้อมดึงข้อมูล";
let syncProgress="";
let queueState={};
let queueTotal=0;
let queueCompleted=0;
let queueBatch=0;
let stockDefaultsNeedSave=false;
const BATCH_SIZE=7,MINUTE_MS=61000,DAILY_LIMIT=800;
const INITIAL_SYMBOLS=["MSFT","AAPL","GOOGL","NVDA","META","AVGO","MU","AMZN","ORCL","JPM","DUOL","CART","ETOR","CRCL","ARM","NXT","CAVA","ODD","ONON","VIK","ANT","WWB","VVVV","MDRN","ASPE","BBTX","LYCA","CTY","AMRO","IAM","LLY","ISRG","BSX","ABT","GILD","CL","ULTA","ELF"];
const LEGACY_SYMBOLS=["MSFT","GOOGL","AMZN","NVDA","JPM","V","LLY"];
const money=n=>Number.isFinite(Number(n))?"$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):"—";
const number=n=>Number(n||0).toLocaleString("en-US");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeSymbol=s=>String(s||"").trim().toUpperCase();
function ensure(db){
 const current=Array.isArray(db.stockWatchlist)?db.stockWatchlist:[];
 if(current.length!==INITIAL_SYMBOLS.length||INITIAL_SYMBOLS.some((symbol,index)=>current[index]!==symbol)){
  db.stockWatchlist=INITIAL_SYMBOLS.slice();stockDefaultsNeedSave=true;
 }
 if(!db.stockQuotes||typeof db.stockQuotes!=="object"||Array.isArray(db.stockQuotes))db.stockQuotes={};
 if(!db.stockUsage||typeof db.stockUsage!=="object")db.stockUsage={date:new Date().toISOString().slice(0,10),credits:0};
 if(db.stockUsage.date!==new Date().toISOString().slice(0,10))db.stockUsage={date:new Date().toISOString().slice(0,10),credits:0};
}
function quotePosition(q){
 const low=Number(q?.fifty_two_week?.low),high=Number(q?.fifty_two_week?.high),close=Number(q?.close);
 return low>0&&high>low&&Number.isFinite(close)?Math.max(0,Math.min(100,(close-low)/(high-low)*100)):0;
}
let stockSort="default";
function renderStockQueue(db){
 const symbols=db.stockWatchlist||[],total=symbols.length,groups=[];
 for(let i=0;i<symbols.length;i+=BATCH_SIZE){
  const batch=symbols.slice(i,i+BATCH_SIZE),batchNo=Math.floor(i/BATCH_SIZE)+1;
  const states=batch.map(s=>queueState[s]||"waiting"),done=states.filter(s=>s==="success").length;
  const active=states.includes("loading"),failed=states.includes("failed");
  const state=active?"กำลังดึงข้อมูล":failed?"มีรายการผิดพลาด":done===batch.length?"เสร็จแล้ว":"รอคิว";
  const cls=active?"is-active":failed?"is-failed":done===batch.length?"is-done":"";
  groups.push('<div class="stock-queue-batch '+cls+'"><div class="stock-queue-batch-head"><b>ชุดที่ '+String(batchNo).padStart(2,"0")+'</b><span>'+state+'</span><small>'+done+' / '+batch.length+'</small></div><div class="stock-queue-items">'+batch.map(symbol=>{
   const status=queueState[symbol]||"waiting",label=status==="success"?"สำเร็จ":status==="loading"?"กำลังดึง":status==="failed"?"ผิดพลาด":"รอคิว";
   return '<span class="stock-queue-item '+status+'"><i></i><b>'+esc(symbol)+'</b><small>'+label+'</small></span>';
  }).join("")+'</div></div>');
 }
 const percent=total?Math.round(queueCompleted/total*100):0;
 return '<section class="stock-queue-panel"><div class="stock-queue-heading"><div><b>ลำดับการดึงข้อมูล</b><small>จัดคิวตามลำดับหุ้น · ทำงานทีละชุด</small></div><span>'+queueCompleted+' / '+total+' หุ้น</span></div><div class="stock-queue-progress"><i style="width:'+percent+'%"></i></div><div class="stock-queue-meta"><span>ความคืบหน้า '+percent+'%</span><span>'+(queueBatch?"ชุดที่ "+queueBatch+" จาก "+Math.ceil(total/BATCH_SIZE)+" ชุด":"ทั้งหมด "+Math.ceil(total/BATCH_SIZE)+" ชุด")+'</span></div><div class="stock-queue-batches">'+(groups.join("")||'<div class="stock-queue-empty">เพิ่มหุ้นในรายการเพื่อสร้างคิวดึงข้อมูล</div>')+'</div></section>';
}
function renderStockWindow(db){
 ensure(db);
 const symbols=INITIAL_SYMBOLS,quotes=db.stockQuotes,usage=db.stockUsage;
 const availableCount=symbols.filter(symbol=>quotes[symbol]&&Number.isFinite(Number(quotes[symbol].close))).length;
 const lastUpdate=symbols.map(s=>quotes[s]?.fetchedAt).filter(Boolean).sort().at(-1);
 const cards=symbols.map(symbol=>{
  const q=quotes[symbol],change=Number(q?.percent_change),hasQuote=q&&Number.isFinite(Number(q.close));
  const low=Number(q?.fifty_two_week?.low),high=Number(q?.fifty_two_week?.high),close=Number(q?.close);
  const pct=low>0&&high>low&&hasQuote?Math.max(0,Math.min(100,(close-low)/(high-low)*100)):0;
  const compactVolume=n=>Number(n||0)>=1e6?(Number(n)/1e6).toFixed(1)+"M":number(n);
  return '<article class="stock-mini-card" data-symbol="'+esc(symbol)+'" data-name="'+esc(q?.name||"")+'" data-change="'+(hasQuote?change:0)+'" data-price="'+(hasQuote?close:0)+'">'+
   '<div class="stock-card-top"><div class="stock-card-identity"><span class="stock-symbol-icon">'+esc(symbol.slice(0,2))+'</span><div class="stock-card-names"><b>'+esc(symbol)+'</b><small title="'+esc(q?.name||"")+'">'+esc(q?.name||"รอข้อมูลจาก API")+'</small></div></div><div class="stock-card-actions"><span class="stock-exchange">'+esc(q?.exchange||"—")+'</span><button type="button" class="stock-remove" data-stock-remove="'+esc(symbol)+'" title="นำหุ้นออก" aria-label="นำ '+esc(symbol)+' ออกจากรายการ">×</button></div></div>'+
   '<div class="stock-price-line"><div><strong>'+(hasQuote?money(close):"—")+'</strong><small>'+(hasQuote?"ราคาปิดล่าสุด":"ยังไม่มีข้อมูลราคา")+'</small></div><span class="stock-change '+(hasQuote?(change>=0?"is-up":"is-down"):"is-wait")+'">'+(hasQuote?(change>=0?"▲ +":"▼ ")+change.toFixed(2)+"%":"รอข้อมูล")+'</span></div>'+
   '<div class="stock-range-title"><span>ช่วงราคา 52 สัปดาห์</span><b>'+(hasQuote&&high>low?pct.toFixed(0)+"%":"—")+'</b></div><div class="stock-range-track"><i style="width:'+(hasQuote?pct:0)+'%"></i></div>'+
   '<div class="stock-range-values"><span>'+money(low)+'</span><span>'+money(high)+'</span></div>'+
   '<div class="stock-card-footer"><span>Volume <b>'+(hasQuote?compactVolume(q.volume):"—")+'</b></span><span>Prev. close <b>'+(hasQuote?money(q.previous_close):"—")+'</b></span></div>'+
  '</article>';
 }).join("");
 return '<section class="stock-page" data-stock-app>'+
  '<header class="stock-page-heading"><div><h2>หุ้นที่ติดตาม</h2><div class="stock-page-sub">Stock Watchlist · ภาพรวมราคาหุ้นในรายการของคุณ</div></div><div class="stock-updated">'+(lastUpdate?"ข้อมูลจาก Firebase "+availableCount+" / 38 หุ้น · อัปเดตล่าสุด "+new Date(lastUpdate).toLocaleString("th-TH"):"ข้อมูลจาก Firebase "+availableCount+" / 38 หุ้น · ยังไม่มีข้อมูลราคา")+'</div></header>'+
  '<section class="stock-api-panel"><div class="stock-api-head"><div><b>การเชื่อมต่อ API</b><small>ใส่ API Key เพื่อเริ่มดึงข้อมูล · ระบบจะไม่บันทึก API Key</small></div><span class="stock-sync-indicator '+(running?"is-running":"")+'">'+(running?"กำลังทำงาน":"พร้อมใช้งาน")+'</span></div>'+
  '<div class="stock-api-controls"><label class="stock-key-field"><span>API Key</span><input type="password" autocomplete="off" spellcheck="false" data-stock-key placeholder="วาง Twelve Data API Key ที่นี่" value="'+esc(apiKey)+'"></label><button type="button" class="btn primary" data-stock-refresh '+(running?"disabled":"")+'>'+(running?"กำลังดึงข้อมูล…":"↻ อัปเดตราคาทั้งหมด")+'</button></div>'+
  '<div class="stock-sync-status">'+esc(syncStatus)+(syncProgress?" · "+esc(syncProgress):"")+'</div><div class="stock-quota-track"><i style="width:'+Math.min(100,usage.credits/DAILY_LIMIT*100)+'%"></i></div><div class="stock-quota-meta"><span>โควตาวันนี้ '+number(usage.credits)+' / '+number(DAILY_LIMIT)+' Credits</span><span>ชุดละ '+BATCH_SIZE+' หุ้น · เว้น 61 วินาที</span></div></section>'+
  renderStockQueue(db)+
  '<div class="stock-tools"><label class="stock-search"><span>⌕</span><input type="search" data-stock-search placeholder="ค้นหาชื่อหุ้น หรือ Symbol เช่น MSFT"></label><select data-stock-sort aria-label="เรียงลำดับหุ้น"><option value="default" '+(stockSort==="default"?"selected":"")+'>เรียงตามรายการ</option><option value="change" '+(stockSort==="change"?"selected":"")+'>เปอร์เซ็นต์เปลี่ยนแปลง</option><option value="price" '+(stockSort==="price"?"selected":"")+'>ราคาสูงไปต่ำ</option><option value="symbol" '+(stockSort==="symbol"?"selected":"")+'>ชื่อหุ้น A–Z</option></select><label class="stock-add-field"><input data-stock-add-input placeholder="Symbol เช่น AAPL, ASML"><button type="button" class="stock-add-button" data-stock-add>＋ เพิ่มหุ้น</button></label></div>'+
  '<div class="stock-list-heading"><b>รายการหุ้น</b><span data-stock-count>แสดง '+symbols.length+' รายการ</span></div>'+
  '<div class="stock-mini-grid" data-stock-grid>'+(cards||'<div class="stock-empty">ยังไม่มีหุ้นในรายการ · เพิ่ม Symbol เพื่อเริ่มต้น</div>')+'</div>'+
  '<div class="stock-footnote">ราคาเป็น USD · ข้อมูลอ้างอิงจาก Twelve Data · API Key อยู่ในหน่วยความจำของหน้านี้เท่านั้น</div></section>';
}
function bindStockWindow(root,db,persist,toast,drawWindows){
 const page=root.querySelector("[data-stock-app]");if(!page)return;ensure(db);if(stockDefaultsNeedSave){stockDefaultsNeedSave=false;persist();}
 const keyInput=page.querySelector("[data-stock-key]");
 if(keyInput)keyInput.addEventListener("input",()=>{apiKey=keyInput.value.trim()});
 const search=page.querySelector("[data-stock-search]");
 const sort=page.querySelector("[data-stock-sort]");
 const filterCards=()=>{
  const query=String(search?.value||"").trim().toLowerCase();
  const cards=[...page.querySelectorAll(".stock-mini-card")];
  let visible=cards.filter(card=>(card.dataset.symbol+" "+card.dataset.name).toLowerCase().includes(query));
  if(stockSort==="change")visible.sort((a,b)=>Number(b.dataset.change)-Number(a.dataset.change));
  if(stockSort==="price")visible.sort((a,b)=>Number(b.dataset.price)-Number(a.dataset.price));
  if(stockSort==="symbol")visible.sort((a,b)=>a.dataset.symbol.localeCompare(b.dataset.symbol));
  const grid=page.querySelector("[data-stock-grid]");
  visible.forEach(card=>grid.appendChild(card));
  cards.filter(card=>!visible.includes(card)).forEach(card=>card.hidden=true);
  visible.forEach(card=>card.hidden=false);
  const count=page.querySelector("[data-stock-count]");
  if(count)count.textContent="แสดง "+visible.length+" จาก "+cards.length+" รายการ";
 };
 search?.addEventListener("input",filterCards);
 sort?.addEventListener("change",()=>{stockSort=sort.value;filterCards()});
 page.querySelector("[data-stock-add]")?.addEventListener("click",()=>{
  const input=page.querySelector("[data-stock-add-input]"),values=String(input?.value||"").split(/[\s,;]+/).map(safeSymbol).filter(Boolean);
  const valid=values.filter(s=>/^[A-Z][A-Z0-9.-]{0,9}$/.test(s)),added=valid.filter(s=>!db.stockWatchlist.includes(s));
  if(!valid.length){toast("กรุณาระบุ Symbol หุ้นให้ถูกต้อง");return}
  if(!added.length){toast("หุ้นเหล่านี้อยู่ในรายการแล้ว");return}
  db.stockWatchlist.push(...added);persist();drawWindows();
 });
 page.querySelector("[data-stock-add-input]")?.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();page.querySelector("[data-stock-add]")?.click()}});
 page.querySelectorAll("[data-stock-remove]").forEach(button=>button.addEventListener("click",()=>{
  const symbol=button.dataset.stockRemove;db.stockWatchlist=db.stockWatchlist.filter(s=>s!==symbol);delete db.stockQuotes[symbol];persist();drawWindows();
 }));
 page.querySelector("[data-stock-refresh]")?.addEventListener("click",()=>runStockQueue(db,persist,toast,drawWindows));
}
async function runStockQueue(db,persist,toast,drawWindows){
 if(running)return;
 if(!apiKey){toast("กรุณาใส่ Twelve Data API Key ก่อน");return}
 ensure(db);
 const today=new Date().toISOString().slice(0,10);
 let used=db.stockUsage.date===today?Number(db.stockUsage.credits)||0:0;
 const queue=INITIAL_SYMBOLS.slice();
 if(!queue.length){toast("ยังไม่มีหุ้นในรายการ");return}
 if(used>=DAILY_LIMIT){syncStatus="โควตาวันนี้ครบ 800 Credits แล้ว";drawWindows();return}
 running=true;queueTotal=queue.length;queueCompleted=0;queueBatch=0;
 queueState=Object.fromEntries(queue.map(symbol=>[symbol,"waiting"]));
 syncStatus="กำลังเริ่มคิวดึงข้อมูล";syncProgress="0 / "+queueTotal;drawWindows();
 const failed=[];
 const freshQuotes={};
 const recordUsage=async(response,batchLength)=>{
  const raw=response.headers.get("api-credits-used");
  const reported=raw===null?NaN:Number(raw);
  used+=Number.isFinite(reported)&&reported>=0?reported:batchLength;
  db.stockUsage={date:today,credits:used};
  const saved=await persist();
  if(!saved)throw new Error("บันทึกโควตาการใช้งานลง Firebase ไม่สำเร็จ");
 };
 try{
  while(queue.length){
   const remaining=DAILY_LIMIT-used;
   if(remaining<=0){syncStatus="หยุดดึงข้อมูล: โควตาประจำวันครบแล้ว";break}
   const batch=queue.splice(0,Math.min(BATCH_SIZE,remaining));
   queueBatch++;
   batch.forEach(symbol=>queueState[symbol]="loading");
   syncStatus="กำลังดึงข้อมูลชุดที่ "+queueBatch;
   syncProgress=queueCompleted+" / "+queueTotal;
   drawWindows();
   const params=new URLSearchParams({symbol:batch.join(",")});
   let response,payload={};
   try{
    response=await fetch("https://api.twelvedata.com/quote?"+params.toString(),{
     method:"GET",
     headers:{Authorization:"apikey "+apiKey,Accept:"application/json"}
    });
    try{payload=await response.json()}catch{payload={message:"รูปแบบข้อมูลจาก API ไม่ถูกต้อง"}}
   }catch(error){
    batch.forEach(symbol=>{queueState[symbol]="failed";failed.push(symbol)});
    await recordUsage({headers:{get:()=>null}},batch.length);
    throw error;
   }
   await recordUsage(response,batch.length);
   const apiError=!response.ok||payload?.status==="error"||Boolean(payload?.code);
   if(apiError){
    batch.forEach(symbol=>{queueState[symbol]="failed";failed.push(symbol)});
    const limited=response.status===429||Number(payload?.code)===429;
    syncStatus=limited
     ?"API จำกัดการเรียก (429) · หยุดคิวเพื่อรอรอบถัดไป"
     :"ชุดที่ "+queueBatch+" ดึงไม่สำเร็จ: "+(payload?.message||("HTTP "+response.status));
    if(limited)break;
   }else{
    for(const symbol of batch){
     const quote=payload?.[symbol]||(batch.length===1&&payload?.symbol?payload:null);
     const validQuote=quote&&typeof quote==="object"&&quote.close!==undefined&&quote.close!==null&&!quote.status&&!quote.code;
     if(validQuote){
      freshQuotes[symbol]={...quote,symbol,fetchedAt:new Date().toISOString()};
      queueState[symbol]="success";queueCompleted++;
     }else{
      queueState[symbol]="failed";failed.push(symbol);
     }
    }
    syncStatus="ดึงข้อมูลสำเร็จ "+queueCompleted+" / "+queueTotal+" หุ้น";
   }
   syncProgress=queueCompleted+" / "+queueTotal;
   drawWindows();
   if(queue.length&&used<DAILY_LIMIT)await new Promise(resolve=>setTimeout(resolve,MINUTE_MS));
  }
  queue.forEach(symbol=>{if(queueState[symbol]==="waiting"){queueState[symbol]="failed";failed.push(symbol)}});
  if(failed.length||queueCompleted!==queueTotal){
   syncStatus="อัปเดตไม่ครบ · สำเร็จ "+queueCompleted+" / "+queueTotal+" หุ้น · ไม่สำเร็จ "+failed.length+" หุ้น · เก็บข้อมูลเดิมไว้";
   toast("อัปเดตไม่ครบ 38 ตัว · ข้อมูลเดิมยังไม่ถูกแทนที่");
  }else{
   // Replace the complete quote set in one Firebase workspace save.
   // This removes every stale quote and keeps only the fresh 38-symbol result.
   db.stockWatchlist=INITIAL_SYMBOLS.slice();
   const previousQuotes=db.stockQuotes;
   db.stockQuotes=freshQuotes;
   const saved=await persist();
   if(saved){
    syncStatus="อัปเดตหุ้นครบแล้ว "+queueCompleted+" / 38 หุ้น · บันทึก Firebase สำเร็จ";
    toast("อัปเดตและบันทึกหุ้นครบทั้ง 38 ตัวลง Firebase แล้ว");
   }else{
    db.stockQuotes=previousQuotes;
    syncStatus="ดึงข้อมูลครบแล้ว แต่บันทึก Firebase ไม่สำเร็จ · ข้อมูลเดิมยังคงอยู่";
    toast("บันทึก stockQuotes ลง Firebase ไม่สำเร็จ");
   }
  }
 }catch(error){
  console.error("Stock quote update failed:",error);
  queue.forEach(symbol=>{if(queueState[symbol]==="waiting"){queueState[symbol]="failed";failed.push(symbol)}});
  syncStatus="การเชื่อมต่อขัดข้อง: "+(error?.message||"ไม่ทราบสาเหตุ");
  toast("อัปเดตไม่สำเร็จ · ตรวจสอบ API และ Firebase อีกครั้ง");
 }finally{
  running=false;syncProgress="";drawWindows();
 }
}
export {renderStockWindow,bindStockWindow};
