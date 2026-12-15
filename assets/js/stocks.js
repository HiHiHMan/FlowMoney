let apiKey="";
let running=false;
let syncStatus="พร้อมดึงข้อมูล";
let syncProgress="";
const BATCH_SIZE=7,MINUTE_MS=61000,DAILY_LIMIT=800;
const INITIAL_SYMBOLS=["MSFT","GOOGL","AMZN","NVDA","JPM","V","LLY"];
const money=n=>Number.isFinite(Number(n))?"$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):"—";
const number=n=>Number(n||0).toLocaleString("en-US");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeSymbol=s=>String(s||"").trim().toUpperCase();
function ensure(db){
 if(!Array.isArray(db.stockWatchlist))db.stockWatchlist=INITIAL_SYMBOLS.slice();
 if(!db.stockQuotes||typeof db.stockQuotes!=="object")db.stockQuotes={};
 if(!db.stockUsage||typeof db.stockUsage!=="object")db.stockUsage={date:new Date().toISOString().slice(0,10),credits:0};
 if(db.stockUsage.date!==new Date().toISOString().slice(0,10))db.stockUsage={date:new Date().toISOString().slice(0,10),credits:0};
}
function quotePosition(q){
 const low=Number(q?.fifty_two_week?.low),high=Number(q?.fifty_two_week?.high),close=Number(q?.close);
 return low>0&&high>low&&Number.isFinite(close)?Math.max(0,Math.min(100,(close-low)/(high-low)*100)):0;
}
function renderStockWindow(db){
 ensure(db);
 const symbols=db.stockWatchlist,quotes=db.stockQuotes;
 const cards=symbols.map(symbol=>{
  const q=quotes[symbol],change=Number(q?.percent_change),hasQuote=q&&Number.isFinite(Number(q.close)),up=change>=0,pct=quotePosition(q);
  return '<article class="stock-mini-card"><div class="stock-card-head"><div class="stock-card-identity"><span class="stock-symbol-icon">'+esc(symbol.slice(0,2))+'</span><div class="stock-card-names"><b>'+esc(symbol)+'</b><small title="'+esc(q?.name||"")+'">'+esc(q?.name||"รอข้อมูลจาก API")+'</small></div></div><button type="button" class="stock-remove" data-stock-remove="'+esc(symbol)+'" title="นำหุ้นออก">×</button></div>'+
   '<div class="stock-price-line"><div><strong>'+(hasQuote?money(q.close):"—")+'</strong><small>ราคาล่าสุด · USD</small></div><span class="stock-change '+(up?"is-up":"is-down")+'">'+(hasQuote?(up?"+":"")+change.toFixed(2)+"%":"รอราคา")+'</span></div>'+
   '<div class="stock-range-title"><span>ช่วงราคา 52 สัปดาห์</span><b>'+(hasQuote&&q.fifty_two_week?pct.toFixed(0)+"%":"—")+'</b></div><div class="stock-range-track"><i style="width:'+(hasQuote?pct:0)+'%"></i></div>'+
   '<div class="stock-range-values"><span>'+money(q?.fifty_two_week?.low)+'</span><span>'+money(q?.fifty_two_week?.high)+'</span></div>'+
   '<div class="stock-card-footer"><span>Volume <b>'+(hasQuote?number(q.volume):"—")+'</b></span><span>Prev. close <b>'+(hasQuote?money(q.previous_close):"—")+'</b></span></div>'+
   '<div class="stock-card-meta"><span>'+esc(q?.exchange||"—")+'</span><span>'+esc(q?.datetime||"ยังไม่อัปเดต")+'</span></div></article>';
 }).join("");
 const usage=db.stockUsage,lastUpdate=Object.values(quotes).map(q=>q?.fetchedAt).filter(Boolean).sort().at(-1);
 return '<section class="stock-page" data-stock-app><div class="stock-page-heading"><div><h2>หุ้นที่ติดตาม</h2><div class="subline">ติดตามราคาและช่วงราคา 52 สัปดาห์ในรูปแบบ Mini Card</div></div><span class="stock-market-status"><i></i> ข้อมูลจาก Twelve Data</span></div>'+
 '<div class="stock-summary"><div><small>หุ้นทั้งหมด</small><b>'+symbols.length+'</b></div><div><small>ราคาปรับขึ้น</small><b class="stock-positive">'+symbols.filter(s=>Number(quotes[s]?.percent_change)>0).length+'</b></div><div><small>ราคาปรับลง</small><b class="stock-negative">'+symbols.filter(s=>Number(quotes[s]?.percent_change)<0).length+'</b></div><div><small>ใช้โควตาวันนี้</small><b>'+number(usage.credits)+' <small>/ 800</small></b></div></div>'+
 '<section class="stock-api-panel"><div class="stock-api-head"><div><b>การเชื่อมต่อ API</b><small>ใส่ API Key ของคุณเพื่อเริ่มดึงข้อมูล · ระบบจะไม่บันทึก API Key</small></div><span class="stock-sync-indicator '+(running?"is-running":"")+'">'+(running?"กำลังทำงาน":"พร้อมใช้งาน")+'</span></div>'+
 '<div class="stock-api-controls"><label class="stock-key-field"><span>API Key</span><input type="password" autocomplete="off" spellcheck="false" data-stock-key placeholder="วาง Twelve Data API Key ที่นี่" value="'+esc(apiKey)+'"></label><button type="button" class="btn primary" data-stock-refresh '+(running?"disabled":"")+'>'+(running?"กำลังดึงข้อมูล…":"↻ อัปเดตราคาทั้งหมด")+'</button></div>'+
 '<div class="stock-sync-status" data-stock-status>'+esc(syncStatus)+(syncProgress?" · "+esc(syncProgress):"")+'</div><div class="stock-quota-track"><i style="width:'+Math.min(100,usage.credits/DAILY_LIMIT*100)+'%"></i></div><div class="stock-quota-meta"><span>โควตาประจำวัน '+number(usage.credits)+' / '+number(DAILY_LIMIT)+' Credits</span><span>สูงสุด '+BATCH_SIZE+' หุ้นต่อรอบ · เว้น 61 วินาที</span></div></section>'+
 '<div class="stock-list-toolbar"><label class="stock-search"><span>⌕</span><input type="search" data-stock-search placeholder="ค้นหา Symbol หรือชื่อบริษัท"></label><label class="stock-add-field"><input data-stock-add-input placeholder="เพิ่มหุ้น เช่น AAPL, ASML, PLTR"><button type="button" class="btn" data-stock-add>＋ เพิ่ม</button></label></div>'+
 '<div class="stock-list-heading"><b>รายการหุ้น</b><span>'+symbols.length+' รายการ · อัปเดตล่าสุด '+(lastUpdate?new Date(lastUpdate).toLocaleString("th-TH"):"ยังไม่มีข้อมูล")+'</span></div>'+
 '<div class="stock-mini-grid" data-stock-grid>'+(cards||'<div class="empty">ยังไม่มีหุ้นในรายการ · เพิ่ม Symbol เพื่อเริ่มต้น</div>')+'</div><div class="stock-footnote">ราคาเป็น USD · ข้อมูลอาจล่าช้าตามแพ็กเกจ API · API Key จะอยู่ในหน่วยความจำของหน้านี้เท่านั้น</div></section>';
}
function bindStockWindow(root,db,persist,toast,drawWindows){
 const page=root.querySelector("[data-stock-app]");if(!page)return;ensure(db);
 const keyInput=page.querySelector("[data-stock-key]");
 if(keyInput)keyInput.addEventListener("input",()=>{apiKey=keyInput.value.trim()});
 const search=page.querySelector("[data-stock-search]");
 search?.addEventListener("input",()=>{const query=search.value.trim().toLowerCase();page.querySelectorAll(".stock-mini-card").forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(query)})});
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
 if(running)return;if(!apiKey){toast("กรุณาใส่ Twelve Data API Key ก่อน");return}
 ensure(db);const today=new Date().toISOString().slice(0,10);let used=db.stockUsage.date===today?Number(db.stockUsage.credits)||0:0;
 const queue=db.stockWatchlist.slice();if(!queue.length){toast("ยังไม่มีหุ้นในรายการ");return}
 if(used>=DAILY_LIMIT){syncStatus="โควตาวันนี้ครบ 800 Credits แล้ว";drawWindows();return}
 running=true;syncStatus="กำลังเริ่มคิวดึงข้อมูล";syncProgress="0 / "+queue.length;drawWindows();
 let completed=0,failed=[];
 try{
  while(queue.length){
   const remaining=DAILY_LIMIT-used;if(remaining<=0){syncStatus="หยุดดึงข้อมูล: โควตาประจำวันครบแล้ว";break}
   const batch=queue.splice(0,Math.min(BATCH_SIZE,remaining));
   syncStatus="กำลังดึงข้อมูลรอบ "+(Math.floor(completed/BATCH_SIZE)+1);syncProgress=completed+" / "+(completed+batch.length+queue.length);drawWindows();
   const url="https://api.twelvedata.com/quote?symbol="+encodeURIComponent(batch.join(","))+"&apikey="+encodeURIComponent(apiKey);
   const response=await fetch(url);let payload={};try{payload=await response.json()}catch{}
   if(!response.ok||payload.status==="error"||payload.code){
    syncStatus=(response.status===429||Number(payload.code)===429)?"API จำกัดการเรียก (429) · หยุดคิวเพื่อป้องกันการเรียกซ้ำ":"ดึงข้อมูลไม่สำเร็จ: "+(payload.message||("HTTP "+response.status));
    failed.push(...batch);break;
   }
   for(const symbol of batch){
    const quote=payload[symbol]||(batch.length===1&&payload.symbol?payload:null);
    if(quote&&quote.close!==undefined&&!quote.status)db.stockQuotes[symbol]={...quote,symbol,fetchedAt:new Date().toISOString()};
    else failed.push(symbol);
   }
   used+=batch.length;db.stockUsage={date:today,credits:used};completed+=batch.length;persist();
   syncStatus="ดึงข้อมูลแล้ว "+completed+" หุ้น"+(failed.length?" · มีรายการที่ต้องลองใหม่":"");syncProgress=completed+" / "+(completed+queue.length);drawWindows();
   if(queue.length&&used<DAILY_LIMIT)await new Promise(resolve=>setTimeout(resolve,MINUTE_MS));
  }
  if(queue.length)failed.push(...queue);
  if(failed.length){syncStatus="เสร็จบางส่วน · รอดึงใหม่ "+failed.length+" หุ้น";toast("ดึงข้อมูลบางส่วนสำเร็จ · ตรวจสอบรายการที่รอดึงใหม่")}
  else{syncStatus="อัปเดตหุ้นครบแล้ว";toast("อัปเดตราคาหุ้นเรียบร้อยแล้ว")}
 }catch(error){console.error("Stock quote update failed:",error);syncStatus="เกิดข้อผิดพลาดในการเชื่อมต่อ: "+(error?.message||"ไม่ทราบสาเหตุ");toast("ดึงข้อมูลหุ้นไม่สำเร็จ")}
 finally{running=false;syncProgress="";drawWindows()}
}
export {renderStockWindow,bindStockWindow};
