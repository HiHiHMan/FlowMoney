export const seed = {
 categories:[
  {id:"cg1",name:"รายรับ",color:"#facc15",children:[{id:"c1",name:"รายได้ประจำ",color:"#facc15"},{id:"c2",name:"ยอดขายสินค้า",color:"#38bdf8"}]},
  {id:"cg2",name:"ค่าใช้จ่ายประจำ",color:"#2563eb",children:[{id:"c3",name:"บ้าน",color:"#2563eb"},{id:"c4",name:"อาหาร",color:"#38bdf8"},{id:"c5",name:"ผ่อนโทรศัพท์",color:"#c084fc"},{id:"c6",name:"สัตว์เลี้ยง",color:"#ec4899"},{id:"c7",name:"รถ",color:"#0ea5e9"},{id:"c8",name:"เดินทาง",color:"#6366f1"},{id:"c9",name:"ความต้องการส่วนตัว",color:"#e879f9"}]},
  {id:"cg3",name:"ค่าใช้จ่ายร้านค้า",color:"#22d3ee",children:[{id:"c10",name:"ต้นทุนสินค้า",color:"#22d3ee"},{id:"c11",name:"บรรจุภัณฑ์",color:"#f0abfc"},{id:"c12",name:"ค่าขนส่ง",color:"#60a5fa"},{id:"c13",name:"การตลาด",color:"#facc15"},{id:"c14",name:"ค่าธรรมเนียม",color:"#a5b4fc"}]},
  {id:"cg4",name:"เป้าหมายการเงิน",color:"#a78bfa",children:[{id:"c15",name:"เงินออม",color:"#a78bfa",priorityId:"p3"},{id:"c16",name:"เงินสำรองฉุกเฉิน",color:"#f472b6",priorityId:"p3"}]}
 ],
 accounts:[
  {id:"a1",name:"เงินสด",type:"เงินสด",scope:"personal",openingBalance:10000,balance:8430},
  {id:"a2",name:"บัญชีธนาคารหลัก",type:"ธนาคาร",scope:"personal",openingBalance:50000,balance:73740},
  {id:"a3",name:"บัญชีร้านค้า",type:"ธนาคาร",scope:"business",openingBalance:60000,balance:61715},
  {id:"a4",name:"E-Wallet ร้านค้า",type:"Wallet",scope:"business",openingBalance:5000,balance:4230}
 ],
 transactions:[
  {id:"t1",description:"เงินเดือนประจำ",amount:28500,type:"income",category:"รายได้ประจำ",date:"2026-12-01",time:"08:30",scope:"personal",accountId:"a2"},
  {id:"t2",description:"ค่าน้ำและค่าไฟ",amount:1680,type:"expense",category:"บ้าน",date:"2026-12-02",time:"18:20",scope:"personal",accountId:"a2"},
  {id:"t3",description:"ซื้อของเข้าบ้าน",amount:1250,type:"expense",category:"อาหาร",date:"2026-12-03",time:"12:15",scope:"personal",accountId:"a1"},
  {id:"t4",description:"ค่างวดโทรศัพท์",amount:1200,type:"expense",category:"ผ่อนโทรศัพท์",date:"2026-12-04",time:"09:10",scope:"personal",accountId:"a2"},
  {id:"t5",description:"อาหารสัตว์เลี้ยง",amount:780,type:"expense",category:"สัตว์เลี้ยง",date:"2026-12-05",time:"17:40",scope:"personal",accountId:"a2"},
  {id:"t6",description:"เติมน้ำมันรถ",amount:650,type:"expense",category:"รถ",date:"2026-12-06",time:"10:05",scope:"personal",accountId:"a2"},
  {id:"t7",description:"ค่าเดินทาง",amount:450,type:"expense",category:"เดินทาง",date:"2026-12-07",time:"08:15",scope:"personal",accountId:"a2"},
  {id:"t8",description:"กาแฟและขนม",amount:320,type:"expense",category:"ความต้องการส่วนตัว",date:"2026-12-08",time:"09:25",scope:"personal",accountId:"a1"},
  {id:"t9",description:"ยอดขายคำสั่งซื้อ FM-1208-01",amount:1290,type:"income",category:"ยอดขายสินค้า",date:"2026-12-08",time:"09:40",scope:"business",accountId:"a3"},
  {id:"t10",description:"ยอดขายคำสั่งซื้อ FM-1208-02",amount:890,type:"income",category:"ยอดขายสินค้า",date:"2026-12-08",time:"10:05",scope:"business",accountId:"a3"},
  {id:"t11",description:"ยอดขายคำสั่งซื้อ FM-1208-03",amount:1590,type:"income",category:"ยอดขายสินค้า",date:"2026-12-08",time:"10:30",scope:"business",accountId:"a3"},
  {id:"t12",description:"ยอดขายคำสั่งซื้อ FM-1208-04",amount:820,type:"income",category:"ยอดขายสินค้า",date:"2026-12-08",time:"11:10",scope:"business",accountId:"a3"},
  {id:"t13",description:"ซื้อสินค้าเข้าสต็อก",amount:1850,type:"expense",category:"ต้นทุนสินค้า",date:"2026-12-06",time:"14:20",scope:"business",accountId:"a3"},
  {id:"t14",description:"กล่องและวัสดุบรรจุ",amount:350,type:"expense",category:"บรรจุภัณฑ์",date:"2026-12-07",time:"13:45",scope:"business",accountId:"a4"},
  {id:"t15",description:"ค่าจัดส่งพัสดุ",amount:420,type:"expense",category:"ค่าขนส่ง",date:"2026-12-08",time:"11:45",scope:"business",accountId:"a4"},
  {id:"t16",description:"ค่าโฆษณาร้านค้า",amount:900,type:"expense",category:"การตลาด",date:"2026-12-05",time:"16:12",scope:"business",accountId:"a3"},
  {id:"t17",description:"ค่าธรรมเนียมแพลตฟอร์ม",amount:125,type:"expense",category:"ค่าธรรมเนียม",date:"2026-12-08",time:"12:00",scope:"business",accountId:"a3"}
 ],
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
