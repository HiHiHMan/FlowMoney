export const seed = {
 categories:[
  {id:"cg4",name:"เป้าหมายการเงิน",color:"#3b82f6",children:[{id:"c15",name:"เงินออม",color:"#a78bfa",priorityId:"p3"},{id:"c16",name:"เงินสำรองฉุกเฉิน",color:"#f472b6",priorityId:"p3"}]},
  {id:"cg2",name:"ค่าใช้จ่ายประจำวัน",color:"#ef4444",children:[{id:"c3",name:"บ้าน",color:"#2563eb"},{id:"c4",name:"อาหาร",color:"#38bdf8"},{id:"c5",name:"ผ่อนโทรศัพท์",color:"#c084fc"},{id:"c6",name:"สัตว์เลี้ยง",color:"#ec4899"},{id:"c7",name:"รถ",color:"#0ea5e9"},{id:"c8",name:"เดินทาง",color:"#6366f1"},{id:"c9",name:"ความต้องการส่วนตัว",color:"#e879f9"}]},
  {id:"cg3",name:"ค่าใช้จ่ายร้านค้า",color:"#d946ef",children:[{id:"c10",name:"ต้นทุนสินค้า",color:"#22d3ee"},{id:"c11",name:"บรรจุภัณฑ์",color:"#f0abfc"},{id:"c12",name:"ค่าขนส่ง",color:"#60a5fa"},{id:"c13",name:"การตลาด",color:"#facc15"},{id:"c14",name:"ค่าธรรมเนียม",color:"#a5b4fc"}]},
  {id:"cg5",name:"รายได้",color:"#16A34A",children:[{id:"c17",name:"ขายสินค้า",color:"#22C55E"}]}
 ],
 accounts:[
  {id:"a1",name:"เงินสด",type:"เงินสด",scope:"personal",openingBalance:10000,balance:8430},
  {id:"a2",name:"บัญชีธนาคารหลัก",type:"ธนาคาร",scope:"personal",openingBalance:50000,balance:73740},
  {id:"a3",name:"บัญชีร้านค้า",type:"ธนาคาร",scope:"business",openingBalance:60000,balance:61715},
  {id:"a4",name:"E-Wallet ร้านค้า",type:"Wallet",scope:"business",openingBalance:5000,balance:4230}
 ],
 transactions:[],
 priorities:[
  {id:"p1",rank:"P1",name:"ค่าใช้จ่ายประจำ",description:"บ้าน อาหาร ค่าน้ำไฟ และหนี้ที่ถึงกำหนด",budget:14000,spent:2930},
  {id:"p2",rank:"P2",name:"ค่าใช้จ่ายในการดำเนินชีวิต",description:"รถ โทรศัพท์ สัตว์เลี้ยง และค่าเดินทาง",budget:6500,spent:3080},
  {id:"p3",rank:"P3",name:"เป้าหมายการเงิน",description:"เงินออมและเงินสำรองฉุกเฉิน",budget:5000,spent:0},
  {id:"p4",rank:"P4",name:"ความต้องการส่วนตัว",description:"ค่าขนมและช้อปปิ้ง ใช้จากเงินคงเหลือ",budget:2500,spent:320}
 ],
 budgets:[
  {id:"b1",name:"ค่าใช้จ่ายส่วนตัว",scope:"personal",limit:28000,used:6330},
  {id:"b2",name:"ต้นทุนสินค้าและจัดส่ง",scope:"business",limit:12000,used:2620},
  {id:"b3",name:"การตลาด",scope:"business",limit:3000,used:900},
  {id:"b4",name:"ค่าธรรมเนียมระบบ",scope:"business",limit:1000,used:125}
 ],
 debts:[
  {id:"d1",name:"ผ่อนโทรศัพท์",person:"คุณ",principal:24000,remaining:9600,payment:1200,due:"2026-12-15"},
  {id:"d2",name:"สินเชื่อส่วนบุคคล",person:"คุณ",principal:50000,remaining:28500,payment:2500,due:"2026-12-20"}
 ],
 customTables:[
  {id:"ct1",name:"คำสั่งซื้อร้านค้า",columns:[{id:"order",name:"เลขคำสั่งซื้อ"},{id:"customer",name:"ลูกค้า"},{id:"total",name:"ยอดรวม"},{id:"status",name:"สถานะ"}],rows:[
   {id:"r1",order:"FM-1208-01",customer:"ลูกค้า A",total:"1,290",status:"จัดส่งแล้ว"},
   {id:"r2",order:"FM-1208-02",customer:"ลูกค้า B",total:"890",status:"จัดส่งแล้ว"},
   {id:"r3",order:"FM-1208-03",customer:"ลูกค้า C",total:"1,590",status:"กำลังจัดส่ง"},
   {id:"r4",order:"FM-1208-04",customer:"ลูกค้า D",total:"820",status:"รอจัดส่ง"}
  ]}
 ]
};
