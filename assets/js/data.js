export const seed = {
 accounts:[
  {id:"a1",name:"เงินสด",type:"เงินสด",scope:"personal",balance:8500},
  {id:"a2",name:"บัญชีธนาคารหลัก",type:"ธนาคาร",scope:"personal",balance:42850},
  {id:"a3",name:"บัญชีร้านค้า",type:"ธนาคาร",scope:"business",balance:62400},
  {id:"a4",name:"E-Wallet",type:"Wallet",scope:"business",balance:3850}
 ],
 transactions:[
  {id:"t1",description:"ยอดขายเสื้อยืด Basic",amount:4590,type:"income",category:"ยอดขายสินค้า",date:"2026-12-08",time:"10:24",scope:"business",accountId:"a3"},
  {id:"t2",description:"ซื้อสินค้าเข้าสต็อก",amount:1850,type:"expense",category:"ต้นทุนสินค้า",date:"2026-12-08",time:"11:05",scope:"business",accountId:"a3"},
  {id:"t3",description:"ค่าน้ำและค่าไฟ",amount:1680,type:"expense",category:"บ้าน",date:"2026-12-07",time:"19:32",scope:"personal",accountId:"a2"},
  {id:"t4",description:"ค่าอาหารประจำสัปดาห์",amount:1250,type:"expense",category:"อาหาร",date:"2026-12-07",time:"12:18",scope:"personal",accountId:"a1"},
  {id:"t5",description:"ค่าจัดส่งพัสดุ",amount:420,type:"expense",category:"ค่าขนส่ง",date:"2026-12-06",time:"15:46",scope:"business",accountId:"a4"},
  {id:"t6",description:"เงินเดือน",amount:28500,type:"income",category:"รายได้ประจำ",date:"2026-12-01",time:"08:30",scope:"personal",accountId:"a2"},
  {id:"t7",description:"ค่าโฆษณาร้านค้า",amount:900,type:"expense",category:"การตลาด",date:"2026-12-05",time:"16:12",scope:"business",accountId:"a3"},
  {id:"t8",description:"อาหารสัตว์เลี้ยง",amount:780,type:"expense",category:"สัตว์เลี้ยง",date:"2026-12-04",time:"09:15",scope:"personal",accountId:"a2"}
 ],
 priorities:[
  {id:"p1",rank:"P1",name:"ค่าใช้จ่ายประจำ",description:"บ้าน อาหาร ค่าน้ำไฟ และหนี้ที่ถึงกำหนด",budget:14000,spent:2930},
  {id:"p2",rank:"P2",name:"ค่าใช้จ่ายในการดำเนินชีวิต",description:"รถ โทรศัพท์ สัตว์เลี้ยง และค่าเดินทาง",budget:6500,spent:1980},
  {id:"p3",rank:"P3",name:"เป้าหมายการเงิน",description:"เงินออมและเงินสำรองฉุกเฉิน",budget:5000,spent:0},
  {id:"p4",rank:"P4",name:"ความต้องการส่วนตัว",description:"ค่าขนม ช้อปปิ้ง ใช้จากเงินคงเหลือ",budget:2500,spent:0}
 ],
 budgets:[
  {id:"b1",name:"ค่าใช้จ่ายส่วนตัว",scope:"personal",limit:28000,used:4910},
  {id:"b2",name:"ต้นทุนและดำเนินงานร้าน",scope:"business",limit:18000,used:3170},
  {id:"b3",name:"การตลาด",scope:"business",limit:3000,used:900}
 ],
 debts:[{id:"d1",name:"ผ่อนโทรศัพท์",person:"คุณ",principal:24000,remaining:9600,payment:1200,due:"2026-12-15"},{id:"d2",name:"สินเชื่อส่วนบุคคล",person:"คุณ",principal:50000,remaining:28500,payment:2500,due:"2026-12-20"}],
 customTables:[{id:"ct1",name:"คำสั่งซื้อร้านค้า",columns:[{id:"order",name:"เลขคำสั่งซื้อ"},{id:"customer",name:"ลูกค้า"},{id:"total",name:"ยอดรวม"},{id:"status",name:"สถานะ"}],rows:[{id:"r1",order:"FM-1208-01",customer:"ลูกค้า A",total:"1,290",status:"จัดส่งแล้ว"},{id:"r2",order:"FM-1208-02",customer:"ลูกค้า B",total:"890",status:"รอจัดส่ง"}]}]
};