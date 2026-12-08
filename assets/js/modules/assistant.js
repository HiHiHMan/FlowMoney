import { transactionStore } from "../data/store.js";

const money = n => new Intl.NumberFormat("th-TH",{style:"currency",currency:"THB",maximumFractionDigits:2}).format(n);
export function initAssistant(){
 const form=document.querySelector("#chat-form"),input=document.querySelector("#chat-input"),messages=document.querySelector("#chat-messages"),fileInput=document.querySelector("#slip-input");
 let pending=null;
 function bubble(text,kind="assistant"){const el=document.createElement("div");el.className="chat-bubble "+(kind==="user"?"user-bubble":"assistant-bubble");el.textContent=text;messages.append(el);messages.scrollTop=messages.scrollHeight;return el;}
 function suggest(text){
  const amountMatch=text.match(/(?:฿|บาท)?\s*([0-9][0-9,]*(?:\.\d{1,2})?)/);
  if(/บันทึก|จ่าย|ซื้อ|ค่า|โอน|รับเงิน|ขายได้/.test(text)&&amountMatch){
   const amount=Number(amountMatch[1].replace(/,/g,""));
   if(amount>0){const type=/รับเงิน|ขายได้|รายรับ|ได้เงิน/.test(text)?"income":"expense";const description=text.replace(/[0-9,]+(?:\.\d+)?/g,"").replace(/บันทึก|ให้หน่อย|ลงบัญชี|บาท|฿/g,"").trim()||"รายการจาก AI";
    pending={description,amount,type,category:type==="income"?"รายรับอื่น":"ค่าใช้จ่ายทั่วไป",date:new Date().toISOString().slice(0,10),scope:"personal"};
    const card=document.createElement("div");card.className="ai-preview";card.innerHTML=`<strong>ตรวจสอบรายการก่อนบันทึก</strong><span>${type==="income"?"รายรับ":"รายจ่าย"} · ${description}</span><b>${money(amount)}</b><div><button class="primary-button" data-confirm-ai>ยืนยันบันทึก</button><button class="subtle-button" data-cancel-ai>ยกเลิก</button></div>`;
    messages.append(card);messages.scrollTop=messages.scrollHeight;return;
   }
  }
  const items=transactionStore.getAll(),income=items.filter(x=>x.type==="income").reduce((s,x)=>s+x.amount,0),expense=items.filter(x=>x.type==="expense").reduce((s,x)=>s+x.amount,0);
  if(/สรุป|เหลือ|รายรับ|รายจ่าย|ภาพรวม|วิเคราะห์/.test(text))return `จากข้อมูลตัวอย่างในเครื่อง: รายรับรวม ${money(income)} รายจ่ายรวม ${money(expense)} คงเหลือสุทธิ ${money(income-expense)} (ตัวเลขนี้เป็นข้อมูลสาธิต ไม่ใช่ยอดเงินจริง)`;
  return "ผมเข้าใจคำสั่งแล้ว แต่โหมดนี้ยังเป็น AI จำลองครับ ลองพิมพ์ เช่น “บันทึกค่ากาแฟ 65 บาท” หรือ “สรุปรายรับรายจ่าย”";
 }
 form?.addEventListener("submit",event=>{event.preventDefault();const text=input.value.trim();if(!text)return;bubble(text,"user");input.value="";bubble(suggest(text));});
 messages?.addEventListener("click",event=>{
  if(event.target.closest("[data-confirm-ai]")&&pending){transactionStore.add(pending);bubble("บันทึกรายการตัวอย่างเรียบร้อยแล้ว");pending=null;event.target.closest(".ai-preview")?.remove();}
  if(event.target.closest("[data-cancel-ai]")){pending=null;event.target.closest(".ai-preview")?.remove();bubble("ยกเลิกรายการแล้ว");}
 });
 document.querySelector("#open-assistant")?.addEventListener("click",()=>document.querySelector('[data-open="assistant"]')?.click());
 document.querySelector("#attach-slip")?.addEventListener("click",()=>fileInput?.click());
 fileInput?.addEventListener("change",()=>{
  const file=fileInput.files?.[0];if(!file)return;
  if(!file.type.startsWith("image/")){bubble("กรุณาเลือกไฟล์รูปภาพ");return;}
  bubble("แนบไฟล์: "+file.name,"user");
  bubble("ได้รับภาพแล้ว (โหมดสาธิต) ระบบจริงจะทำ OCR เพื่ออ่านวันที่ ยอดเงิน และร้านค้า จากนั้นให้คุณตรวจสอบก่อนบันทึก โดยภาพนี้ไม่ได้ถูกอัปโหลดหรือจัดเก็บ");
  fileInput.value="";
 });
}
