const esc=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const number=value=>value===null||value===undefined||value===""?null:Number.isFinite(Number(value))?Number(value):null;
const money=(value,currency="USD")=>value==null?"—":new Intl.NumberFormat("en-US",{style:"currency",currency,maximumFractionDigits:2}).format(Number(value));
const compact=value=>value==null?"—":new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:2}).format(Number(value));
function sparkline(history,positive){
 const values=(Array.isArray(history)?history:[]).map(item=>number(typeof item==="object"?item.close??item.value:item)).filter(value=>value!==null);
 if(values.length<2)return '<div class="ticker-chart-empty"><span></span><small>กราฟจะแสดงเมื่อมีข้อมูลย้อนหลัง</small></div>';
 const min=Math.min(...values),max=Math.max(...values),range=max-min||1;
 const points=values.map((value,index)=>`${(index/(values.length-1))*210},${58-((value-min)/range)*48}`).join(" ");
 return `<svg class="ticker-sparkline" viewBox="0 0 210 64" preserveAspectRatio="none" role="img" aria-label="กราฟราคาในอดีต"><polyline points="${points}" fill="none" stroke="${positive?"#22c58b":"#f42c52"}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function tickerCard(symbol,quote={}){
 const price=number(quote.close??quote.price),change=number(quote.percent_change??quote.change_percent),positive=change!==null&&change>=0;
 const currency=quote.currency||"USD",volume=number(quote.volume),exchange=quote.exchange||"";
 const direction=change===null?"neutral":positive?"up":"down";
 const history=quote.history||quote.sparkline||[];
 return `<article class="ticker-card" data-stock-card="${esc(symbol)}" aria-label="${esc(symbol)} stock ticker card">
  <button class="ticker-card-dismiss" type="button" data-stock-remove="${esc(symbol)}" title="นำหุ้นออกจากรายการ" aria-label="นำ ${esc(symbol)} ออกจากรายการ">×</button>
  <div class="ticker-card-head">
   <div class="ticker-card-identity"><h3>${esc(symbol)}</h3><span>${volume===null?"ปริมาณซื้อขาย —":compact(volume)+" vol"}</span></div>
   <div class="ticker-card-quote"><strong class="${direction}">${money(price,currency)}</strong><span class="${direction}">${change===null?"—":(positive?"▲ ":"▼ ")+Math.abs(change).toFixed(2)+"%"}</span></div>
  </div>
  <div class="ticker-card-middle"><div class="ticker-card-chart">${sparkline(history,positive)}<div class="ticker-card-exchange">${esc(exchange||"ตลาดหลักทรัพย์ —")}</div></div>
   <div class="ticker-card-signal"><span class="ticker-signal-mark ${direction}">${change===null?"·":positive?"↑":"↓"}</span><small>${change===null?"รอราคา":positive?"ปรับตัวขึ้น":"ปรับตัวลง"}</small></div>
  </div>
  <div class="ticker-card-footer"><span>Previous Close <b>${money(number(quote.previous_close),currency)}</b></span><span>Day Range <b>${quote.low!=null&&quote.high!=null?money(quote.low,currency)+" – "+money(quote.high,currency):"—"}</b></span></div>
 </article>`;
}
export function renderStocksWindow(db){
 const symbols=Array.isArray(db.stockWatchlist)?db.stockWatchlist:[];
 const quotes=db.stockQuotes&&typeof db.stockQuotes==="object"?db.stockQuotes:{};
 const cards=symbols.map(symbol=>tickerCard(symbol,quotes[symbol]||{})).join("");
 return `<section class="stocks-page">
  <header class="stocks-heading"><div><span class="stocks-eyebrow">MARKET WATCH</span><h2>หุ้นของฉัน</h2><p>ติดตามราคาและความเคลื่อนไหวของหุ้นในรายการ</p></div><span class="stocks-count">${symbols.length} SYMBOLS</span></header>
  <div class="stocks-toolbar"><label class="stocks-search"><span>⌕</span><input type="search" data-stock-search placeholder="ค้นหา Symbol ในรายการ..." autocomplete="off"></label><form class="stocks-add-form" data-stock-add-form><input type="text" data-stock-symbol placeholder="เพิ่ม Symbol เช่น AAPL" maxlength="20" autocomplete="off" aria-label="Symbol หุ้น"><button type="submit">＋ เพิ่มหุ้น</button></form></div>
  <div class="ticker-card-grid" data-stock-grid>${cards||'<div class="stocks-empty"><b>ยังไม่มีหุ้นในรายการ</b><span>พิมพ์ Symbol ด้านบนเพื่อเริ่มเพิ่มหุ้นที่ต้องการติดตาม</span></div>'}</div>
  <p class="stocks-footnote">ราคาหุ้นและกราฟย้อนหลังจะแสดงเมื่อเชื่อมต่อแหล่งข้อมูลตลาด · ไม่มีการสร้างราคาหรือคะแนนวิเคราะห์จำลอง</p>
 </section>`;
}
export function bindStocksWindow(host,db,persist,toast,drawWindows){
 host.removeEventListener("click",host._stocksClickHandler);
 host.removeEventListener("submit",host._stocksSubmitHandler);
 host.removeEventListener("input",host._stocksInputHandler);
 host._stocksClickHandler=event=>{
  const remove=event.target.closest("[data-stock-remove]");
  if(!remove||!host.contains(remove))return;
  event.preventDefault();event.stopPropagation();
  const symbol=String(remove.dataset.stockRemove||"");
  db.stockWatchlist=(db.stockWatchlist||[]).filter(item=>String(item)!==symbol);
  persist();drawWindows();toast("นำ "+symbol+" ออกจากรายการแล้ว");
 };
 host._stocksSubmitHandler=event=>{
  const form=event.target.closest("[data-stock-add-form]");
  if(!form||!host.contains(form))return;
  event.preventDefault();event.stopPropagation();
  const input=form.querySelector("[data-stock-symbol]"),symbol=String(input?.value||"").trim().toUpperCase();
  if(!/^[A-Z0-9.-]{1,20}$/.test(symbol)){toast("กรุณาระบุ Symbol ให้ถูกต้อง");return}
  db.stockWatchlist=Array.isArray(db.stockWatchlist)?db.stockWatchlist:[];
  if(db.stockWatchlist.includes(symbol)){toast("มี "+symbol+" ในรายการแล้ว");return}
  db.stockWatchlist.push(symbol);persist();drawWindows();toast("เพิ่ม "+symbol+" แล้ว");
 };
 host._stocksInputHandler=event=>{
  const search=event.target.closest("[data-stock-search]");
  if(!search||!host.contains(search))return;
  const query=search.value.trim().toUpperCase();
  host.querySelectorAll("[data-stock-card]").forEach(card=>{card.hidden=!card.dataset.stockCard.includes(query)});
 };
 host.addEventListener("click",host._stocksClickHandler);
 host.addEventListener("submit",host._stocksSubmitHandler);
 host.addEventListener("input",host._stocksInputHandler);
}
