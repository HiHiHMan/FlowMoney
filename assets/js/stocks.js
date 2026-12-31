let apiKey="";
let running=false;
let syncStatus="พร้อมดึงข้อมูล";
let syncProgress="";
let queueState={};
let queueTotal=0;
let queueCompleted=0;
let queueBatch=0;
let stockDefaultsNeedSave=false;
const STOCK_PANEL_CACHE_KEY="flowmoney.stockPanelVisibility";
function loadStockPanelVisibility(){
 const defaults={tools:true,queue:true,api:true};
 try{
  const saved=JSON.parse(localStorage.getItem(STOCK_PANEL_CACHE_KEY)||"null");
  return saved&&typeof saved==="object"?{...defaults,...Object.fromEntries(Object.entries(saved).filter(([key,value])=>key in defaults&&typeof value==="boolean"))}:defaults;
 }catch{return defaults;}
}
const stockPanelVisibility=loadStockPanelVisibility();
const BATCH_SIZE=7,MINUTE_MS=61000,DAILY_LIMIT=800;
const INITIAL_SYMBOLS=["MSFT","AAPL","GOOGL","NVDA","META","AVGO","MU","AMZN","ORCL","JPM","DUOL","CART","ETOR","CRCL","ARM","NXT","CAVA","ODD","ONON","VIK","ANT","WWB","VVVV","MDRN","ASPE","BBTX","LYCA","CTY","AMRO","IAM","LLY","ISRG","BSX","ABT","GILD","CL","ULTA","ELF"];
const LEGACY_SYMBOLS=["MSFT","GOOGL","AMZN","NVDA","JPM","V","LLY"];
const STOCK_GRADES={
 MSFT:"A",AAPL:"A",GOOGL:"A",NVDA:"A",META:"A",AVGO:"A",AMZN:"A",ORCL:"A",JPM:"A",LLY:"A",ISRG:"A",BSX:"A",ABT:"A",GILD:"A",CL:"A",
 MU:"B",DUOL:"B",CART:"B",ETOR:"B",CRCL:"B",ARM:"B",NXT:"B",CAVA:"B",ODD:"B",ONON:"B",VIK:"B",ULTA:"B",ELF:"B",
 ANT:"C",WWB:"C",VVVV:"C",MDRN:"C",ASPE:"C",BBTX:"C",LYCA:"C",CTY:"C",AMRO:"C",IAM:"C"
};
const STOCK_GROUPS=[
 {id:"tech",title:"เทคโนโลยี",watermark:"TECH",description:"ซอฟต์แวร์ · AI · ชิป · แพลตฟอร์มดิจิทัล",symbols:["MSFT","AAPL","GOOGL","NVDA","META","AVGO","MU","AMZN","ORCL","ARM","DUOL","ANT"]},
 {id:"health",title:"สุขภาพและการแพทย์",watermark:"HEALTH",description:"ยา · ไบโอเทค · อุปกรณ์การแพทย์",symbols:["LLY","ISRG","BSX","ABT","GILD","ASPE","BBTX","LYCA","CTY","WWB","IAM","VVVV"]},
 {id:"finance",title:"การเงินและฟินเทค",watermark:"FINANCE",description:"ธนาคาร · โบรกเกอร์ · สินทรัพย์ดิจิทัล",symbols:["JPM","ETOR","CRCL"]},
 {id:"food",title:"อาหารและค้าปลีกอาหาร",watermark:"FOOD",description:"ร้านอาหาร · แพลตฟอร์มซื้อของสดและอาหาร",symbols:["CAVA","CART"]},
 {id:"consumer",title:"สินค้าอุปโภคและค้าปลีก",watermark:"RETAIL",description:"ความงาม · เครื่องสำอาง · รองเท้า · ของใช้",symbols:["ODD","ONON","CL","ULTA","ELF"]},
 {id:"travel",title:"ท่องเที่ยวและโรงแรม",watermark:"TRAVEL",description:"การเดินทาง · ท่องเที่ยว · เรือสำราญ",symbols:["VIK"]},
 {id:"energy",title:"พลังงานสะอาด",watermark:"ENERGY",description:"พลังงานแสงอาทิตย์และโครงสร้างพื้นฐาน",symbols:["NXT"]},
 {id:"materials",title:"วัสดุและเหมืองแร่",watermark:"MATERIALS",description:"โลหะพิเศษ · วัสดุอุตสาหกรรม",symbols:["AMRO","MDRN"]}
];

const money=n=>Number.isFinite(Number(n))?"$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):"—";
function renderStockPosition(symbol,position,quote,language="th"){
 if(!position||typeof position!=="object")return "";
 const quantity=Number(position.quantity),averageCost=Number(position.averageCost),marketPrice=Number(quote?.close);
 if(!Number.isFinite(quantity)||quantity<=0||!Number.isFinite(averageCost)||averageCost<=0||!Number.isFinite(marketPrice)||marketPrice<=0)return "";
 const cost=quantity*averageCost,currentValue=quantity*marketPrice,pnl=currentValue-cost,percent=cost>0?pnl/cost*100:0;
 const tone=pnl>0?"is-profit":pnl<0?"is-loss":"is-even";
 const labels=language==="en"
  ?{count:"Shs. / Avg. Cost",value:"Market Value",pnl:"Unrealized P/L",shares:"Shs."}
  :{count:"จำนวน / ต้นทุนเฉลี่ย",value:"มูลค่าปัจจุบัน",pnl:"กำไร / ขาดทุน",shares:"หุ้น"};
 return '<section class="stock-position '+tone+'" role="button" tabindex="0" data-stock-position="' + esc(symbol) + '" aria-label="Purchase history for ' + esc(symbol) + '">'+
  '<div class="stock-position-heading"><b>MY POSITION</b></div>'+
  '<div class="stock-position-grid">'+
   '<div class="stock-position-item"><small>'+labels.count+'</small><strong>'+number(quantity)+' '+labels.shares+' · '+money(averageCost)+'</strong></div>'+
   '<div class="stock-position-item"><small>'+labels.value+'</small><strong>'+money(currentValue)+'</strong></div>'+
   '<div class="stock-position-item"><small>'+labels.pnl+'</small><strong class="stock-position-result">'+(pnl>0?"+":"")+money(pnl)+'</strong><em>'+(percent>0?"+":"")+percent.toFixed(2)+'%</em></div>'+
  '</div></section>';
}

const number=n=>Number(n||0).toLocaleString("en-US");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeSymbol=s=>String(s||"").trim().toUpperCase();
const stockToday=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
function ensure(db){
 const current=Array.isArray(db.stockWatchlist)?db.stockWatchlist:[];
 if(current.length!==INITIAL_SYMBOLS.length||INITIAL_SYMBOLS.some((symbol,index)=>current[index]!==symbol)){
  db.stockWatchlist=INITIAL_SYMBOLS.slice();stockDefaultsNeedSave=true;
 }
 if(!db.stockQuotes||typeof db.stockQuotes!=="object"||Array.isArray(db.stockQuotes))db.stockQuotes={};
 if(!db.stockUsage||typeof db.stockUsage!=="object")db.stockUsage={date:stockToday(),credits:0};
 if(db.stockUsage.date!==stockToday())db.stockUsage={date:stockToday(),credits:0};
}
function quotePosition(q){
 const low=Number(q?.fifty_two_week?.low),high=Number(q?.fifty_two_week?.high),close=Number(q?.close);
 return low>0&&high>low&&Number.isFinite(close)?Math.max(0,Math.min(100,(close-low)/(high-low)*100)):0;
}
let stockSort="default";

let activeStockSymbol="";
function renderStockTradeHistory(symbol,db,language="th"){
 const isEn=language==="en",items=Object.entries(db.stockTrades?.[symbol]||{}).filter(([,trade])=>trade&&trade.type==="buy").sort((a,b)=>String(b[1].createdAt||"").localeCompare(String(a[1].createdAt||"")));
 if(!items.length)return '<section class="stock-trade-history"><b>'+(isEn?"Purchase history":"ประวัติการซื้อ")+'</b><p class="stock-trade-history-empty">'+(isEn?"No purchase records":"ยังไม่มีรายการซื้อ")+'</p></section>';
 return '<section class="stock-trade-history"><b>'+(isEn?"Purchase history":"ประวัติการซื้อ")+'</b><div class="stock-trade-history-list">'+items.map(([id,trade])=>{
  const date=trade.createdAt?new Date(trade.createdAt).toLocaleString(isEn?"en-US":"th-TH"):"—";
  return '<article class="stock-trade-history-item" data-trade-item="'+esc(id)+'"><div class="stock-trade-history-info"><strong>'+number(trade.quantity)+' Shs. · '+money(trade.price)+'</strong><small>'+esc(date)+'</small><b>'+money(trade.total??Number(trade.quantity)*Number(trade.price))+'</b></div><button type="button" class="stock-trade-delete" data-trade-delete="'+esc(id)+'">'+(isEn?"Delete":"ลบ")+'</button><div class="stock-trade-delete-confirm" data-trade-confirm hidden><span>'+(isEn?"Delete this purchase?":"ยืนยันลบรายการซื้อนี้?")+'</span><button type="button" data-trade-cancel>'+(isEn?"Cancel":"ยกเลิก")+'</button><button type="button" data-trade-confirm-delete="'+esc(id)+'">'+(isEn?"Confirm delete":"ยืนยันลบ")+'</button></div></article>';
 }).join("")+'</div></section>';
}
function stockTradePanel(symbol,db,language="th"){
 const quote=db.stockQuotes?.[symbol]||{},market=Number(quote.close)||0;
 const isEn=language==="en",stockAccounts=(db.accounts||[]).filter(account=>account.scope==="stocks");
 return '<div class="stock-trade-backdrop" data-stock-trade-close></div><aside class="stock-trade-panel" role="dialog" aria-modal="true" aria-label="Buy stock">'+
  '<header class="stock-trade-head"><div><small>BUY</small><h3>'+esc(symbol)+'</h3></div><button type="button" data-stock-trade-close aria-label="Close">×</button></header>'+
  '<div class="stock-trade-body">'+'<form data-stock-buy-form><label class="stock-trade-manual-price">'+(isEn?"Payment account":"บัญชีที่ใช้ซื้อหุ้น")+'<select name="accountId" required>'+stockAccounts.map(account=>'<option value="'+esc(account.id)+'">'+esc(account.name)+'</option>').join("")+'</select></label><label class="stock-trade-quantity-label">'+(isEn?"Quantity":"จำนวนหุ้น")+'<small>Quantity (ควอนทิตี)</small><div class="stock-trade-quantity-input"><input name="quantity" type="number" min="0.000001" step="any" required value="1"><span>Shs.</span></div></label>'+
  '<label class="stock-trade-manual-price stock-trade-price-field">'+(isEn?"Purchase price per share":"ราคาซื้อต่อหุ้น")+'<div class="stock-trade-price-control"><span>$</span><input name="price" type="number" min="0.000001" step="any" required value="'+(market>0?String(market):"")+'" placeholder="'+(isEn?"Current price":"ราคาปัจจุบัน")+'"></div><small>USD / Shs.</small></label>'+
  '<section class="stock-trade-summary"><b>'+(isEn?"Purchase summary":"สรุปรายการซื้อ")+'</b><div><span>'+(isEn?"Quantity":"จำนวนหุ้น")+'</span><strong data-stock-summary-quantity>1 Shs.</strong></div><div><span>'+(isEn?"Price per share":"ราคาซื้อต่อหุ้น")+'</span><strong data-stock-summary-price>'+money(market)+'</strong></div><div class="stock-trade-summary-total"><span>'+(isEn?"Total purchase":"ยอดซื้อรวม")+'</span><strong data-stock-buy-total>—</strong></div></section>'+
  '<button class="stock-trade-submit" type="submit">'+(isEn?"Confirm buy":"ยืนยันการซื้อ")+' '+esc(symbol)+'</button></form></div></aside>';
}
function openStockHistoryPanel(page,symbol,db,language,persist,toast){
 activeStockSymbol=safeSymbol(symbol);
 page.querySelector(".stock-trade-backdrop")?.remove();page.querySelector(".stock-trade-panel")?.remove();
 const isEn=language==="en";
 page.insertAdjacentHTML("beforeend",'<div class="stock-trade-backdrop" data-stock-trade-close></div><aside class="stock-trade-panel stock-history-panel" role="dialog" aria-modal="true" aria-label="Purchase history"><header class="stock-trade-head"><div><small>MY POSITION</small><h3>'+esc(activeStockSymbol)+'</h3></div><button type="button" data-stock-trade-close aria-label="Close">×</button></header><div class="stock-trade-body">'+renderStockTradeHistory(activeStockSymbol,db,language)+'</div></aside>');
 const panel=page.querySelector(".stock-history-panel");if(!panel)return;
 panel.addEventListener("click",async event=>{
  const removeButton=event.target.closest("[data-trade-delete]");
  if(removeButton){const item=removeButton.closest("[data-trade-item]");const confirmBox=item?.querySelector("[data-trade-confirm]");if(confirmBox)confirmBox.hidden=false;removeButton.hidden=true;return;}
  if(event.target.closest("[data-trade-cancel]")){const item=event.target.closest("[data-trade-item]");item?.querySelector("[data-trade-confirm]")?.setAttribute("hidden","");const remove=item?.querySelector("[data-trade-delete]");if(remove)remove.hidden=false;return;}
  const confirmDelete=event.target.closest("[data-trade-confirm-delete]");if(!confirmDelete)return;
  const tradeId=confirmDelete.dataset.tradeConfirmDelete,existing={...(db.stockTrades?.[activeStockSymbol]||{})};
  if(!existing[tradeId])return;
  delete existing[tradeId];
  const remaining=Object.values(existing).filter(trade=>trade&&trade.type==="buy");
  const quantity=remaining.reduce((sum,trade)=>sum+(Number(trade.quantity)||0),0);
  const totalCost=remaining.reduce((sum,trade)=>sum+(Number(trade.total)||((Number(trade.quantity)||0)*(Number(trade.price)||0))),0);
  const position=quantity>0?{quantity,totalCost,averageCost:totalCost/quantity,updatedAt:new Date().toISOString()}:null;
  const trades={...(db.stockTrades||{}),[activeStockSymbol]:Object.keys(existing).length?existing:null};
  const transactions=(db.transactions||[]).filter(transaction=>String(transaction.stockTradeId||"")!==tradeId&&String(transaction.id)!=="stock_"+tradeId);
  confirmDelete.disabled=true;
  const saved=await persist({stockPositions:{[activeStockSymbol]:position},stockTrades:trades,transactions});
  if(saved){
   db.stockTrades=trades;db.transactions=transactions;db.stockPositions={...(db.stockPositions||{})};if(position)db.stockPositions[activeStockSymbol]=position;else delete db.stockPositions[activeStockSymbol];
   panel.querySelector(".stock-trade-history")?.remove();panel.querySelector(".stock-trade-body")?.insertAdjacentHTML("beforeend",renderStockTradeHistory(activeStockSymbol,db,language));
   drawStockPositionInCard(page,activeStockSymbol,db,language);
   toast(isEn?"Purchase deleted":"ลบรายการซื้อแล้ว");
  }else confirmDelete.disabled=false;
 });
}
function openStockTradePanel(page,symbol,db,language,persist,toast){
 activeStockSymbol=safeSymbol(symbol);
 page.querySelector(".stock-trade-backdrop")?.remove();page.querySelector(".stock-trade-panel")?.remove();
 page.insertAdjacentHTML("beforeend",stockTradePanel(activeStockSymbol,db,language));
 const panel=page.querySelector(".stock-trade-panel"),form=panel?.querySelector("[data-stock-buy-form]");
 if(!panel||!form)return;

 const qty=form.elements.quantity,price=form.elements.price;
 const update=()=>{const unit=Number(price.value),quantity=Number(qty.value),validQty=Number.isFinite(quantity)&&quantity>0,validPrice=Number.isFinite(unit)&&unit>0;panel.querySelector("[data-stock-summary-quantity]").textContent=validQty?number(quantity)+" Shs.":"—";panel.querySelector("[data-stock-summary-price]").textContent=validPrice?money(unit):"—";panel.querySelector("[data-stock-buy-total]").textContent=validQty&&validPrice?money(quantity*unit):"—";};
 form.addEventListener("input",update);form.addEventListener("change",update);
 form.addEventListener("submit",async event=>{
  event.preventDefault();
  const quantity=Number(qty.value),unitPrice=Number(price.value),accountId=String(form.elements.accountId?.value||"");if(!accountId){toast(language==="en"?"Create a stock account first":"กรุณาสร้างบัญชีหุ้นก่อนซื้อ");return;}
  if(!Number.isFinite(quantity)||quantity<=0||!Number.isFinite(unitPrice)||unitPrice<=0){toast(language==="en"?"Enter a valid quantity and price":"กรุณาระบุจำนวนหุ้นและราคาซื้อให้ถูกต้อง");return;}
  const previous=db.stockPositions?.[activeStockSymbol]||{quantity:0,totalCost:0,averageCost:0};
  const oldQty=Math.max(0,Number(previous.quantity)||0),oldCost=Math.max(0,Number(previous.totalCost)||oldQty*(Number(previous.averageCost)||0));
  const nextQty=oldQty+quantity,nextCost=oldCost+quantity*unitPrice;
  const createdAt=new Date(Date.now()+7*60*60*1000).toISOString().replace("Z","+07:00");
  const position={quantity:nextQty,totalCost:nextCost,averageCost:nextCost/nextQty,updatedAt:createdAt};
  const tradeId="buy_"+Date.now()+"_"+Math.random().toString(36).slice(2,8);
  const total=quantity*unitPrice;
  const trade={id:tradeId,symbol:activeStockSymbol,type:"buy",quantity,price:unitPrice,total,accountId,createdAt};
  const trades={...(db.stockTrades||{}),[activeStockSymbol]:{...(db.stockTrades?.[activeStockSymbol]||{}),[tradeId]:trade}};
  const transaction={id:"stock_"+tradeId,stockTradeId:tradeId,symbol:activeStockSymbol,description:"ซื้อหุ้น "+activeStockSymbol,amount:total,type:"expense",currency:"USD",scope:"stocks",accountId,categoryName:"Portfolio",subcategoryName:"Stock purchase",date:createdAt.slice(0,10),time:createdAt.slice(11,16),createdAt};
  const transactions=[...(db.transactions||[]),transaction];
  const saveButton=form.querySelector("button[type=submit]");saveButton.disabled=true;
  const saved=await persist({stockPositions:{[activeStockSymbol]:position},stockTrades:trades,transactions});
  if(saved){db.stockPositions={...(db.stockPositions||{}),[activeStockSymbol]:position};db.stockTrades=trades;db.transactions=transactions;toast(language==="en"?"Purchase saved":"บันทึกการซื้อหุ้นแล้ว");page.querySelector(".stock-trade-panel")?.remove();page.querySelector(".stock-trade-backdrop")?.remove();drawStockPositionInCard(page,activeStockSymbol,db,language);}
  else saveButton.disabled=false;
 });
 update();
}
function drawStockPositionInCard(page,symbol,db,language){
 const card=page.querySelector('.stock-mini-card[data-symbol="'+symbol+'"]');
 if(!card)return;
 const old=card.querySelector(".stock-position");old?.remove();
 const quote=db.stockQuotes?.[symbol],html=renderStockPosition(symbol,db.stockPositions?.[symbol],quote,language);
 const toggle=card.querySelector(".stock-dividend-toggle");
 if(html)toggle?.insertAdjacentHTML("beforebegin",html);
 const destination=html?"portfolio":card.dataset.industry;
 card.dataset.group=destination;
 const grid=page.querySelector('[data-stock-grid="'+destination+'"]');
 if(grid)grid.appendChild(card);
 const portfolio=page.querySelector('[data-stock-group-section="portfolio"]');
 if(portfolio){
  const count=portfolio.querySelector("[data-portfolio-count]");
  const owned=portfolio.querySelectorAll(".stock-mini-card").length;
  if(count)count.textContent=owned+" หุ้น";
  portfolio.hidden=owned===0;
 }
}

function renderStockQueue(db){
 const symbols=db.stockWatchlist||[],total=symbols.length,groups=[];
 for(let i=0;i<symbols.length;i+=BATCH_SIZE){
  const batch=symbols.slice(i,i+BATCH_SIZE),batchNo=Math.floor(i/BATCH_SIZE)+1;
  const states=batch.map(symbol=>queueState[symbol]||"waiting"),done=states.filter(state=>state==="success").length;
  const active=states.includes("loading"),saving=states.includes("saving"),failed=states.includes("failed");
  const state=saving?"กำลังบันทึก":active?"กำลังดึง":failed?"ผิดพลาด":done===batch.length?"สำเร็จ":"รอคิว";
  const cls=active||saving?"is-active":failed?"is-failed":done===batch.length?"is-done":"";
  groups.push('<div class="stock-queue-batch '+cls+'"><div class="stock-queue-batch-head"><b>ชุด '+String(batchNo).padStart(2,"0")+'</b><span>'+state+'</span><small>'+done+'/'+batch.length+'</small></div><div class="stock-queue-items">'+batch.map(symbol=>{
   const status=queueState[symbol]||"waiting",label=status==="success"?"สำเร็จ":status==="loading"?"กำลังดึง":status==="saving"?"กำลังบันทึก":status==="failed"?"ผิดพลาด":"รอคิว";
   return '<span class="stock-queue-item '+status+'" title="'+esc(symbol+" · "+label)+'"><i></i><b>'+esc(symbol)+'</b></span>';
  }).join("")+'</div></div>');
 }
 const percent=total?Math.round(queueCompleted/total*100):0;
 return '<section class="stock-queue-panel"'+(stockPanelVisibility.queue?"":" hidden")+'><div class="stock-queue-heading"><div><b>ลำดับการดึงข้อมูล</b><small>ดึงทีละชุด · ชุดละ '+BATCH_SIZE+' หุ้น</small></div><span>'+queueCompleted+'/'+total+' หุ้น</span></div><div class="stock-queue-progress"><i style="width:'+percent+'%"></i></div><div class="stock-queue-meta"><span>'+percent+'% สำเร็จ</span><span>'+(queueBatch?"ชุด "+queueBatch:"ทั้งหมด "+Math.ceil(total/BATCH_SIZE)+" ชุด")+'</span></div><div class="stock-queue-batches">'+(groups.join("")||'<div class="stock-queue-empty">ยังไม่มีรายการในคิว</div>')+'</div></section>';
}
function renderStockPortfolio(db,language="th"){
 const positions=db.stockPositions&&typeof db.stockPositions==="object"?db.stockPositions:{};
 const quotes=db.stockQuotes&&typeof db.stockQuotes==="object"?db.stockQuotes:{};
 const holdings=Object.entries(positions).map(([rawSymbol,position])=>{
  const symbol=safeSymbol(rawSymbol),quantity=Number(position?.quantity)||0;
  const averageCost=Number(position?.averageCost)||0;
  const totalCost=Number(position?.totalCost)||quantity*averageCost;
  const quote=quotes[symbol]||{},price=Number(quote.close),previous=Number(quote.previous_close);
  const hasPrice=quantity>0&&Number.isFinite(price)&&price>0;
  const value=hasPrice?quantity*price:null;
  const pnl=hasPrice?value-totalCost:null;
  const pnlPct=totalCost>0&&pnl!==null?pnl/totalCost*100:null;
  const daily=hasPrice&&Number.isFinite(previous)&&previous>0?quantity*(price-previous):null;
  return {symbol,quantity,totalCost,value,pnl,pnlPct,daily,hasPrice};
 }).filter(item=>item.quantity>0).sort((a,b)=>a.symbol.localeCompare(b.symbol));
 const priced=holdings.filter(item=>item.hasPrice);
 const invested=holdings.reduce((sum,item)=>sum+item.totalCost,0);
 const value=priced.reduce((sum,item)=>sum+item.value,0);
 const investedPriced=priced.reduce((sum,item)=>sum+item.totalCost,0);
 const pnl=value-investedPriced;
 const returnPct=investedPriced>0?pnl/investedPriced*100:0;
 const dailyItems=priced.filter(item=>item.daily!==null);
 const dailyChange=dailyItems.reduce((sum,item)=>sum+item.daily,0);
 const previousValue=dailyItems.reduce((sum,item)=>sum+item.value-item.daily,0);
 const dailyPct=previousValue>0?dailyChange/previousValue*100:0;
 const tone=n=>n>0?"is-profit":n<0?"is-loss":"";
 const signed=n=>(n>0?"+":n<0?"-":"")+money(Math.abs(n));
 const isEn=language==="en";
 const list=holdings.length?holdings.map(item=>{
  const pct=item.pnlPct===null?"—":(item.pnlPct>0?"+":"")+item.pnlPct.toFixed(2)+"%";
  return '<article class="stock-portfolio-holding"><span class="stock-portfolio-symbol">'+esc(item.symbol.charAt(0))+'</span><div class="stock-portfolio-stock"><b>'+esc(item.symbol)+'</b><small>'+number(item.quantity)+' Shs. · '+money(item.totalCost/item.quantity)+' avg.</small></div><strong>'+(item.hasPrice?money(item.value):"—")+'</strong><em class="'+(item.pnlPct===null?"":tone(item.pnlPct))+'">'+pct+'</em></article>';
 }).join(""):'<div class="stock-empty">'+(isEn?"No stocks owned yet":"ยังไม่มีหุ้นที่ถือครอง")+'</div>';
 const returnAmount=priced.length?signed(pnl):"—";
 const returnLabel=priced.length?(pnl>0?"+":"")+returnPct.toFixed(2)+"%":"—";
 const dailyLabel=dailyItems.length?signed(dailyChange)+' <em>('+(dailyChange>0?"+":"")+dailyPct.toFixed(2)+'%)</em>':"—";
 return '<div class="stock-trade-backdrop" data-stock-trade-close></div><aside class="stock-trade-panel stock-portfolio-panel" role="dialog" aria-modal="true" aria-label="My Portfolio"><header class="stock-trade-head"><div><small>INVESTMENT OVERVIEW</small><h3>MY PORTFOLIO</h3></div><button type="button" data-stock-trade-close aria-label="Close">×</button></header><div class="stock-trade-body"><div class="stock-portfolio-screen">'+
  '<header class="stock-portfolio-screen-head"><div><p>'+holdings.length+' '+(isEn?"Holdings":"รายการถือครอง")+'</p></div></header>'+
  '<section class="stock-portfolio-hero"><div class="stock-portfolio-value"><small>PORTFOLIO VALUE</small><strong>'+(priced.length?money(value):"—")+'</strong><div class="stock-portfolio-return"><b class="'+(priced.length?tone(pnl):"")+'">'+returnAmount+'</b><span class="'+(priced.length?tone(pnl):"")+'">'+returnLabel+'</span><small>Total Return</small></div></div><div class="stock-portfolio-metrics"><div><small>TOTAL INVESTED</small><strong>'+money(invested)+'</strong></div><div><small>TODAY\'S CHANGE</small><strong class="'+(dailyItems.length?tone(dailyChange):"")+'">'+dailyLabel+'</strong></div></div></section>'+
  '<section class="stock-portfolio-holdings"><header><div><b>HOLDINGS</b><small>'+holdings.length+' Stocks</small></div><span>Firebase data</span></header><div class="stock-portfolio-holding-list">'+list+'</div></section>'+
  '<p class="stock-portfolio-disclaimer">'+(isEn?"Values are calculated from Firebase stock positions and the latest saved quotes.":"คำนวณจากรายการซื้อใน Firebase และราคาหุ้นล่าสุดที่บันทึกไว้")+'</p></div></div></aside>';
}

function renderStockWindow(db,language="th"){
 ensure(db);
 const symbols=INITIAL_SYMBOLS,quotes=db.stockQuotes,usage=db.stockUsage;
 const availableCount=symbols.filter(symbol=>quotes[symbol]&&Number.isFinite(Number(quotes[symbol].close))).length;
 const lastUpdate=symbols.map(s=>quotes[s]?.fetchedAt).filter(Boolean).sort().at(-1);
 const groupedCards=STOCK_GROUPS.map(group=>({group,cards:symbols.filter(symbol=>group.symbols.includes(symbol)).map(symbol=>{
  const q=quotes[symbol],change=Number(q?.percent_change),hasQuote=q&&Number.isFinite(Number(q.close)),grade=STOCK_GRADES[symbol]||"C";
  const low=Number(q?.fifty_two_week?.low),high=Number(q?.fifty_two_week?.high),close=Number(q?.close),previousClose=Number(q?.previous_close);
  const dailyChange=hasQuote&&Number.isFinite(previousClose)&&previousClose>0?close-previousClose:null;
  const pct=low>0&&high>low&&hasQuote?Math.max(0,Math.min(100,(close-low)/(high-low)*100)):0;
  const compactVolume=n=>Number(n||0)>=1e6?(Number(n)/1e6).toFixed(1)+"M":number(n);
  const positionHtml=renderStockPosition(symbol,db.stockPositions?.[symbol],q,language);
  return '<article class="stock-mini-card '+(hasQuote?(change>0?"is-up":change<0?"is-down":"is-flat"):"is-wait")+'" data-symbol="'+esc(symbol)+'" data-industry="'+group.id+'" data-group="'+(positionHtml?"portfolio":group.id)+'" data-grade="'+grade+'" data-name="'+esc(q?.name||"") +'" data-change="'+(hasQuote?change:0)+'" data-price="'+(hasQuote?close:0)+'">'+
   '<span class="stock-mini-watermark grade-'+grade.toLowerCase()+'" aria-hidden="true">'+grade+'</span><div class="stock-mini-head"><div class="stock-mini-identity"><div class="stock-mini-names"><b>'+esc(symbol)+'</b><small title="'+esc(q?.name||"")+'">'+esc(q?.name||"รอข้อมูลจาก API")+'</small><span class="stock-mini-volume">'+(hasQuote?compactVolume(q.volume):"—")+' vol</span></div></div><div class="stock-mini-quote"><strong class="'+(hasQuote?(change>=0?"is-up":"is-down"):"is-wait")+'">'+(hasQuote?money(close):"—")+'</strong><span class="stock-mini-change '+(hasQuote?(change>=0?"is-up":"is-down"):"is-wait")+'">'+(hasQuote?'<span class="stock-trend-icon '+(change>0?"is-up":change<0?"is-down":"is-flat")+'" aria-hidden="true">'+(change>0?"↗":change<0?"↘":"→")+'</span><span>'+(change>0?"+":"")+change.toFixed(2)+'%</span>'+(dailyChange!==null?'<small class="stock-mini-daily">('+(dailyChange>0?"+":dailyChange<0?"-":"")+money(Math.abs(dailyChange))+') '+(language==="en"?"Today":"วันนี้")+'</small>':""): "รอข้อมูล")+'</span></div></div>'+
   '<div class="stock-mini-range"><div class="stock-mini-range-head"><span>ช่วงราคา 52 สัปดาห์</span><b>'+(hasQuote&&high>low?pct.toFixed(0)+"% ของช่วงราคา":"ไม่มีข้อมูลช่วงราคา")+'</b></div><div class="stock-mini-range-values"><span><small>ต่ำสุด</small><b>'+(hasQuote&&low>0?money(low):"—")+'</b></span><span><small>สูงสุด</small><b>'+(hasQuote&&high>0?money(high):"—")+'</b></span></div></div>'+
   '<div class="stock-mini-footer"><span>'+esc(q?.exchange||"—")+'</span><span>ราคาปิดก่อนหน้า <b>'+(hasQuote?money(q.previous_close):"—")+'</b></span></div>'+
   positionHtml+
   '<label class="stock-dividend-toggle"><input type="checkbox" data-stock-dividend="'+esc(symbol)+'" '+(q?.paysDividend===true?"checked":"")+'><span>'+(language==="en"?"Pays dividends":"หุ้นนี้มีสถานะปันผล")+'</span></label>'+
  '</article>';
 })}));
 const portfolioCards=groupedCards.flatMap(({cards})=>cards.filter(card=>card.includes('class="stock-position ')));
 const watchlistGroups=groupedCards.map(({group,cards})=>({group,cards:cards.filter(card=>!card.includes('class="stock-position '))}));
 return '<section class="stock-page" data-stock-app>'+
  '<header class="stock-page-heading"><div><h2>หุ้นที่ติดตาม</h2><div class="stock-page-sub">Stock Watchlist · ภาพรวมราคาหุ้นในรายการของคุณ</div></div><div class="stock-page-heading-actions"><button type="button" class="stock-portfolio-view" data-view-portfolio><span aria-hidden="true">↗</span> VIEW MY PORTFOLIO</button><div class="stock-updated">'+(lastUpdate?"ข้อมูลจาก Firebase "+availableCount+" / 38 หุ้น · อัปเดตล่าสุด "+new Date(lastUpdate).toLocaleString(language==="en"?"en-US":"th-TH"):"ข้อมูลจาก Firebase "+availableCount+" / 38 หุ้น · ยังไม่มีข้อมูลราคา")+'</div></div></header>'+
  '<section class="stock-fx-card" data-stock-fx>'+
   '<div class="stock-fx-info"><span class="stock-fx-kicker">CURRENCY CONVERTER</span><b>USD <i>→</i> THB</b><small data-stock-fx-date>กำลังโหลดอัตราแลกเปลี่ยน…</small></div>'+
   '<div class="stock-fx-rate"><small>1 USD =</small><strong data-stock-fx-rate>—</strong><span>THB</span></div>'+
   '<label class="stock-fx-convert"><span>USD</span><input type="number" min="0" step="any" value="1" data-stock-fx-amount aria-label="Amount in USD"><i>≈</i><strong data-stock-fx-result>—</strong><span>THB</span></label>'+
   '<span class="stock-fx-source">Source: Frankfurter API</span>'+
  '</section>'+
  '<div data-stock-watchlist-content>'+
  '<div class="stock-panel-controls" aria-label="แสดงหรือซ่อนส่วนควบคุม">'+
   '<label><input type="checkbox" data-stock-panel-toggle="tools" '+(stockPanelVisibility.tools?"checked":"")+'><span>'+(language==="en"?"Stock tools":"เครื่องมือหุ้น")+'</span></label>'+
   '<label><input type="checkbox" data-stock-panel-toggle="queue" '+(stockPanelVisibility.queue?"checked":"")+'><span>'+(language==="en"?"Fetch queue":"ลำดับการดึงข้อมูล")+'</span></label>'+
   '<label><input type="checkbox" data-stock-panel-toggle="api" '+(stockPanelVisibility.api?"checked":"")+'><span>'+(language==="en"?"API connection":"การเชื่อมต่อ API")+'</span></label>'+
  '</div>'+
  '<section class="stock-api-panel"'+(stockPanelVisibility.api?"":" hidden")+'><div class="stock-api-head"><div><b>การเชื่อมต่อ API</b><small>ใส่ API Key เพื่อเริ่มดึงข้อมูล · ระบบจะไม่บันทึก API Key</small></div><span class="stock-sync-indicator '+(running?"is-running":"")+'">'+(running?"กำลังทำงาน":"พร้อมใช้งาน")+'</span></div>'+
  '<div class="stock-api-controls"><label class="stock-key-field"><span>API Key</span><input type="password" autocomplete="off" spellcheck="false" data-stock-key placeholder="วาง Twelve Data API Key ที่นี่" value="'+esc(apiKey)+'"></label><button type="button" class="btn primary" data-stock-refresh '+(running?"disabled":"")+'>'+(running?"กำลังดึงข้อมูล…":"↻ อัปเดตราคาทั้งหมด")+'</button></div>'+
  '<div class="stock-sync-status">'+esc(syncStatus)+(syncProgress?" · "+esc(syncProgress):"")+'</div><div class="stock-quota-track"><i style="width:'+Math.min(100,usage.credits/DAILY_LIMIT*100)+'%"></i></div><div class="stock-quota-meta"><span>โควตาวันนี้ '+number(usage.credits)+' / '+number(DAILY_LIMIT)+' Credits</span><span>ชุดละ '+BATCH_SIZE+' หุ้น · เว้น 61 วินาที</span></div></section>'+
  renderStockQueue(db)+
  '<div class="stock-tools"'+(stockPanelVisibility.tools?"":" hidden")+'><label class="stock-search"><span>⌕</span><input type="search" data-stock-search placeholder="ค้นหาชื่อหุ้น หรือ Symbol เช่น MSFT"></label><select data-stock-sort aria-label="เรียงลำดับหุ้น"><option value="default" '+(stockSort==="default"?"selected":"")+'>เรียงตามรายการ</option><option value="change" '+(stockSort==="change"?"selected":"")+'>เปอร์เซ็นต์เปลี่ยนแปลง</option><option value="price" '+(stockSort==="price"?"selected":"")+'>ราคาสูงไปต่ำ</option><option value="symbol" '+(stockSort==="symbol"?"selected":"")+'>ชื่อหุ้น A–Z</option></select></div>'+
  '<div class="stock-list-heading"><b>รายการหุ้น</b><span data-stock-count>แสดง '+symbols.length+' รายการ</span></div>'+
  '<section class="stock-group-section stock-portfolio-section" data-stock-group-section="portfolio"'+(portfolioCards.length?"":" hidden")+'><header class="stock-group-heading"><div><b><span class="stock-group-letter">OWN</span>My Portfolio</b><small>หุ้นที่คุณซื้อและถือครองอยู่</small></div><span data-portfolio-count>'+portfolioCards.length+' หุ้น</span></header><div class="stock-mini-grid" data-stock-grid="portfolio">'+(portfolioCards.join("")||'<div class="stock-empty">ยังไม่มีหุ้นที่ซื้อ</div>')+'</div></section>'+
  watchlistGroups.map(({group,cards})=>'<section class="stock-group-section" data-stock-group-section="'+group.id+'"><header class="stock-group-heading"><div><b><span class="stock-group-letter">'+group.watermark+'</span>'+group.title+'</b><small>'+group.description+'</small></div><span>'+cards.length+' หุ้น</span></header><div class="stock-mini-grid" data-stock-grid="'+group.id+'">'+(cards.join("")||'<div class="stock-empty">ไม่มีหุ้นในกลุ่มนี้</div>')+'</div></section>').join("")+
  '<div class="stock-footnote">ราคาเป็น USD · ข้อมูลอ้างอิงจาก Twelve Data · การแบ่ง A/B/C เป็นการคัดกรองเบื้องต้นตามความมั่นคงของธุรกิจและระดับความเสี่ยง ไม่ใช่คำแนะนำซื้อขาย</div></div></section>';
}
function bindStockWindow(root,db,persist,toast,drawWindows,language="th"){
 const page=root.querySelector("[data-stock-app]");if(!page)return;ensure(db);if(stockDefaultsNeedSave){stockDefaultsNeedSave=false;persist();}
 page.addEventListener("click",event=>{
  if(event.target.closest("[data-view-portfolio]")){page.querySelector(".stock-trade-backdrop")?.remove();page.querySelector(".stock-trade-panel")?.remove();page.insertAdjacentHTML("beforeend",renderStockPortfolio(db,language));return;}
  if(event.target.closest("[data-stock-trade-close]")){page.querySelector(".stock-trade-panel")?.remove();page.querySelector(".stock-trade-backdrop")?.remove();return;}
  const position=event.target.closest("[data-stock-position]");
  if(position){openStockHistoryPanel(page,position.dataset.stockPosition,db,language,persist,toast);return;}
  const card=event.target.closest(".stock-mini-card");
  if(!card||event.target.closest("input,button,label,a,select,textarea")||!page.contains(card))return;
  openStockTradePanel(page,card.dataset.symbol,db,language,persist,toast);
 });
 page.querySelectorAll("[data-stock-panel-toggle]").forEach(input=>{
  input.addEventListener("change",()=>{
   const key=input.dataset.stockPanelToggle;
   if(!(key in stockPanelVisibility))return;
   stockPanelVisibility[key]=input.checked;
   try{localStorage.setItem(STOCK_PANEL_CACHE_KEY,JSON.stringify(stockPanelVisibility));}catch(error){console.warn("Stock panel preferences could not be cached:",error);}
   const target=key==="tools"?".stock-tools":key==="queue"?".stock-queue-panel":".stock-api-panel";
   const panel=page.querySelector(target);
   if(panel)panel.hidden=!input.checked;
  });
 });
 const fxCard=page.querySelector("[data-stock-fx]");
 if(fxCard){
  const amountInput=fxCard.querySelector("[data-stock-fx-amount]");
  const rateOutput=fxCard.querySelector("[data-stock-fx-rate]");
  const resultOutput=fxCard.querySelector("[data-stock-fx-result]");
  const dateOutput=fxCard.querySelector("[data-stock-fx-date]");
  let exchangeRate=0;
  const formatTHB=value=>new Intl.NumberFormat(language==="en"?"en-US":"th-TH",{minimumFractionDigits:2,maximumFractionDigits:2}).format(value);
  const updateConversion=()=>{
   const amount=Number(amountInput?.value);
   resultOutput.textContent=exchangeRate>0&&Number.isFinite(amount)&&amount>=0?formatTHB(amount*exchangeRate):"—";
  };
  amountInput?.addEventListener("input",updateConversion);
  fetch("https://api.frankfurter.dev/v2/rate/usd/thb",{headers:{Accept:"application/json"}})
   .then(response=>{if(!response.ok)throw new Error("HTTP "+response.status);return response.json()})
   .then(data=>{
    const rate=Number(data?.rate);
    if(!Number.isFinite(rate)||rate<=0)throw new Error("Invalid exchange rate");
    exchangeRate=rate;rateOutput.textContent=formatTHB(rate);
    dateOutput.textContent=(language==="en"?"Rate date: ":"วันที่อัตราแลกเปลี่ยน: ")+(data.date||"—");
    updateConversion();
   })
   .catch(error=>{
    console.warn("USD/THB rate could not be loaded:",error);
    dateOutput.textContent=language==="en"?"Exchange rate unavailable":"โหลดอัตราแลกเปลี่ยนไม่สำเร็จ";
    rateOutput.textContent="—";resultOutput.textContent="—";
   });
 }
 const keyInput=page.querySelector("[data-stock-key]");
 if(keyInput)keyInput.addEventListener("input",()=>{apiKey=keyInput.value.trim()});
 page.querySelectorAll("[data-stock-dividend]").forEach(input=>{
  input.addEventListener("change",async()=>{
   const symbol=safeSymbol(input.dataset.stockDividend);
   const previous=db.stockQuotes[symbol]||{};
   const updated={...previous,paysDividend:input.checked};
   input.disabled=true;
   const saved=await persist({stockQuotes:{[symbol]:updated}});
   if(saved)db.stockQuotes[symbol]=updated;
   else input.checked=previous.paysDividend===true;
   input.disabled=false;
  });
 });
 const search=page.querySelector("[data-stock-search]");
 const sort=page.querySelector("[data-stock-sort]");
 const filterCards=()=>{
  const query=String(search?.value||"").trim().toLowerCase();
  const cards=[...page.querySelectorAll(".stock-mini-card")];
  let visible=cards.filter(card=>(card.dataset.symbol+" "+card.dataset.name).toLowerCase().includes(query));
  if(stockSort==="change")visible.sort((a,b)=>Number(b.dataset.change)-Number(a.dataset.change));
  if(stockSort==="price")visible.sort((a,b)=>Number(b.dataset.price)-Number(a.dataset.price));
  if(stockSort==="symbol")visible.sort((a,b)=>a.dataset.symbol.localeCompare(b.dataset.symbol));
  visible.forEach(card=>{const grid=page.querySelector('[data-stock-grid="'+card.dataset.group+'"]');if(grid)grid.appendChild(card)});
  cards.filter(card=>!visible.includes(card)).forEach(card=>card.hidden=true);
  visible.forEach(card=>card.hidden=false);
  page.querySelectorAll("[data-stock-group-section]").forEach(section=>{const shown=[...section.querySelectorAll(".stock-mini-card")].some(card=>!card.hidden);section.hidden=!shown});
  const portfolioCount=page.querySelector("[data-portfolio-count]");if(portfolioCount){const count=visible.filter(card=>card.dataset.group==="portfolio").length;portfolioCount.textContent=language==="en"?count+" stocks":count+" หุ้น";}
  const count=page.querySelector("[data-stock-count]");
  if(count)count.textContent=language==="en"?"Showing "+visible.length+" of "+cards.length+" stocks":"แสดง "+visible.length+" จาก "+cards.length+" รายการ";
 };
 search?.addEventListener("input",filterCards);
 sort?.addEventListener("change",()=>{stockSort=sort.value;filterCards()});
 root.removeEventListener("click",root._stockRefreshHandler,true);
 root._stockRefreshHandler=event=>{
  const target=event.target instanceof Element?event.target:null;
  const button=target?.closest("[data-stock-refresh]");
  if(!button||!root.contains(button))return;
  event.preventDefault();
  event.stopPropagation();
  const stockPage=button.closest("[data-stock-app]");
  const currentKey=String(stockPage?.querySelector("[data-stock-key]")?.value||apiKey).trim();
  apiKey=currentKey;
  if(!apiKey){toast("กรุณาใส่ Twelve Data API Key ก่อน");stockPage?.querySelector("[data-stock-key]")?.focus();return;}
  if(running)return;
  runStockQueue(db,persist,toast,drawWindows);
 };
 root.addEventListener("click",root._stockRefreshHandler,true);
}
async function runStockQueue(db,persist,toast,drawWindows){
 if(running)return;
 if(!apiKey){toast("กรุณาใส่ Twelve Data API Key ก่อน");return}
 ensure(db);
 const today=stockToday();
 let used=db.stockUsage.date===today?Number(db.stockUsage.credits)||0:0;
 const queue=INITIAL_SYMBOLS.slice();
 if(!queue.length){toast("ยังไม่มีหุ้นในรายการ");return}
 if(used>=DAILY_LIMIT){syncStatus="โควตาวันนี้ครบ 800 Credits แล้ว";drawWindows();return}
 running=true;queueTotal=queue.length;queueCompleted=0;queueBatch=0;
 queueState=Object.fromEntries(queue.map(symbol=>[symbol,"waiting"]));
 syncStatus="กำลังเริ่มคิวดึงข้อมูล";syncProgress="0 / "+queueTotal;drawWindows();
 const failed=[];
 let quoteSaveFailed=false;
 const recordUsage=(response,batchLength)=>{
  const raw=response?.headers?.get?.("api-credits-used");
  const reported=raw===null||raw===undefined?NaN:Number(raw);
  used+=Number.isFinite(reported)&&reported>=0?reported:batchLength;
  return {date:today,credits:used};
 };
 try{
  while(queue.length){
   if(queueBatch>0&&used<DAILY_LIMIT){
    syncStatus="รอ 61 วินาทีก่อนดึงข้อมูลชุดถัดไป";
    syncProgress=queueCompleted+" / "+queueTotal;
    drawWindows();
    await new Promise(resolve=>setTimeout(resolve,MINUTE_MS));
   }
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
   const controller=new AbortController();
   const timeoutId=setTimeout(()=>controller.abort(),25000);
   let usage;
   try{
    response=await fetch("https://api.twelvedata.com/quote?"+params.toString(),{
     method:"GET",
     headers:{Authorization:"apikey "+apiKey,Accept:"application/json"},
     signal:controller.signal
    });
    syncStatus="ได้รับข้อมูลชุดที่ "+queueBatch+" แล้ว · กำลังตรวจสอบผลลัพธ์";
    drawWindows();
    try{payload=await response.json()}catch{payload={message:"รูปแบบข้อมูลจาก API ไม่ถูกต้อง"}}
   }catch(error){
    clearTimeout(timeoutId);
    batch.forEach(symbol=>queueState[symbol]="saving");
    syncStatus="API ไม่ตอบกลับ · กำลังบันทึกสถานะการเรียก";
    drawWindows();
    usage=recordUsage(null,batch.length);
    const saved=await persist({stockUsage:usage},{fastPatch:true});
    if(!saved)throw new Error("บันทึกโควตาการใช้งานลง Firebase ไม่สำเร็จ");
    if(error?.name==="AbortError")throw new Error("API ใช้เวลาตอบกลับเกิน 25 วินาที · ยกเลิกคำขอแล้ว");
    throw error;
   }finally{
    clearTimeout(timeoutId);
   }
   usage=recordUsage(response,batch.length);
   const apiError=!response.ok||payload?.status==="error"||Boolean(payload?.code);
   if(apiError){
    batch.forEach(symbol=>queueState[symbol]="saving");
    syncStatus="ได้รับคำตอบจาก API แล้ว · กำลังบันทึกโควตา";
    drawWindows();
    const usageSaved=await persist({stockUsage:usage},{fastPatch:true});
    if(!usageSaved)throw new Error("บันทึกโควตาการใช้งานลง Firebase ไม่สำเร็จ");
    batch.forEach(symbol=>{queueState[symbol]="failed";failed.push(symbol)});
    const limited=response.status===429||Number(payload?.code)===429;
    syncStatus=limited
     ?"API จำกัดการเรียก (429) · หยุดคิวเพื่อรอรอบถัดไป"
     :"ชุดที่ "+queueBatch+" ดึงไม่สำเร็จ: "+(payload?.message||("HTTP "+response.status));
    if(limited)break;
   }else{
    const batchQuotes={};
    const batchFetchedAt=new Date().toISOString();
    let batchValid=true;
    for(const symbol of batch){
     const quote=payload?.[symbol]||(batch.length===1&&payload?.symbol?payload:null);
     const validQuote=quote&&typeof quote==="object"&&quote.close!==undefined&&quote.close!==null&&!quote.status&&!quote.code;
     if(validQuote){
      const previous=db.stockQuotes?.[symbol]||{};
      batchQuotes[symbol]={...previous,...quote,symbol,fetchedAt:batchFetchedAt,paysDividend:previous.paysDividend??null};
     }
     else batchValid=false;
    }
    if(!batchValid){
     batch.forEach(symbol=>queueState[symbol]="saving");
     syncStatus="ข้อมูลไม่ครบ · กำลังบันทึกโควตา";
     drawWindows();
     const usageSaved=await persist({stockUsage:usage},{fastPatch:true});
     if(!usageSaved)throw new Error("บันทึกโควตาการใช้งานลง Firebase ไม่สำเร็จ");
     batch.forEach(symbol=>{queueState[symbol]="failed";failed.push(symbol)});
     syncStatus="ชุดที่ "+queueBatch+" ได้ข้อมูลไม่ครบ · ไม่บันทึกชุดนี้";
    }else{
     batch.forEach(symbol=>queueState[symbol]="saving");
     syncStatus="กำลังบันทึกราคาหุ้นชุดที่ "+queueBatch+" ลง Firebase";
     drawWindows();
     const saved=await persist({stockUsage:usage,stockQuotes:batchQuotes},{fastPatch:true});
     if(saved){
      batch.forEach(symbol=>queueState[symbol]="success");
      queueCompleted+=batch.length;
      syncStatus="บันทึกชุดที่ "+queueBatch+" ลง Firebase แล้ว · "+queueCompleted+" / "+queueTotal+" หุ้น";
     }else{
      batch.forEach(symbol=>{queueState[symbol]="failed";failed.push(symbol)});
      quoteSaveFailed=true;
      syncStatus="บันทึกชุดที่ "+queueBatch+" ไม่สำเร็จ · หยุดคิว";
     }
    }
   }
   syncProgress=queueCompleted+" / "+queueTotal;
   drawWindows();
   if(quoteSaveFailed)break;
  }
  queue.forEach(symbol=>{if(queueState[symbol]==="waiting"){queueState[symbol]="failed";failed.push(symbol)}});
  if(failed.length||queueCompleted!==queueTotal){
   syncStatus="อัปเดตบางส่วน · บันทึกสำเร็จ "+queueCompleted+" / "+queueTotal+" หุ้น · ไม่สำเร็จ "+failed.length+" หุ้น";
   toast("บันทึกข้อมูลชุดที่สำเร็จแล้ว · ยังมีหุ้นที่อัปเดตไม่ครบ");
  }else{
   syncStatus="อัปเดตและบันทึก Firebase ครบแล้ว "+queueCompleted+" / "+queueTotal+" หุ้น";
   toast("อัปเดตและบันทึกหุ้นครบทั้ง 38 ตัวลง Firebase แล้ว");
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
