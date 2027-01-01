import {renderStockWindow,bindStockWindow} from "./stocks.js?v=20270101-bangkok-current-date";
import {renderAllocationGame,bindAllocationGame} from "./allocation-game.js?v=20270101-fix-allocation-remove";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const translations={
 "ภาพรวม":"Overview","ภาพรวมการเงิน":"Financial Overview","ธุรกรรม":"Transactions","จัดการหมวดหมู่":"Manage Categories","Priority":"Priority","งบประมาณ":"Budgets","บัญชี":"Accounts","หนี้สิน":"Debts","การเงินร้านค้า":"Business Finance","ร้านค้า":"Shop","วางแผนภาษี":"Tax Planning","ปฏิทินนัดหมาย":"Appointment Calendar","ปฏิทิน":"Calendar","นัดหมาย":"Appointments","เพิ่มนัดหมาย":"Add Appointment","วันนี้":"Today","เดือนก่อนหน้า":"Previous month","เดือนถัดไป":"Next month","ไม่มีนัดหมายในวันนี้":"No appointments for this day","หัวข้อนัดหมาย":"Appointment title","สถานที่":"Location","รายละเอียดเพิ่มเติม":"Additional details","บันทึกนัดหมาย":"Save appointment","แก้ไขนัดหมาย":"Edit appointment","ลบนัดหมาย":"Delete appointment","ยืนยันการลบนัดหมาย":"Confirm appointment deletion","ต้องการลบนัดหมายนี้ใช่หรือไม่?":"Delete this appointment?","เลือกวันที่":"Select a date","ทำซ้ำทุกวัน":"Repeat daily","นัดหมายประจำวัน":"Daily appointment",
 "พื้นที่จัดการการเงิน":"Your Finance Workspace","ในแบบของคุณ":"Your Way","จัดหน้าต่างเป็นสองคอลัมน์ ลากหัวหน้าต่างเพื่อสลับตำแหน่ง หรือขยายเต็มพื้นที่ทำงาน":"Arrange windows in two columns, drag headers to reorder, or maximize your workspace.","ลากหน้าต่างไปวางบนอีกหน้าต่างเพื่อสลับตำแหน่ง":"Drag a window onto another to swap positions","ปุ่ม □ เพื่อขยายเต็มพื้นที่ และกดอีกครั้งเพื่อคืนค่า":"Use □ to maximize, then again to restore",
 "เลือกธีม":"Choose theme","ย่อ":"Minimize","ขยายเต็มพื้นที่":"Maximize","ลากขอบซ้ายเพื่อปรับความกว้าง":"Drag left edge to resize","ลากขอบขวาเพื่อปรับความกว้าง":"Drag right edge to resize","ลากขอบล่างเพื่อปรับความสูง":"Drag bottom edge to resize","ปิดหน้าต่างทั้งหมด":"Close all windows",
 "รายการล่าสุด":"Recent Transactions","ดูทั้งหมด":"View All","บัญชีของฉัน":"My Accounts","จัดการบัญชี":"Manage Accounts","รายรับทั้งหมด":"Total Income","รายจ่ายทั้งหมด":"Total Expenses","คงเหลือสุทธิ":"Net Balance","กำไรร้านค้า":"Business Profit","ค่าใช้จ่ายเฉลี่ยต่อเดือน":"Average Monthly Expenses","เฉลี่ย/เดือน":"Monthly Avg.","ยอดปัจจุบัน":"Current Amount","มูลค่าคงเหลือรวม":"Total Remaining Value","มูลค่าคงเหลือ":"Remaining Value","ยอดเงินรับรวมก่อนหักรายจ่าย":"Total Income Before Expenses","บัญชีเงินบาท":"THB Accounts","บัญชีดอลลาร์":"USD Accounts",
 "รายการ":"Item","หมวดหมู่":"Category","หมวดหมู่ย่อย":"Subcategory","บัญชี":"Accounts","วันที่":"Date","เวลา":"Time","ประเภท":"Type","จำนวนเงิน":"Amount","ทุกขอบเขต":"All Scopes","ส่วนตัว":"Personal","บัญชีหุ้น":"Stock Account","ธุรกิจ":"Business","ร้านค้า":"Business","ค้นหารายการ...":"Search transactions...","เพิ่มธุรกรรม":"Add Transaction","ยังไม่มีรายการ":"No records yet","ไม่ระบุบัญชี":"Unassigned account","รายรับ":"Income","รายจ่าย":"Expense","บันทึก":"Save","ยกเลิก":"Cancel","แก้ไข":"Edit","ลบ":"Delete","ยืนยัน":"Confirm","ยืนยันการลบ":"Confirm Delete","เพิ่ม":"Add","เพิ่มรายการ":"Add Item","ชื่อ":"Name","รายละเอียด":"Details","จำนวน":"Quantity","ยอดเงิน":"Account Balance","Portfolio":"Portfolio","หมายเหตุ":"Note",
 "หมวดหมู่ทั้งหมด":"All Categories","เพิ่มหมวดหมู่หลัก":"Add Main Category","เพิ่มหมวดหมู่ย่อย":"Add Subcategory","ยังไม่มีหมวดหมู่ย่อย":"No subcategories","ลบหมวดหมู่ย่อย":"Delete Subcategory","ลบหมวดหมู่หลัก":"Delete Main Category","special":"special",
 "รายการหนี้":"Debt Items","ยอดเริ่มต้น":"Initial Balance","ยอดคงเหลือ":"Remaining Balance","ค่างวด":"Installment","วันครบกำหนด":"Due Date","เพิ่มหนี้":"Add Debt","แก้ไขหนี้":"Edit Debt","ชำระแล้ว":"Paid","ยอดปัจจุบัน":"Current Amount",
 "งบประมาณ":"Budgets","งบประมาณทั้งหมด":"Total Budget","ใช้ไป":"Spent","คงเหลือ":"Remaining","เพิ่มงบประมาณ":"Add Budget",
 "Priority":"Priority","ลำดับความสำคัญ":"Priority Order",
 "คำนวณภาษีเงินได้บุคคลธรรมดา":"Personal Income Tax Calculator","เลือกบัญชีจากหน้าจัดการบัญชี เพื่อคำนวณแยกตามบัญชี":"Choose an account to calculate tax separately.","บัญชีที่เลือก:":"Selected account:","ยังไม่มีบัญชี":"No accounts yet","ปีภาษี":"Tax Year","ภาษีประมาณการที่ต้องชำระเพิ่ม":"Estimated Tax Due","คำนวณจากข้อมูลที่จัดประเภทแล้ว":"Based on categorized records","รายรับที่จัดประเภทแล้ว":"Categorized Income","เงินได้สุทธิหลังหักรายการ":"Net Taxable Income","ภาษีหัก ณ ที่จ่าย":"Withholding Tax","ตรวจสอบรายได้":"Review Income","ดึงรายการรายรับตามปีภาษีจากธุรกรรมที่บันทึกไว้":"Income transactions for the selected tax year","รอตรวจสอบ":"Needs Review","เงินเดือน":"Salary","ธุรกิจ / ค้าขาย":"Business / Trading","ไม่ใช่เงินได้":"Not Income","ยังไม่มีรายการรายรับในปีนี้":"No income records for this year",
 "ผู้ช่วยการเงิน":"Finance Assistant","สวัสดีครับ 👋":"Hello! 👋","วันนี้ให้ช่วยจัดการเรื่องการเงินอะไรดีครับ":"How can I help with your finances today?","คุณสามารถพิมพ์คำสั่ง หรือแนบสลิปเพื่อบันทึกรายการได้เลย":"Type a command or attach a receipt to record a transaction.","ส่งข้อความถึง FlowMoney...":"Message FlowMoney...","แนบสลิป":"Attach receipt","ปิดแชต":"Close chat","ส่ง":"Send","AI อาจอ่านข้อมูลผิดพลาด โปรดตรวจสอบก่อนบันทึก · ไม่เก็บภาพสลิปถาวร":"AI may make mistakes. Review before saving · Receipt images are not stored.",
 "เข้าสู่ระบบ":"Sign In","ออกจากระบบ":"Sign Out","ชื่อบัญชี":"Account Email","รหัสผ่าน":"Password","อีเมลที่ใช้เข้าสู่ระบบ":"Email address","กรอกรหัสผ่าน":"Enter password","กำลังตรวจสอบสถานะบัญชี":"Checking account status","กำลังเชื่อมต่ออย่างปลอดภัย โปรดรอสักครู่":"Connecting securely. Please wait.","ยืนยันบัญชีแล้ว":"Account verified","กำลังโหลดข้อมูลพื้นที่ทำงานจาก Firebase…":"Loading workspace data from Firebase…","โหลดข้อมูลจาก Firebase แล้ว":"Workspace loaded from Firebase","ยังไม่ได้เข้าสู่ระบบ":"Signed out","Connecting · ยังไม่ได้เข้าสู่ระบบ":"Connecting · Signed out","บันทึกข้อมูลลง Firebase แล้ว":"Saved to Firebase","บันทึก Firebase ไม่สำเร็จ กรุณาตรวจสอบสิทธิ์ฐานข้อมูล":"Could not save to Firebase. Check database permissions.","ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase":"Not ready to save. Connect to Firebase first.",
 "ยืนยันการลบหมวดหมู่ย่อย":"Confirm Subcategory Deletion","ต้องการลบ":"Remove","ลบหมวดหมู่ย่อยเรียบร้อยแล้ว":"Subcategory deleted","ลบหมวดหมู่เรียบร้อยแล้ว":"Category deleted","ดำเนินการเรียบร้อยแล้ว":"Completed successfully",
 "ต้นทุน":"Cost","ต้นทุน/ค่าใช้จ่าย":"Costs / Expenses","ยอดขาย":"Sales","กำไรสุทธิ":"Net Profit","ยอดหนี้ปัจจุบัน":"Current Debt","ยอดคงเหลือที่ต้องจ่าย":"Outstanding Balance","ค่างวดต่อเดือน":"Monthly Installment","งวดที่เหลือ":"Installments Left","จำนวนรายการ":"Record Count","ลบรายการนี้":"Delete this record","หน้าก่อนหน้า":"Previous page","หน้าถัดไป":"Next page","รายการนี้":"This record","ยืนยันการลบธุรกรรม":"Confirm Transaction Deletion","ลบธุรกรรมเรียบร้อยแล้ว":"Transaction deleted","บัญชีนี้":"This account","ลบบัญชีไม่ได้ เพราะยังมีธุรกรรมใช้งานอยู่":"Cannot delete account while transactions are linked","ยืนยันการลบบัญชี":"Confirm Account Deletion","ลบบัญชีเรียบร้อยแล้ว":"Account deleted","งบนี้":"This budget","ยืนยันการลบงบประมาณ":"Confirm Budget Deletion","ลบงบประมาณเรียบร้อยแล้ว":"Budget deleted","ยืนยันการลบหนี้สิน":"Confirm Debt Deletion","ลบรายการหนี้เรียบร้อยแล้ว":"Debt deleted",
 "ชื่อหมวดหมู่หลัก":"Main Category Name","กรุณาระบุชื่อหมวดหมู่หลัก":"Enter a main category name","มีหมวดหมู่นี้อยู่แล้ว":"This category already exists","ชื่อหมวดหมู่ย่อย":"Subcategory Name","กรุณาระบุชื่อหมวดหมู่ย่อย":"Enter a subcategory name","มีหมวดหมู่ย่อยนี้อยู่แล้ว":"This subcategory already exists","แก้ไขหมวดหมู่หลัก":"Edit Main Category","หมวดหมู่หลัก หนี้สิน เป็นหมวดหมู่พิเศษ ไม่สามารถเปลี่ยนชื่อได้":"The Debts main category is special and cannot be renamed","แก้ไขหมวดหมู่ย่อย":"Edit Subcategory","ลบไม่ได้ เพราะหมวดหมู่นี้ยังมีธุรกรรมใช้งานอยู่":"Cannot delete because transactions still use this category","ลบไม่ได้ เพราะยังมีรายการหนี้อยู่":"Cannot delete while debt records exist","ยืนยันการลบหมวดหมู่หลัก":"Confirm Main Category Deletion",
 "บัญชีที่ใช้":"Account","ชื่องบ":"Budget Name","ขอบเขต":"Scope","วงเงิน":"Budget Limit","เพิ่มบัญชี":"Add Account","ประเภทบัญชี":"Account Type","ขอบเขตการใช้งาน":"Usage Scope","เจ้าของบัญชี":"Account Owner","สัญลักษณ์บัญชี":"Account Icon","ชื่อหนี้":"Debt Name","ผู้รับผิดชอบ":"Responsible Person","ไม่พบหมวดหมู่หลัก หนี้สิน กรุณาตรวจสอบหมวดหมู่ก่อน":"Debts category not found. Check your categories first","ระดับ":"Level","แก้ไขข้อมูล":"Edit Details","ไม่พบหมวดหมู่หนี้สิน หรือชื่อหนี้ไม่ถูกต้อง":"Debt category or debt name not found","เลือกข้อมูล":"Select an option","ตั้งชื่อให้จำได้ง่าย":"Choose an easy-to-remember name","เช่น บัญชีธนาคารหลัก หรือ เงินสด":"e.g. Main bank account or Cash","ระบุชื่อบุคคลเจ้าของเงินจริงของบัญชี":"Enter the account owner's name","เช่น คุณ A หรือ คุณ B (ใช้ชื่อเดียวกันเพื่อรวมภาษี)":"e.g. Person A or Person B (use the same name for tax grouping)","ระบุชนิดของบัญชี":"Select the account type","เช่น ธนาคาร เงินสด หรือกระเป๋าเงินอิเล็กทรอนิกส์":"e.g. Bank, Cash, or E-Wallet","เลือกว่าบัญชีนี้ใช้กับส่วนไหน":"Choose where this account is used","ส่วนตัว หรือ ใช้สำหรับร้านค้า":"Personal or Business","ระบุชื่อเจ้าของบัญชี หากเป็นคนเดียวกันให้ใช้ชื่อเดียวกันทุกบัญชี":"Enter the account owner's name. Use the same name across accounts for the same person.","ตั้งชื่อรายการให้สังเกตได้ง่าย":"Choose a clear transaction name","ระบุจำนวนเงินเป็นบาท":"Enter the amount in THB","เลือกประเภทรายการที่ต้องการบันทึก":"Choose the transaction type","เลือกหมวดหมู่ย่อยที่ตรงกับรายการ":"Choose the matching subcategory","วันที่เกิดรายการ":"Transaction date","เวลาที่ทำรายการ":"Transaction time","เลือกบัญชีที่รับเงินหรือจ่ายเงิน":"Choose the account receiving or paying the money","ตั้งชื่อให้เข้าใจได้ทันที":"Choose a clear name","เลือกว่าใช้กับการเงินส่วนตัวหรือร้านค้า":"Choose Personal or Business","วงเงินสูงสุดที่ต้องการกำหนด":"Set the maximum budget","ยอดที่ใช้ไปแล้วในปัจจุบัน":"Amount spent so far","ชื่อผู้รับผิดชอบหรือเจ้าของหนี้":"Person responsible for this debt","ยอดหนี้ตั้งต้นก่อนชำระ":"Initial debt before repayments","ยอดหนี้ที่ยังต้องชำระ":"Outstanding debt balance","จำนวนเงินที่ต้องจ่ายในแต่ละงวด":"Amount due per installment","วันที่ครบกำหนดชำระ":"Payment due date","เลือกวันที่":"Choose date","เดือนก่อนหน้า":"Previous month","เดือนถัดไป":"Next month","เช่น บัญชีธนาคารหลัก":"e.g. Main bank account","เช่น ธนาคาร / เงินสด / กระเป๋าเงินอิเล็กทรอนิกส์":"e.g. Bank / Cash / E-Wallet","เช่น ซื้อวัตถุดิบ, รับเงินจากลูกค้า":"e.g. Buy supplies, receive customer payment","ระบุชื่อ":"Enter a name","ระบุชื่อผู้รับผิดชอบ":"Enter the responsible person's name","ปรับปรุงรายละเอียดให้เป็นข้อมูลล่าสุด":"Update the details","กรอกข้อมูลด้านล่างให้ครบถ้วน":"Complete the fields below","บันทึกการแก้ไข":"Save Changes","เพิ่มข้อมูล":"Add Record","ไม่พบบัญชีในขอบเขตนี้":"No accounts found in this scope","กรุณาเลือกวันที่":"Please choose a date","แก้ไขข้อมูลเรียบร้อยแล้ว":"Changes saved","ยืนยันการเพิ่มข้อมูล":"Confirm Add","เรียบร้อยแล้ว":"Done","รายการจากสลิป":"Receipt Transaction","กรุณาตรวจสอบรายการและจำนวนเงิน":"Please review the description and amount","ยืนยันการเพิ่มธุรกรรม":"Confirm Add Transaction","เพิ่มธุรกรรมเรียบร้อยแล้ว":"Transaction added","กรุณาเลือกไฟล์ภาพสลิป":"Please choose a receipt image","รองรับ JPG, PNG, WEBP":"JPG, PNG, and WEBP supported","กำลังส่งภาพให้ระบบอ่านข้อมูล…":"Sending image for processing…","ยังไม่ได้ติดตั้งบริการ OCR ที่ /api/receipts/parse":"OCR service is not installed at /api/receipts/parse","รูปแบบผลลัพธ์ไม่ถูกต้อง":"Invalid response format","อ่านข้อมูลเสร็จแล้ว กรุณาตรวจสอบก่อนยืนยันบันทึก":"Extraction complete. Review before saving","บันทึกรายการแล้ว":"Record saved","ต้องการออกจากระบบหรือไม่?":"Sign out?","กำลังเข้าสู่ระบบ…":"Signing in…","ตรวจสอบสถานะไม่สำเร็จ":"Status check failed","เกิดข้อผิดพลาด":"An error occurred","เชื่อมต่ออินเทอร์เน็ตไม่ได้":"Unable to connect to the internet"
};
Object.assign(translations,{
 "boot":"Starting FlowMoney Workspace…","Firebase Connection":"Firebase Connection","Switch language":"Switch language","เลือกธีม":"Choose theme",
 "จัดการรายรับรายจ่ายส่วนตัวและร้านค้า":"Manage personal and business income and expenses","＋ เพิ่มรายการ":"＋ Add Transaction","＋ เพิ่มหมวดหมู่ย่อย":"＋ Add Subcategory","จัดการหมวดหมู่หลัก 8 ด้านและหมวดหมู่ย่อยสำหรับวางแผนการเงิน":"Manage 8 main categories and their subcategories for financial planning","＋ เพิ่มหมวดหมู่หลัก":"＋ Add Main Category","เปลี่ยนสีหมวดหมู่หลัก":"Change main category color","เลือกสัญลักษณ์ที่สื่อถึงบัญชีนี้":"Choose an icon for this account","บัญชีที่เงินเข้าหรือถูกหักออกจากบัญชีนี้":"Account receiving or paying this transaction","บัญชีที่ใช้ดำเนินธุรกรรม":"Transaction account","บัญชีต้นทาง":"Source account","บัญชีปลายทาง":"Destination account","โอนเงิน":"Transfer","เลือกบัญชีที่เกี่ยวข้องกับรายการนี้":"Select the account used for this transaction",
 "ค่าใช้จ่ายและหมวดหมู่สำหรับร้านค้า":"Business expenses and categories","ยังไม่มีระดับความสำคัญ":"No priority levels yet","จัดลำดับความสำคัญและดูหมวดหมู่ย่อยที่อยู่ในแต่ละด้าน":"Set priorities and view the subcategories in each area","ลำดับการจัดสรรเงิน":"Spending Priority Order","ติดตามงบประมาณส่วนตัวและธุรกิจ":"Track personal and business budgets","วงเงินที่ตั้งไว้":"Set Budget Limits","＋ เพิ่มงบ":"＋ Add Budget","ใช้จาก":"of","ใช้ไป":"Spent","เหลือ ":"Remaining ","เกิน ":"Over ",
 "จัดการบัญชีและยอดเงินที่ใช้งานในระบบ":"Manage accounts and balances used in the system","＋ เพิ่มบัญชี":"＋ Add Account","ลบบัญชี":"Delete Account","เจ้าของ: ":"Owner: ","บาท":"THB","ยอดเงิน":"Account Balance",
 "คำนวณภาษีเงินได้บุคคลธรรมดา":"Personal Income Tax Calculator","เลือกบัญชีจากหน้าจัดการบัญชี เพื่อคำนวณแยกตามบัญชี":"Choose an account on the Accounts page to calculate separately","บัญชีที่เลือก: ":"Selected account: "," · แสดงเฉพาะรายการรายรับที่ผูกกับบัญชีนี้":" · Only income transactions linked to this account are shown","ตรวจสอบรายได้":"Review Income","ดึงรายการรายรับตามปีภาษีจากธุรกรรมที่บันทึกไว้":"Income transactions recorded for the selected tax year","รายการ":"Item","ประเภทภาษี":"Tax Type","ระบบไม่สรุปว่าเงินโอนเข้าทุกยอดเป็นรายได้โดยอัตโนมัติ กรุณาจำแนกตามข้อเท็จจริงและเก็บหลักฐานประกอบ":"Not every incoming transfer is automatically treated as income. Classify based on the facts and keep supporting documents.","ค่าใช้จ่ายและค่าลดหย่อน":"Expenses and Deductions","ตั้งค่าเฉพาะที่จำเป็น · แตะเพื่อแก้ไข":"Set only what applies · Tap to edit","ปรับค่า":"Adjust","ค่าใช้จ่ายเงินได้ 40(8)":"Section 40(8) Business Expenses","ยอดที่หักได้ตามหลักเกณฑ์":"Deductible amount under applicable rules","ค่าลดหย่อนส่วนตัว":"Personal Allowance","ค่าเริ่มต้น 60,000 บาท":"Default: THB 60,000","ค่าลดหย่อนอื่น ๆ":"Other Deductions","รวมสิทธิอื่นที่มี":"Include other eligible deductions","ภาษีหัก ณ ที่จ่าย":"Withholding Tax","ยอดที่ชำระไว้แล้ว":"Amount already paid","สรุปการคำนวณเบื้องต้น":"Preliminary Calculation Summary","แสดงขั้นตอนเพื่อให้ตรวจสอบที่มาของตัวเลขได้":"Calculation breakdown for review","เงินได้ 40(1)":"Section 40(1) Income","หักค่าใช้จ่าย 40(1) (50% ไม่เกิน 100,000 บาท)":"Section 40(1) Expenses (50%, capped at THB 100,000)","เงินได้ 40(8)":"Section 40(8) Income","หักค่าใช้จ่าย 40(8)":"Section 40(8) Expenses","หักค่าลดหย่อนรวม":"Total Deductions","เงินได้สุทธิประมาณการ":"Estimated Net Taxable Income","ภาษีตามอัตราก้าวหน้า":"Progressive Tax","ภาษีที่อาจขอคืน":"Potential Tax Refund","ภาษีที่ต้องจ่ายเพิ่ม":"Additional Tax Due","ยังไม่รวมการคำนวณภาษีขั้นต่ำ/วิธีอื่น เงื่อนไขเฉพาะเงินได้ และข้อจำกัดสิทธิลดหย่อนบางรายการ ตัวเลขนี้เป็นประมาณการ ไม่ใช่แบบยื่นภาษี":"Excludes minimum tax and alternative methods, income-specific conditions, and certain deduction limits. This is an estimate, not a tax return.",
 "อา":"Sun","จ":"Mon","อ":"Tue","พ":"Wed","พฤ":"Thu","ศ":"Fri","ส":"Sat","วันนี้":"Today","เลือกวันที่":"Choose date","เลือกข้อมูล":"Select an option","ธนาคาร":"Bank","เงินสด":"Cash","วอลเล็ต":"Wallet","บัตร":"Card","เหรียญ":"Coins","กระปุก":"Piggy Bank",
 "ตรวจสอบข้อมูลจากสลิป":"Review Receipt Details","รายการ":"Item","จำนวนเงิน":"Amount","วันที่":"Date","เวลา":"Time","ยืนยันบันทึก":"Confirm Save","เอาไฟล์ออก":"Remove File","ตัวอย่างสลิป":"Receipt preview","แนบไฟล์แล้ว: ":"Attached: ","ตรวจพบ ":"Detected: "," จำนวน ":" Amount: ","ผู้ช่วยข้อความยังอยู่ในโหมดตัวอย่าง สามารถแนบสลิปเพื่อส่งไปยังบริการ OCR ได้เมื่อเชื่อมต่อระบบหลังบ้าน":"The chat assistant is in demo mode. Attach a receipt to send it to the OCR service once the backend is connected.",
 "Connected · ยังไม่ได้เข้าสู่ระบบ":"Connected · Signed out","Connected · กำลังตรวจสอบข้อมูล":"Connected · Checking data","Connecting":"Connecting","Disconnected":"Disconnected","Connected":"Connected","● ยังไม่ได้เข้าสู่ระบบ":"● Signed out","เข้าสู่ระบบ":"Sign In","ออกจากระบบ":"Sign Out","ยืนยันบัญชีแล้ว":"Account verified","กำลังโหลดข้อมูลพื้นที่ทำงานจาก Firebase…":"Loading workspace data from Firebase…","เชื่อมต่อแล้ว · ยังไม่มีข้อมูลใน Firebase":"Connected · No data in Firebase yet","โหลดข้อมูลจาก Firebase แล้ว":"Workspace loaded from Firebase","โหลดข้อมูลไม่สำเร็จ":"Data loading failed","บัญชียังเข้าสู่ระบบอยู่ แต่ยังอ่านข้อมูลไม่ได้ กรุณาตรวจสอบการเชื่อมต่อแล้วรีเฟรช":"You are signed in, but data could not be read. Check the connection and refresh.","กำลังตรวจสอบสถานะการเข้าสู่ระบบ…":"Checking sign-in status…","Firebase ไม่พร้อม":"Firebase unavailable","ตรวจสอบสถานะไม่สำเร็จ":"Status check failed","ยังไม่สามารถยืนยันสถานะบัญชีได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วรีเฟรชอีกครั้ง":"Unable to verify account status. Check your internet connection and refresh.","เปิด Workspace ไม่สำเร็จ: ":"Could not open Workspace: "," · เปิด Developer Console เพื่อดูรายละเอียด":" · Open Developer Console for details",
 "เลือกสี ":"Choose color ","ลบหมวดหมู่หลัก ":"Delete main category "," และหมวดหมู่ย่อยทั้งหมด":" and all its subcategories","ลบหมวดหมู่ย่อย ":"Delete subcategory ","ลบงบประมาณ ":"Delete budget ","ลบรายการหนี้":"Delete debt item","ลบธุรกรรม ":"Delete transaction ","ลบรายการนี้: ":"Delete this item: ","ต้องการลบ “":"Delete “","” ใช่หรือไม่?":"”?","ต้องการบันทึก “":"Save “","” พร้อมหมวดหมู่ย่อยทั้งหมดใช่หรือไม่?":"” and all its subcategories?","ธุรกรรมย้อนหลังจะยังคงอยู่และแสดงชื่อหมวดหมู่เดิม":"Historical transactions will remain and keep their original category names",
 "บันทึกรายการเรียบร้อยแล้ว":"Record saved successfully","บันทึกรายการแล้ว":"Record saved","รายการจากสลิป":"Receipt transaction","กรุณาตรวจสอบรายการและจำนวนเงิน":"Please review the description and amount","ยืนยันการเพิ่มธุรกรรม":"Confirm Add Transaction","เพิ่มธุรกรรมเรียบร้อยแล้ว":"Transaction added successfully","กรุณาเลือกไฟล์ภาพสลิป":"Please select a receipt image","รองรับ JPG, PNG, WEBP":"JPG, PNG, and WEBP supported","กำลังส่งภาพให้ระบบอ่านข้อมูล…":"Sending image for processing…","อ่านข้อมูลเสร็จแล้ว กรุณาตรวจสอบก่อนยืนยันบันทึก":"Extraction complete. Review before confirming","ยืนยันการเพิ่มข้อมูล":"Confirm Add Record","เพิ่มข้อมูล":"Add Record","บันทึกการแก้ไข":"Save Changes","เรียบร้อยแล้ว":"Done","ต้องการออกจากระบบหรือไม่?":"Sign out?","กำลังเข้าสู่ระบบ…":"Signing in…","Firebase ไม่พร้อม":"Firebase unavailable"
});

Object.assign(translations,{
 "รูปแบบงบ":"Budget Period",
 "เดือน/ปีที่ใช้งบ":"Budget Month/Year",
 "รายเดือน":"Monthly",
 "รายปี":"Yearly",
 "ปี ":"Year ",
 "เดือน ":"Month ",
 "จัดลำดับความสำคัญ":"Priority",
 "หมวดหมู่พิเศษ":"Special",
 "พื้นที่ทำงานส่วนตัว":"PERSONAL WORKSPACE",
 "พื้นที่ทำงาน":"WORKSPACE",
 "การเงินของคุณ พื้นที่ของคุณ":"YOUR MONEY, YOUR SPACE",
 "สถานะการเชื่อมต่อ Firebase":"Firebase Connection",
 "โหมดมืด":"Dark",
 "โหมดสว่าง":"Light",
 "ข้อมูลในเครื่อง":"Local data",
 "พื้นที่ทำงานส่วนตัวที่ปลอดภัย":"SECURE PERSONAL WORKSPACE",
 "หน้าแรก FlowMoney":"FlowMoney home",
 "แชต AI":"AI Chat",
 "อีเมลสำหรับเข้าสู่ระบบ":"Account Email",
 "ชื่อบัญชี":"Account name",
 "กำลังเชื่อมต่อ":"Connecting",
 "ไม่ได้เชื่อมต่อ":"Disconnected",
 "เชื่อมต่อแล้ว":"Connected",
 "เชื่อมต่อแล้ว · ยังไม่ได้เข้าสู่ระบบ":"Connected · Signed out",
 "เชื่อมต่อแล้ว · กำลังตรวจสอบข้อมูล":"Connected · Checking data",
 "● กำลังตรวจสอบสถานะการเข้าสู่ระบบ…":"● Checking sign-in status…",
 "● Firebase ไม่พร้อม":"● Firebase unavailable",
 "● ข้อมูลในเครื่อง":"● Local data",
 "● ยังไม่ได้เข้าสู่ระบบ":"● Signed out",
 "40(1) เงินเดือน":"40(1) Salary",
 "40(8) ธุรกิจ / ค้าขาย":"40(8) Business / Trading",
 "กรุณาเลือกบัญชีต้นทางและปลายทางให้แตกต่างกัน":"Please choose different source and destination accounts.",
 "กรุณาเลือกประเภทก่อนบันทึก":"Please select a transaction type before saving.",
 "ปิด":"Close",
 "ยังไม่ระบุ":"Not specified",
 "เลือกสี":"Choose color",
 "บัญชีที่เลือก:":"Selected account:",
 "· เจ้าของบัญชี:":"· Account owner:",
 "· แสดงเฉพาะรายการรายรับที่ผูกกับบัญชีนี้":"· Only income transactions linked to this account",
 "รูปแบบผลลัพธ์ไม่ถูกต้อง":"Invalid response format",
 "ระบบอ่านสลิปไม่สำเร็จ":"Receipt processing failed",
 "· ภาพยังไม่ถูกบันทึก กรุณาลองใหม่เมื่อเชื่อมต่อบริการ OCR":"· The image was not saved. Try again when the OCR service is connected.",
 "FlowMoney — พื้นที่ทำงาน":"FlowMoney — Workspace",
 "กำลังเปิดพื้นที่ทำงาน FlowMoney…":"Starting FlowMoney Workspace…",
 "เปิดแชต AI":"Open AI Chat",
 "ส่งข้อความ":"Send message",
 "กรุณาเปิดการเข้าสู่ระบบด้วยอีเมลและรหัสผ่านใน Firebase Authentication":"Please enable Email/Password sign-in in Firebase Authentication."
});


Object.assign(translations,{
 "ภาษา":"Language",
 "ค่าใช้จ่ายร้านค้า":"Business Expenses",
 "กรุณาเลือกบัญชี":"Please select an account",
 "เลือกบัญชีที่ใช้":"Select an account",
 "ตัวเลือก ":"Options ",
 "ดูตัวเลือกอื่น":"See other options",
 "รูปแบบอีเมลไม่ถูกต้อง":"Invalid email format",
 "อีเมลนี้มีบัญชีอยู่แล้ว":"An account with this email already exists",
 "อีเมลหรือรหัสผ่านไม่ถูกต้อง":"Incorrect email or password",
 "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร":"Password must be at least 6 characters",
 "บันทึกธุรกรรมลงบัญชีแล้ว":"Transaction saved to account",
 "จดจำหมวดหมู่นี้ไว้แล้ว":"Category preference saved",
 "การเรียนรู้":"Learning",
 "บัญชีที่ผูกกับหมวดหมู่นี้":"Accounts linked to this category",
 "บัญชีนี้ไม่ตรงกับขอบเขตของหมวดหมู่ กรุณาเลือกบัญชีใหม่":"This account does not match the category scope. Choose another account.",
 "หมวดหมู่นี้ยังไม่ได้ผูกบัญชี · เลือกบัญชีที่ต้องการใช้":"No account is linked to this category. Choose an account.",
 "ยังไม่มีบัญชี กรุณาสร้างบัญชีก่อนทำรายการ":"No accounts yet. Create an account before adding a transaction.",
 "เลือกหมวดหมู่ที่ตรงกับรายการนี้ · ":"Choose a matching category · ",
 "พบหมวดหมู่ตรงกัน 100% · เลือกให้อัตโนมัติ":"100% category match · selected automatically",
 "ยังไม่พบหมวดหมู่ที่ตรงกับข้อความนี้ กรุณาพิมพ์ชื่อรายการหรือหมวดหมู่ให้ชัดเจนขึ้น":"No matching category found. Enter a clearer transaction or category name.",
 "ตรวจพบคำสั่งโอนเงิน แต่ยังต้องระบุบัญชีต้นทางและบัญชีปลายทางก่อนบันทึก กรุณาใช้หน้าธุรกรรมสำหรับการโอนเงิน":"Transfer detected. Select different source and destination accounts before saving. Use Transactions to make the transfer.",
 "ยกเลิกการบันทึกธุรกรรมแล้ว แต่ระบบยังจดจำหมวดหมู่ที่คุณเลือกไว้สำหรับครั้งต่อไป":"Transaction cancelled. Your category choice has been saved for next time.",
 "เทคโนโลยี":"Technology",
 "สุขภาพและการแพทย์":"Healthcare & Medical",
 "การเงินและฟินเทค":"Finance & Fintech",
 "อาหารและค้าปลีกอาหาร":"Food & Grocery",
 "สินค้าอุปโภคและค้าปลีก":"Consumer & Retail",
 "ท่องเที่ยวและโรงแรม":"Travel & Hospitality",
 "พลังงานสะอาด":"Clean Energy",
 "วัสดุและเหมืองแร่":"Materials & Mining",
 "ซอฟต์แวร์ · AI · ชิป · แพลตฟอร์มดิจิทัล":"Software · AI · Chips · Digital Platforms",
 "ยา · ไบโอเทค · อุปกรณ์การแพทย์":"Pharmaceuticals · Biotech · Medical Devices",
 "ธนาคาร · โบรกเกอร์ · สินทรัพย์ดิจิทัล":"Banks · Brokers · Digital Assets",
 "ร้านอาหาร · แพลตฟอร์มซื้อของสดและอาหาร":"Restaurants · Grocery and Food Platforms",
 "ความงาม · เครื่องสำอาง · รองเท้า · ของใช้":"Beauty · Cosmetics · Footwear · Consumer Goods",
 "การเดินทาง · ท่องเที่ยว · เรือสำราญ":"Transportation · Tourism · Cruises",
 "พลังงานแสงอาทิตย์และโครงสร้างพื้นฐาน":"Solar Energy and Infrastructure",
 "โลหะพิเศษ · วัสดุอุตสาหกรรม":"Specialty Metals · Industrial Materials",
 "พร้อมดึงข้อมูล":"Ready to fetch data",
 "กำลังดึง":"Fetching",
 "ผิดพลาด":"Failed",
 "สำเร็จ":"Completed",
 "รอคิว":"Queued",
 "ลำดับการดึงข้อมูล":"Fetch Queue",
 "ยังไม่มีรายการในคิว":"No items in queue",
 "รอข้อมูลจาก API":"Waiting for API data",
 "รอข้อมูล":"Waiting for data",
 "ไม่มีข้อมูลช่วงราคา":"52-week range unavailable",
 "หุ้นที่ติดตาม":"Stock Watchlist",
 "Stock Watchlist · ภาพรวมราคาหุ้นในรายการของคุณ":"Stock Watchlist · Overview of your tracked stocks",
 "การเชื่อมต่อ API":"API Connection",
 "ใส่ API Key เพื่อเริ่มดึงข้อมูล · ระบบจะไม่บันทึก API Key":"Enter an API key to fetch data · The key is not stored",
 "กำลังทำงาน":"Running",
 "พร้อมใช้งาน":"Ready",
 "วาง Twelve Data API Key ที่นี่":"Paste your Twelve Data API key here",
 "กำลังดึงข้อมูล…":"Fetching data…",
 "↻ อัปเดตราคาทั้งหมด":"↻ Update All Prices",
 "รายการหุ้น":"Stocks",
 "ไม่มีหุ้นในกลุ่มนี้":"No stocks in this group",
 "ราคาเป็น USD · ข้อมูลอ้างอิงจาก Twelve Data · การแบ่ง A/B/C เป็นการคัดกรองเบื้องต้นตามความมั่นคงของธุรกิจและระดับความเสี่ยง ไม่ใช่คำแนะนำซื้อขาย":"Prices in USD · Data from Twelve Data · A/B/C grades are preliminary screens of business stability and risk, not investment advice.",
 "กรุณาใส่ Twelve Data API Key ก่อน":"Enter your Twelve Data API key first",
 "ยังไม่มีหุ้นในรายการ":"No stocks in watchlist",
 "โควตาวันนี้ครบ 800 Credits แล้ว":"Today's 800-credit quota has been reached",
 "กำลังเริ่มคิวดึงข้อมูล":"Starting fetch queue",
 "หยุดดึงข้อมูล: โควตาประจำวันครบแล้ว":"Fetching stopped: daily quota reached",
 "API จำกัดการเรียก (429) · หยุดคิวเพื่อรอรอบถัดไป":"API rate limit (429) · Queue paused until the next cycle",
 "รูปแบบข้อมูลจาก API ไม่ถูกต้อง":"Invalid API response format",
 "บันทึกโควตาการใช้งานลง Firebase ไม่สำเร็จ":"Could not save usage quota to Firebase",
 "อัปเดตไม่สำเร็จ · ตรวจสอบ API และ Firebase อีกครั้ง":"Update failed · Check API and Firebase",
 "บันทึกข้อมูลชุดที่สำเร็จแล้ว · ยังมีหุ้นที่อัปเดตไม่ครบ":"Successful batches saved · Some stocks remain incomplete",
 "อัปเดตและบันทึกหุ้นครบทั้ง 38 ตัวลง Firebase แล้ว":"All 38 stocks updated and saved to Firebase"
});

Object.assign(translations,{
 "รายการ:":"Item:",
 "จำนวนเงิน:":"Amount:",
 "ประเภท:":"Type:",
 "หมวดหมู่:":"Category:",
 "บัญชี:":"Account:",
 "ไปยังหน้า":"Go to page",
 "ยังไม่มีบัญชีในหน้า Accounts":"No accounts on the Accounts page",
 "บันทึกสำเร็จ":"Saved successfully",
 "ช่วงราคา 52 สัปดาห์":"52-week range",
 "ต่ำสุด":"Low",
 "สูงสุด":"High",
 "ราคาปิดก่อนหน้า":"Previous close",
});


Object.assign(translations,{
 "รูปแบบงบ":"Budget Period",
 "เดือน/ปีที่ใช้งบ":"Budget Month / Year",
 "รายเดือน":"Monthly",
 "รายปี":"Yearly",
 "ปี ":"Year ",
 "เดือน ":"Month ",
 "จัดลำดับความสำคัญ":"Priority Order",
 "หมวดหมู่พิเศษ":"Special Category",
 "พื้นที่ทำงานส่วนตัว":"Personal Workspace",
 "พื้นที่ทำงาน":"Workspace",
 "การเงินของคุณ พื้นที่ของคุณ":"Your finances, your workspace",
 "สถานะการเชื่อมต่อ Firebase":"Firebase Connection Status",
 "โหมดมืด":"Dark",
 "โหมดสว่าง":"Light",
 "ข้อมูลในเครื่อง":"Local Data",
 "พื้นที่ทำงานส่วนตัวที่ปลอดภัย":"Your secure personal workspace",
 "หน้าแรก FlowMoney":"FlowMoney Home",
 "แชต AI":"AI Chat",
 "อีเมลสำหรับเข้าสู่ระบบ":"Sign-in Email",
 "กำลังเชื่อมต่อ":"Connecting",
 "ไม่ได้เชื่อมต่อ":"Not Connected",
 "เชื่อมต่อแล้ว":"Connected successfully",
 "เชื่อมต่อแล้ว · ยังไม่ได้เข้าสู่ระบบ":"Connected · Signed out",
 "เชื่อมต่อแล้ว · กำลังตรวจสอบข้อมูล":"Connected · Checking data",
 "● กำลังตรวจสอบสถานะการเข้าสู่ระบบ…":"● Checking sign-in status…",
 "● Firebase ไม่พร้อม":"● Firebase unavailable",
 "● ข้อมูลในเครื่อง":"● Local data",
 "40(1) เงินเดือน":"40(1) Salary",
 "40(8) ธุรกิจ / ค้าขาย":"40(8) Business / Trading",
 "กรุณาเลือกบัญชีต้นทางและปลายทางให้แตกต่างกัน":"Please choose different source and destination accounts",
 "กรุณาเลือกประเภทก่อนบันทึก":"Please select a type before saving",
 "ปิด":"Close",
 "ยังไม่ระบุ":"Not specified",
 "เลือกสี":"Choose color",
 "· เจ้าของบัญชี:":"· Account owner:",
 "· แสดงเฉพาะรายการรายรับที่ผูกกับบัญชีนี้":"· Only income linked to this account is shown",
 "ระบบอ่านสลิปไม่สำเร็จ":"Receipt processing failed",
 "FlowMoney — พื้นที่ทำงาน":"FlowMoney — Workspace",
 "กำลังเปิดพื้นที่ทำงาน FlowMoney…":"Opening FlowMoney workspace…",
 "เปิดแชต AI":"Open AI chat",
 "ส่งข้อความ":"Send message",
 "กรุณาเปิดการเข้าสู่ระบบด้วยอีเมลและรหัสผ่านใน Firebase Authentication":"Enable email and password sign-in in Firebase Authentication",
 "ภาษา":"Language",
 "ค่าใช้จ่ายร้านค้า":"Business Expenses",
 "กรุณาเลือกบัญชี":"Please select an account",
 "เลือกบัญชีที่ใช้":"Choose an account",
 "ตัวเลือก ":"Options ",
 "ดูตัวเลือกอื่น":"View other options",
 "รูปแบบอีเมลไม่ถูกต้อง":"Invalid email format",
 "อีเมลนี้มีบัญชีอยู่แล้ว":"An account already exists for this email",
 "อีเมลหรือรหัสผ่านไม่ถูกต้อง":"Incorrect email or password",
 "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร":"Password must contain at least 6 characters",
 "บันทึกธุรกรรมลงบัญชีแล้ว":"Transaction saved to account",
 "จดจำหมวดหมู่นี้ไว้แล้ว":"Category preference saved",
 "การเรียนรู้":"Learning",
 "บัญชีที่ผูกกับหมวดหมู่นี้":"Accounts linked to this category",
 "บัญชีนี้ไม่ตรงกับขอบเขตของหมวดหมู่ กรุณาเลือกบัญชีใหม่":"This account does not match the category scope. Please choose another account.",
 "หมวดหมู่นี้ยังไม่ได้ผูกบัญชี · เลือกบัญชีที่ต้องการใช้":"No account is linked to this category · Choose an account to use",
 "ยังไม่มีบัญชี กรุณาสร้างบัญชีก่อนทำรายการ":"No accounts yet. Create an account before continuing.",
 "เลือกหมวดหมู่ที่ตรงกับรายการนี้ · ":"Choose the matching category · ",
 "พบหมวดหมู่ตรงกัน 100% · เลือกให้อัตโนมัติ":"100% category match · Selected automatically",
 "ยังไม่พบหมวดหมู่ที่ตรงกับข้อความนี้ กรุณาพิมพ์ชื่อรายการหรือหมวดหมู่ให้ชัดเจนขึ้น":"No matching category found. Please enter a clearer item or category name.",
 "ตรวจพบคำสั่งโอนเงิน แต่ยังต้องระบุบัญชีต้นทางและบัญชีปลายทางก่อนบันทึก กรุณาใช้หน้าธุรกรรมสำหรับการโอนเงิน":"A transfer was detected, but source and destination accounts are required. Please use the Transactions window to make the transfer.",
 "ยกเลิกการบันทึกธุรกรรมแล้ว แต่ระบบยังจดจำหมวดหมู่ที่คุณเลือกไว้สำหรับครั้งต่อไป":"Transaction saving was cancelled, but your category choice was saved for next time.",
 "เทคโนโลยี":"Technology",
 "สุขภาพและการแพทย์":"Healthcare",
 "การเงินและฟินเทค":"Finance & Fintech",
 "อาหารและค้าปลีกอาหาร":"Food & Grocery",
 "สินค้าอุปโภคและค้าปลีก":"Consumer & Retail",
 "ท่องเที่ยวและโรงแรม":"Travel & Hospitality",
 "พลังงานสะอาด":"Clean Energy",
 "วัสดุและเหมืองแร่":"Materials & Mining",
 "ซอฟต์แวร์ · AI · ชิป · แพลตฟอร์มดิจิทัล":"Software · AI · Chips · Digital Platforms",
 "ยา · ไบโอเทค · อุปกรณ์การแพทย์":"Pharma · Biotech · Medical Devices",
 "ธนาคาร · โบรกเกอร์ · สินทรัพย์ดิจิทัล":"Banks · Brokers · Digital Assets",
 "ร้านอาหาร · แพลตฟอร์มซื้อของสดและอาหาร":"Restaurants · Grocery & Food Platforms",
 "ความงาม · เครื่องสำอาง · รองเท้า · ของใช้":"Beauty · Cosmetics · Footwear · Consumer Goods",
 "การเดินทาง · ท่องเที่ยว · เรือสำราญ":"Transport · Tourism · Cruises",
 "พลังงานแสงอาทิตย์และโครงสร้างพื้นฐาน":"Solar Energy & Infrastructure",
 "โลหะพิเศษ · วัสดุอุตสาหกรรม":"Specialty Metals · Industrial Materials",
 "พร้อมดึงข้อมูล":"Ready to fetch",
 "กำลังดึง":"Fetching",
 "ผิดพลาด":"Failed",
 "สำเร็จ":"Completed",
 "รอคิว":"Queued",
 "ลำดับการดึงข้อมูล":"Fetch Queue",
 "ยังไม่มีรายการในคิว":"No items in queue",
 "รอข้อมูลจาก API":"Waiting for API data",
 "รอข้อมูล":"Waiting for data",
 "ไม่มีข้อมูลช่วงราคา":"No range data",
 "หุ้นที่ติดตาม":"Tracked Stocks",
 "Stock Watchlist · ภาพรวมราคาหุ้นในรายการของคุณ":"Stock Watchlist · Overview of your tracked stocks",
 "การเชื่อมต่อ API":"API Connection",
 "ใส่ API Key เพื่อเริ่มดึงข้อมูล · ระบบจะไม่บันทึก API Key":"Enter an API Key to start fetching · The key will not be saved",
 "กำลังทำงาน":"Running",
 "พร้อมใช้งาน":"Ready",
 "วาง Twelve Data API Key ที่นี่":"Paste Twelve Data API Key here",
 "กำลังดึงข้อมูล…":"Fetching data…",
 "↻ อัปเดตราคาทั้งหมด":"↻ Update All Prices",
 "รายการหุ้น":"Stock List",
 "ไม่มีหุ้นในกลุ่มนี้":"No stocks in this group",
 "กรุณาใส่ Twelve Data API Key ก่อน":"Please enter a Twelve Data API Key first",
 "ยังไม่มีหุ้นในรายการ":"No stocks in the watchlist",
 "โควตาวันนี้ครบ 800 Credits แล้ว":"Today's 800-credit quota has been reached",
 "กำลังเริ่มคิวดึงข้อมูล":"Starting fetch queue",
 "หยุดดึงข้อมูล: โควตาประจำวันครบแล้ว":"Fetching stopped: daily quota reached",
 "API จำกัดการเรียก (429) · หยุดคิวเพื่อรอรอบถัดไป":"API rate limit (429) · Queue paused until the next window",
 "รูปแบบข้อมูลจาก API ไม่ถูกต้อง":"Invalid API response format",
 "บันทึกโควตาการใช้งานลง Firebase ไม่สำเร็จ":"Failed to save API usage quota to Firebase",
 "อัปเดตไม่สำเร็จ · ตรวจสอบ API และ Firebase อีกครั้ง":"Update failed · Check API and Firebase",
 "บันทึกข้อมูลชุดที่สำเร็จแล้ว · ยังมีหุ้นที่อัปเดตไม่ครบ":"Successful batches were saved · Some stocks are still incomplete",
 "อัปเดตและบันทึกหุ้นครบทั้ง 38 ตัวลง Firebase แล้ว":"All 38 stocks were updated and saved to Firebase",
 "ช่วงราคา 52 สัปดาห์":"52-week Price Range",
 "ต่ำสุด":"Low",
 "สูงสุด":"High",
 "ราคาปิดก่อนหน้า":"Previous Close",
 "ไม่มีข้อมูลราคา":"No price data",
 "ข้อมูลจาก Firebase":"Data from Firebase",
 "อัปเดตล่าสุด":"Last updated",
 "โควตาวันนี้":"Today's quota",
 "ชุดละ ":"Per batch: ",
 "หุ้น · เว้น 61 วินาที":"stocks · 61-second interval",
 "ค้นหาชื่อหุ้น หรือ Symbol เช่น MSFT":"Search stock name or symbol, e.g. MSFT",
 "เรียงลำดับหุ้น":"Sort stocks",
 "เรียงตามรายการ":"Default order",
 "เปอร์เซ็นต์เปลี่ยนแปลง":"Percentage change",
 "ราคาสูงไปต่ำ":"Price: high to low",
 "ชื่อหุ้น A–Z":"Stock name A–Z",
 "ราคาเป็น USD · ข้อมูลอ้างอิงจาก Twelve Data · การแบ่ง A/B/C เป็นการคัดกรองเบื้องต้นตามความมั่นคงของธุรกิจและระดับความเสี่ยง ไม่ใช่คำแนะนำซื้อขาย":"Prices in USD · Data provided by Twelve Data · A/B/C are preliminary business stability and risk classifications, not investment recommendations",
 "รูปแบบงบ":"Budget Period",
 "บันทึกสำเร็จ":"Saved successfully",
});


Object.assign(translations,{
 "กระแสเงินสด":"Cash Flow","สินทรัพย์ในบัญชี":"Account Assets","หนี้สินรวม":"Total Liabilities","มูลค่าสุทธิ":"Net Worth","กระแสเงินสดสุทธิ":"Net Cash Flow","รายรับรวม":"Total Income","รายจ่ายรวม":"Total Expenses","เปรียบเทียบรายเดือน":"Monthly Comparison","รายจ่ายแยกตามหมวดหมู่":"Expenses by Category","สูงสุด 8 หมวด":"Top 8 Categories","ยังไม่มีรายจ่ายในปีนี้":"No expenses this year","บัญชีเงินบาท":"THB Accounts","ยอดหนี้ตามรายการ":"Debt Outstanding","ยอดติดลบในบัญชี":"Negative Account Balances","อัตราเงินเหลือจากรายรับ":"Savings Rate","รับ":"In","จ่าย":"Out","สรุปสินทรัพย์ หนี้สิน และผลการเงินจากข้อมูลที่บันทึกไว้":"Summary of assets, liabilities, and financial performance from recorded data","ติดตามรายรับ รายจ่าย และเงินเหลือรายเดือน โดยไม่นับรายการโอนเงิน":"Track monthly income, expenses, and net cash flow, excluding transfers","ยังไม่รวมพอร์ตหุ้นและบัญชี USD ในมูลค่าสุทธิ เนื่องจากยังไม่มีอัตราแลกเปลี่ยนกลางสำหรับแปลงเป็นเงินบาท":"Stock portfolios and USD accounts are excluded from net worth because no shared exchange rate is configured",
 "ช่วงราคาหุ้น":"Stock Price Range",
 "ช่วงราคา หุ้น":"Stock Price Range",
  "หุ้น":"Stocks",
 "วงเงินรวม":"Total Credit Limit",
 "วงเงินคงเหลือ":"Available Credit",
 "คงเหลือ":"Remaining",
 "ใช้ไป":"Used",
 "กำหนดช่วงเวลาและติดตามรายจ่ายตามงบที่ตั้งไว้":"Set a time period and track expenses against your budget",
 "ภาพรวมรายรับ ต้นทุน และกำไรจากรายการธุรกิจ":"Overview of business income, costs, and profit",
 "คำนวณยอดหนี้จากธุรกรรมในหมวดหนี้สินและหัวข้อย่อยที่เชื่อมโยงกัน":"Calculate debt balances from transactions in the linked debt category and subcategories",
 "เลือกได้หลายบัญชี · หากไม่เลือก ระบบจะยังไม่จำกัดบัญชีของหมวดหมู่นี้":"You can select multiple accounts · If none are selected, this category will not be restricted to specific accounts",
});

function languageDictionary(){
 const language=uiLanguage;
 return language==="en"?translations:Object.fromEntries(Object.entries(translations).map(([thai,english])=>[english,thai]));
}
function translateText(value){
 const dictionary=languageDictionary(),language=uiLanguage==="en"?"en":"th";
 if(dictionary[value]!==undefined)return dictionary[value];
 const receiptFailureSuffix=" · ภาพยังไม่ถูกบันทึก กรุณาลองใหม่เมื่อเชื่อมต่อบริการ OCR";
 const receiptFailureSuffixEn=" · The image was not saved. Try again when the OCR service is connected.";
 if(language==="en"&&value.endsWith(receiptFailureSuffix))return translateText(value.slice(0,-receiptFailureSuffix.length))+receiptFailureSuffixEn;
 if(language==="th"&&value.endsWith(receiptFailureSuffixEn))return translateText(value.slice(0,-receiptFailureSuffixEn.length))+receiptFailureSuffix;
 const patterns=language==="en"?[
  [/^(\d+) รายการ$/,"$1 records"],
  [/^แสดง (\d+)–(\d+) จาก (\d+) รายการ$/,"Showing $1–$2 of $3 records"],
  [/^ใช้ไป (\d+)%$/,"Spent $1%"],
  [/^เหลือ (.+)$/,"Remaining $1"],
  [/^เกิน (.+)$/,"Over $1"],
  [/^ใช้จาก (.+)$/,"of $1"],
   [/^(\d+)% ของช่วงราคา$/,"$1% of 52-week range"],
  [/^เจ้าของ: (.+)$/,"Owner: $1"],
  [/^ลบธุรกรรม (.+)$/,"Delete transaction $1"],
  [/^ต้องการลบ “(.+)” ใช่หรือไม่\?$/,"Delete “$1”?"],
  [/^ต้องการลบบัญชี “(.+)” ใช่หรือไม่\?$/,"Delete account “$1”?"],
  [/^ต้องการลบงบประมาณ “(.+)” ใช่หรือไม่\?$/,"Delete budget “$1”?"],
  [/^ต้องการลบรายการ “(.+)” ใช่หรือไม่\?$/,"Delete item “$1”?"],
  [/^ต้องการบันทึก “(.+)” ใช่หรือไม่\?$/,"Save “$1”?"],
  [/^แนบไฟล์แล้ว: (.+)$/,"Attached: $1"],
  [/^ตรวจพบ (.+) จำนวน (.+)$/,"Detected: $1 · Amount: $2"],
  [/^รายรับ (.+) · รายจ่าย (.+) · คงเหลือ (.+)$/,"Income $1 · Expenses $2 · Balance $3"],
  [/^บัญชีที่เลือก:$/,"Selected account:"],
  [/^· เจ้าของบัญชี: (.+)$/,"· Account owner: $1"],
  [/^· แสดงเฉพาะรายการรายรับที่ผูกกับบัญชีนี้$/,"· Only income transactions linked to this account"],
  [/^ลบหมวดหมู่หลัก (.+) และหมวดหมู่ย่อยทั้งหมด$/,"Delete main category $1 and all subcategories"],
  [/^ลบหมวดหมู่หลัก (.+)$/,"Delete main category $1"],
  [/^ลบหมวดหมู่ย่อย (.+)$/,"Delete subcategory $1"],
  [/^ลบงบประมาณ (.+)$/,"Delete budget $1"],
  [/^ลบธุรกรรม (.+)$/,"Delete transaction $1"],
  [/^ลบรายการนี้: (.+)$/,"Delete this item: $1"],
  [/^ลบรายการหนี้ (.+)$/,"Delete debt item $1"],
  [/^เลือกสี (.+)$/,"Choose color: $1"],
  [/^ต้องการลบ “(.+)” พร้อมหมวดหมู่ย่อยทั้งหมดใช่หรือไม่\?$/,"Delete “$1” and all subcategories?"],
  [/^ต้องการลบ “(.+)” ใช่หรือไม่\? ธุรกรรมย้อนหลังจะยังคงอยู่และแสดงชื่อหมวดหมู่เดิม$/,"Delete “$1”? Historical transactions will remain and keep their original category names."],
  [/^ต้องการ(เพิ่ม.+)ใช่หรือไม่\?$/,(match,action)=>"Would you like to "+translateText(action).toLowerCase()+"?"],
  [/^ระบบอ่านสลิปไม่สำเร็จ \((\d+)\)$/,"Receipt processing failed ($1)"],
  [/^เกิดข้อผิดพลาด Firebase: (.+)$/,"Firebase error: $1"],
  [/^เปิดพื้นที่ทำงานไม่สำเร็จ: (.+) · เปิดคอนโซลสำหรับนักพัฒนาเพื่อดูรายละเอียด$/,"Could not open Workspace: $1 · Open Developer Console for details"],
  [/^(\d+) หุ้น$/,"$1 stocks"],
  [/^ชุด (\d+)$/,"Batch $1"],
  [/^ชุดที่ (\d+)$/,"Batch $1"],
  [/^ดึงทีละชุด · ชุดละ (\d+) หุ้น$/,"Fetch in batches · $1 stocks per batch"],
  [/^(\d+)% สำเร็จ$/,"$1% complete"],
  [/^ทั้งหมด (\d+) ชุด$/,"Total $1 batches"],
  [/^แสดง (\d+) รายการ$/,"Showing $1 stocks"],
  [/^แสดง (\d+) จาก (\d+) รายการ$/,"Showing $1 of $2 stocks"],
  [/^โควตาวันนี้ ([\d,]+) \/ ([\d,]+) Credits$/,"Today's quota: $1 / $2 credits"],
  [/^ชุดละ (\d+) หุ้น · เว้น (\d+) วินาที$/,"$1 stocks per batch · $2-second interval"],
  [/^ข้อมูลจาก Firebase (\d+) \/ 38 หุ้น · อัปเดตล่าสุด (.+)$/,"Firebase data: $1 / 38 stocks · Last updated $2"],
  [/^ข้อมูลจาก Firebase (\d+) \/ 38 หุ้น · ยังไม่มีข้อมูลราคา$/,"Firebase data: $1 / 38 stocks · No price data yet"],
  [/^ชุดที่ (\d+) ดึงไม่สำเร็จ: (.+)$/,"Batch $1 failed to fetch: $2"],
  [/^ชุดที่ (\d+) ได้ข้อมูลไม่ครบ · ไม่บันทึกชุดนี้$/,"Batch $1 incomplete · Not saved"],
  [/^บันทึกชุดที่ (\d+) ลง Firebase แล้ว · (\d+) \/ (\d+) หุ้น$/,"Saved batch $1 to Firebase · $2 / $3 stocks"],
  [/^บันทึกชุดที่ (\d+) ไม่สำเร็จ · หยุดคิว$/,"Failed to save batch $1 · Queue stopped"],
  [/^กำลังดึงข้อมูลชุดที่ (\d+)$/,"Fetching batch $1"],
  [/^อัปเดตบางส่วน · บันทึกสำเร็จ (\d+) \/ (\d+) หุ้น · ไม่สำเร็จ (\d+) หุ้น$/,"Partially updated · Saved $1 / $2 stocks · $3 failed"],
  [/^อัปเดตและบันทึก Firebase ครบแล้ว (\d+) \/ (\d+) หุ้น$/,"Updated and saved to Firebase · $1 / $2 stocks"],
  [/^การเชื่อมต่อขัดข้อง: (.+)$/,"Connection error: $1"],
  [/^โควตาวันนี้ครบ (\d+) Credits แล้ว$/,"Today's quota of $1 credits has been reached"],

  [/^ไปยังหน้า (\d+)$/,"Go to page $1"],
  [/^เลือกหมวดหมู่ที่ตรงกับรายการนี้ · (.+)$/,"Choose a matching category · $1"],
  [/^ตัวเลือก (.+)$/,"Options $1"],
  [/^รายการ: (.+)$/,"Item: $1"],
  [/^จำนวนเงิน: (.+)$/,"Amount: $1"],
  [/^ประเภท: (.+)$/,(match,type)=>"Type: "+translateText(type)],
  [/^หมวดหมู่: (.+)$/,"Category: $1"],
  [/^บัญชี: (.+)$/,"Account: $1"],
 ]:[
  [/^(\d+) records?$/,"$1 รายการ"],
  [/^Showing (\d+)–(\d+) of (\d+) records$/,"แสดง $1–$2 จาก $3 รายการ"],
  [/^Spent (\d+)%$/,"ใช้ไป $1%"],
  [/^Remaining (.+)$/,"เหลือ $1"],
  [/^Over (.+)$/,"เกิน $1"],
  [/^of (.+)$/,"ใช้จาก $1"],
   [/^(\d+)% of 52-week range$/,"$1% ของช่วงราคา"],
  [/^Owner: (.+)$/,"เจ้าของ: $1"],
  [/^Delete transaction (.+)$/,"ลบธุรกรรม $1"],
  [/^Delete “(.+)”\?$/,"ต้องการลบ “$1” ใช่หรือไม่?"],
  [/^Delete account “(.+)”\?$/,"ต้องการลบบัญชี “$1” ใช่หรือไม่?"],
  [/^Delete budget “(.+)”\?$/,"ต้องการลบงบประมาณ “$1” ใช่หรือไม่?"],
  [/^Delete item “(.+)”\?$/,"ต้องการลบรายการ “$1” ใช่หรือไม่?"],
  [/^Save “(.+)”\?$/,"ต้องการบันทึก “$1” ใช่หรือไม่?"],
  [/^Attached: (.+)$/,"แนบไฟล์แล้ว: $1"],
  [/^Detected: (.+) · Amount: (.+)$/,"ตรวจพบ $1 จำนวน $2"],
  [/^Income (.+) · Expenses (.+) · Balance (.+)$/,"รายรับ $1 · รายจ่าย $2 · คงเหลือ $3"],
  [/^Selected account:$/,"บัญชีที่เลือก:"],
  [/^· Account owner: (.+)$/,"· เจ้าของบัญชี: $1"],
  [/^· Only income transactions linked to this account$/,"· แสดงเฉพาะรายการรายรับที่ผูกกับบัญชีนี้"],
  [/^Delete main category (.+) and all subcategories$/,"ลบหมวดหมู่หลัก $1 และหมวดหมู่ย่อยทั้งหมด"],
  [/^Delete main category (.+)$/,"ลบหมวดหมู่หลัก $1"],
  [/^Delete subcategory (.+)$/,"ลบหมวดหมู่ย่อย $1"],
  [/^Delete budget (.+)$/,"ลบงบประมาณ $1"],
  [/^Delete transaction (.+)$/,"ลบธุรกรรม $1"],
  [/^Delete this item: (.+)$/,"ลบรายการนี้: $1"],
  [/^Delete debt item (.+)$/,"ลบรายการหนี้ $1"],
  [/^Choose color: (.+)$/,"เลือกสี $1"],
  [/^Delete “(.+)” and all subcategories\?$/,"ต้องการลบ “$1” พร้อมหมวดหมู่ย่อยทั้งหมดใช่หรือไม่?"],
  [/^Delete “(.+)”\? Historical transactions will remain and keep their original category names\.$/,"ต้องการลบ “$1” ใช่หรือไม่? ธุรกรรมย้อนหลังจะยังคงอยู่และแสดงชื่อหมวดหมู่เดิม"],
  [/^Would you like to (.+)\?$/,(match,action)=>"ต้องการ"+translateText(action.replace(/\b[a-z]/g,letter=>letter.toUpperCase()))+"ใช่หรือไม่?"],
  [/^Receipt processing failed \((\d+)\)$/,"ระบบอ่านสลิปไม่สำเร็จ ($1)"],
  [/^Firebase error: (.+)$/,"เกิดข้อผิดพลาด Firebase: $1"],
  [/^Could not open Workspace: (.+) · Open Developer Console for details$/,"เปิดพื้นที่ทำงานไม่สำเร็จ: $1 · เปิดคอนโซลสำหรับนักพัฒนาเพื่อดูรายละเอียด"],

  [/^(\d+) stocks$/,"$1 หุ้น"],
  [/^Batch (\d+)$/,"ชุด $1"],
  [/^Fetch in batches · (\d+) stocks per batch$/,"ดึงทีละชุด · ชุดละ $1 หุ้น"],
  [/^(\d+)% complete$/,"$1% สำเร็จ"],
  [/^Total (\d+) batches$/,"ทั้งหมด $1 ชุด"],
  [/^Showing (\d+) stocks$/,"แสดง $1 รายการ"],
  [/^Showing (\d+) of (\d+) stocks$/,"แสดง $1 จาก $2 รายการ"],
  [/^Today's quota: ([\d,]+) \/ ([\d,]+) credits$/,"โควตาวันนี้ $1 / $2 Credits"],
  [/^(\d+) stocks per batch · (\d+)-second interval$/,"ชุดละ $1 หุ้น · เว้น $2 วินาที"],
  [/^Firebase data: (\d+) \/ 38 stocks · Last updated (.+)$/,"ข้อมูลจาก Firebase $1 / 38 หุ้น · อัปเดตล่าสุด $2"],
  [/^Firebase data: (\d+) \/ 38 stocks · No price data yet$/,"ข้อมูลจาก Firebase $1 / 38 หุ้น · ยังไม่มีข้อมูลราคา"],
  [/^Batch (\d+) failed to fetch: (.+)$/,"ชุดที่ $1 ดึงไม่สำเร็จ: $2"],
  [/^Batch (\d+) incomplete · Not saved$/,"ชุดที่ $1 ได้ข้อมูลไม่ครบ · ไม่บันทึกชุดนี้"],
  [/^Saved batch (\d+) to Firebase · (\d+) \/ (\d+) stocks$/,"บันทึกชุดที่ $1 ลง Firebase แล้ว · $2 / $3 หุ้น"],
  [/^Failed to save batch (\d+) · Queue stopped$/,"บันทึกชุดที่ $1 ไม่สำเร็จ · หยุดคิว"],
  [/^Fetching batch (\d+)$/,"กำลังดึงข้อมูลชุดที่ $1"],
  [/^Partially updated · Saved (\d+) \/ (\d+) stocks · (\d+) failed$/,"อัปเดตบางส่วน · บันทึกสำเร็จ $1 / $2 หุ้น · ไม่สำเร็จ $3 หุ้น"],
  [/^Updated and saved to Firebase · (\d+) \/ (\d+) stocks$/,"อัปเดตและบันทึก Firebase ครบแล้ว $1 / $2 หุ้น"],
  [/^Connection error: (.+)$/,"การเชื่อมต่อขัดข้อง: $1"],
  [/^Today's quota of (\d+) credits has been reached$/,"โควตาวันนี้ครบ $1 Credits แล้ว"],

  [/^Go to page (\d+)$/,"ไปยังหน้า $1"],
  [/^Choose a matching category · (.+)$/,"เลือกหมวดหมู่ที่ตรงกับรายการนี้ · $1"],
  [/^Options (.+)$/,"ตัวเลือก $1"],
  [/^Item: (.+)$/,"รายการ: $1"],
  [/^Amount: (.+)$/,"จำนวนเงิน: $1"],
  [/^Type: (.+)$/,(match,type)=>"ประเภท: "+translateText(type)],
  [/^Category: (.+)$/,"หมวดหมู่: $1"],
  [/^Account: (.+)$/,"บัญชี: $1"],
 ];
 for(const [pattern,replacement] of patterns)if(pattern.test(value))return value.replace(pattern,replacement);
 return value;
}
function dateLocale(){return uiLanguage==="en"?"en-US":"th-TH"}
function updateClockLanguage(){
 const today=$("#today"),clock=$("#clock"),locale=dateLocale(),now=bangkokNow();
 if(today)today.textContent=new Intl.DateTimeFormat(locale,{dateStyle:"medium"}).format(now);
 if(clock)clock.textContent=new Intl.DateTimeFormat(locale,{hour:"2-digit",minute:"2-digit"}).format(now);
}
const languageTextState=new WeakMap(),languageAttributeState=new WeakMap();
let languageTitleState=null;
const languageAttributes=["placeholder","title","aria-label","alt"];
function translateLanguageAttributes(root,includeRoot=false){
 const elements=[];
 if(includeRoot&&root.nodeType===1)elements.push(root);
 root.querySelectorAll?.("*").forEach(el=>elements.push(el));
 elements.forEach(el=>{
  if(el.matches?.("script,style"))return;
  let states=languageAttributeState.get(el);if(!states){states={};languageAttributeState.set(el,states);}
  languageAttributes.forEach(attr=>{
   const value=el.getAttribute(attr);if(!value)return;
   let state=states[attr];if(!state||value!==state.rendered)state={source:value,rendered:value};
   const translated=translateText(state.source);
   if(translated!==value)el.setAttribute(attr,translated);
   state.rendered=translated;states[attr]=state;
  });
 });
}
function applyLanguage(root=document){
 const language=uiLanguage==="en"?"en":"th";
 const languageOptions=$("#language-toggle")?.querySelectorAll('input[name="language"]');languageOptions?.forEach(input=>{input.checked=input.value===language});const languageGroup=$("#language-toggle");if(languageGroup)languageGroup.setAttribute("aria-label",language==="en"?"Language":"ภาษา");
 document.documentElement.lang=language;
 const title=document.title;
 if(!languageTitleState||title!==languageTitleState.rendered)languageTitleState={source:title,rendered:title};
 const translatedTitle=translateText(languageTitleState.source);
 if(title!==translatedTitle)document.title=translatedTitle;
 languageTitleState.rendered=translatedTitle;
 if(root.nodeType===1&&root.matches?.("script,style"))return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode()){const node=walker.currentNode;if(!node.parentElement?.closest("script,style"))nodes.push(node);}
 for(const node of nodes){
  const raw=node.nodeValue;
  let state=languageTextState.get(node);
  if(!state||raw!==state.rendered)state={source:raw,rendered:raw};
  const translated=state.source.split("\n").map(part=>{const trimmed=part.trim();return trimmed?part.replace(trimmed,translateText(trimmed)):part}).join("\n");
  if(translated!==raw)node.nodeValue=translated;
  state.rendered=translated;languageTextState.set(node,state);
 }
 translateLanguageAttributes(root,true);
}

let languageContentObserver=null;
function observeLanguageContent(){
 if(languageContentObserver||!document.body)return;
 languageContentObserver=new MutationObserver(records=>{
  const roots=new Set(),attributeRecords=[];
  records.forEach(record=>{
   if(record.type==="childList"){
    record.addedNodes.forEach(node=>{
     const target=node.nodeType===1?node:node.parentElement;
     if(target&&target!==document.body&&target!==document.documentElement&&!target.matches?.("script,style"))roots.add(target);
    });
   }else if(record.type==="attributes"&&record.target!==document.body&&record.target!==document.documentElement){
    attributeRecords.push(record);
   }
  });
  const targets=[...roots].filter(node=>![...roots].some(other=>other!==node&&other.contains?.(node)));
  targets.forEach(node=>applyLanguage(node));
  attributeRecords.forEach(record=>translateLanguageAttributes(record.target,true));
 });
 languageContentObserver.observe(document.body,{
  childList:true,subtree:true,attributes:true,
  attributeFilter:languageAttributes
 });
}
const money=n=>"฿ "+new Intl.NumberFormat(dateLocale(),{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n)||0);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function makeCustomSelect(name,choices,selected,extra=""){
 const current=choices.find(option=>String(option.value)===String(selected))||choices[0];
 return '<div class="form-select" data-form-select '+extra+'><input type="hidden" name="'+name+'" value="'+esc(current?.value??"")+'"><button type="button" class="form-select-trigger" aria-haspopup="listbox" aria-expanded="false"><span>'+esc(translateText(current?.label??"เลือกข้อมูล"))+'</span><i aria-hidden="true"></i></button><div class="form-select-menu" role="listbox" hidden>'+choices.map(option=>'<button type="button" role="option" aria-selected="'+(String(option.value)===String(current?.value))+'" class="form-select-option '+(String(option.value)===String(current?.value)?"is-selected":"")+'" data-value="'+esc(option.value)+'">'+esc(translateText(option.label))+'</button>').join("")+'</div></div>';
}
function bindCustomSelects(root){
 root.querySelectorAll("[data-form-select]").forEach(select=>{
  if(select.dataset.bound==="1")return;select.dataset.bound="1";
  const trigger=select.querySelector(".form-select-trigger"),menu=select.querySelector(".form-select-menu"),value=select.querySelector('input[type="hidden"]');
  trigger.onclick=()=>{const opening=menu.hidden;root.querySelectorAll(".form-select-menu").forEach(other=>{other.hidden=true;other.previousElementSibling?.setAttribute("aria-expanded","false")});menu.hidden=!opening;trigger.setAttribute("aria-expanded",String(opening))};
  select.querySelectorAll(".form-select-option").forEach(option=>option.onclick=()=>{value.value=option.dataset.value;trigger.querySelector("span").textContent=option.textContent;select.querySelectorAll(".form-select-option").forEach(choice=>{const active=choice===option;choice.classList.toggle("is-selected",active);choice.setAttribute("aria-selected",String(active))});menu.hidden=true;trigger.setAttribute("aria-expanded","false");value.dispatchEvent(new Event("change",{bubbles:true}))});
 });
}
const bangkokNow=()=>{const parts=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(part=>[part.type,part.value]));return new Date(Number(parts.year),Number(parts.month)-1,Number(parts.day),Number(parts.hour),Number(parts.minute))},localDate=()=>{const d=bangkokNow();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`},date=()=>localDate(),time=()=>{const d=bangkokNow();return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`},uid=()=>Math.random().toString(36).slice(2,9);
const formatDateDisplay=value=>{const parts=String(value||"").split("-");return parts.length===3&&parts.every(Boolean)?`${parts[2]}-${parts[1]}-${parts[0]}`:"—"};
let db,uiLanguage="th",windows=[],z=10,active=null,drag=null,columnWidths=[null,null],lastWindowStructure="";
let calendarViewDate=bangkokNow(),calendarSelectedDate=calendarDateKey(bangkokNow()),calendarPickerViewDate=bangkokNow(),calendarPickerOpen=false,calendarFormOpen=false,calendarEditingId=null,calendarCopyOpen=false,calendarCopySourceDate=null;
let financialYearSelection=null,taxYearSelection=null;
let paymentPlannerMonth=(()=>{const d=bangkokNow();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")})();
let firebaseServices=null,firebaseApi=null,currentUser=null,cloudReady=false,stopWorkspace=null,stopConnection=null,firebaseSocketConnected=false,rootDataReady=false;
let firebaseWorkspaceLoading=false;
let authCheckStartedAt=Date.now();
function waitAuthCheckMinimum(){const remaining=2000-(Date.now()-authCheckStartedAt);return remaining>0?new Promise(resolve=>setTimeout(resolve,remaining)):Promise.resolve();}
Object.assign(translations,{
 "เป้าหมายการเงิน":"Financial Goals",
 "วางแผนเป้าหมายและติดตามความคืบหน้าการออมของคุณ":"Plan your goals and track your savings progress.",
 "เพิ่มเป้าหมาย":"Add Goal",
 "ชื่อเป้าหมาย":"Goal Name",
 "ประเภทเป้าหมาย":"Goal Type",
 "เงินเป้าหมาย (บาท)":"Target Amount (THB)",
 "สะสมแล้ว (บาท)":"Saved So Far (THB)",
 "วันที่ต้องการ":"Target Date",
 "เป้าหมายทั้งหมด":"Total Goals",
 "ยอดเงินเป้าหมาย":"Total Target",
 "เป้าหมายของฉัน":"My Goals",
 "อัปเดตยอดสะสม":"Update Saved Amount",
 "บันทึกยอด":"Save Amount",
 "ไม่มีเป้าหมายการเงิน":"No financial goals yet",
 "เงินออม":"Savings",
 "บ้าน":"Home",
 "รถ":"Car",
 "เกษียณ":"Retirement",
 "ท่องเที่ยว":"Travel",
 "อื่น ๆ":"Other",
 "ไม่กำหนดวันที่":"No target date",
 "เหลืออีก":"Remaining",
 "ยอดสะสมต้องไม่ติดลบ":"Saved amount cannot be negative",
 "ยอดเป้าหมายต้องมากกว่าศูนย์":"Target amount must be greater than zero",
 "ยืนยันการลบเป้าหมาย":"Confirm Goal Deletion",
 "ต้องการลบเป้าหมาย":"Delete goal",
 "ลบเป้าหมายเรียบร้อยแล้ว":"Goal deleted",
 "สินทรัพย์และการลงทุน":"Assets & Investments","รวบรวมสินทรัพย์ที่คุณบันทึก เงินในบัญชี หนี้สิน และมูลค่าพอร์ตหุ้นจากข้อมูลที่มี":"Track recorded assets, account balances, liabilities, and stock portfolio value.",
 "สินทรัพย์เงินบาท":"THB Assets","หนี้สินรวม":"Total Liabilities","มูลค่าสุทธิเงินบาท":"THB Net Worth","สินทรัพย์สภาพคล่อง":"Liquid Assets","พอร์ตหุ้น (USD)":"Stock Portfolio (USD)",
 "กำไร/ขาดทุนที่ยังไม่รับรู้":"Unrealized Gain/Loss","ดูพอร์ตหุ้น":"View Stock Portfolio","เพิ่มสินทรัพย์":"Add Asset","ชื่อสินทรัพย์":"Asset Name",
 "อสังหาริมทรัพย์":"Real Estate","ยานพาหนะ":"Vehicle","ของมีค่า":"Valuables","มูลค่าปัจจุบัน (บาท)":"Current Value (THB)","ราคาที่ซื้อมา (บาท)":"Purchase Price (THB)",
 "สินทรัพย์ที่บันทึก":"Recorded Assets","หลักทรัพย์":"Holdings","สัญลักษณ์":"Symbol","มูลค่าตลาด":"Market Value","ไม่มีราคาล่าสุด":"No latest quote",
 "ยังไม่มีสินทรัพย์ที่บันทึก":"No assets recorded","ยังไม่มีรายการซื้อหุ้น":"No stock purchases","อัปเดตมูลค่า":"Update Value",
 "มูลค่าสินทรัพย์ต้องไม่ติดลบ":"Asset value cannot be negative","กรุณาตรวจสอบชื่อและมูลค่าสินทรัพย์":"Check the asset name and value",
 "ยืนยันการลบสินทรัพย์":"Confirm Asset Deletion","ลบสินทรัพย์เรียบร้อยแล้ว":"Asset deleted"
});
Object.assign(translations,{
 "สรุปรายวัน":"Daily Summary","สถิติและยอดรวมของเดือนปัจจุบัน":"Current month statistics and totals","รายรับสะสมเดือนนี้":"Income this month","รายจ่ายสะสมเดือนนี้":"Expenses this month","ยอดสุทธิเดือนนี้":"Net this month","วันที่รายรับสูงสุด":"Highest income day","วันที่รายจ่ายสูงสุด":"Highest expense day","รายรับเฉลี่ย / วัน":"Average income / day","รายจ่ายเฉลี่ย / วัน":"Average expenses / day","เลือกดูข้อมูลทีละวัน":"View one day at a time","รายรับวันนี้":"Today's income","รายจ่ายวันนี้":"Today's expenses","ยอดสุทธิวันนี้":"Today's net","นับ":"Through day","วันก่อนหน้า":"Previous day","วันถัดไป":"Next day"
});
let overviewSelectedDate=null;
const definitions={
 financialplanning:["wallet","วางแผนการเงิน",1040,760],allocationgame:["coins","จัดสรรเงิน",900,720],financialhealth:["heart-pulse","สุขภาพทางการเงิน",1000,740],
 forecast:["trending-up","คาดการณ์การเงิน",940,720],health:["heart-pulse","สุขภาพทางการเงิน",860,700],assets:["landmark","สินทรัพย์และการลงทุน",900,720],dashboard:["chart","ภาพรวมการเงิน",760,560],cashflow:["trending-up","กระแสเงินสด",820,620],paymentplanner:["calendar","แผนค่าใช้จ่าย",1040,760],goals:["piggy-bank","เป้าหมายการเงิน",760,620],debtplan:["hand-coins","วางแผนชำระหนี้",780,620],emergency:["shield-check","เงินสำรองฉุกเฉิน",760,600],calendar:["calendar","ปฏิทินนัดหมาย",900,680],stocks:["trending-up","หุ้น",900,680],transactions:["receipt","ธุรกรรม",800,500],categories:["tags","จัดการหมวดหมู่",700,520],priority:["list-checks","จัดลำดับความสำคัญ",620,440],budgets:["wallet","งบประมาณ",600,410],accounts:["landmark","บัญชี",580,390],debts:["hand-coins","หนี้สิน",650,420],business:["store","การเงินร้านค้า",680,440],tax:["calculator","คำนวณภาษี",900,680]
};
const semanticIconPaths={
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
 chart:'<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/><path d="M15 9h4v4"/>',
 receipt:'<path d="M4 2v20l4-2 4 2 4-2 4 2V2l-4 2-4-2-4 2-4-2Z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 tags:'<path d="m20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1"/>',
 "list-checks":'<path d="m3 5 2 2 4-4M3 12l2 2 4-4M3 19l2 2 4-4M13 6h8M13 13h8M13 20h8"/>',
 "piggy-bank":'<path d="M19 5c-2-2-6-2-9-1L7 2 6 6C4 7 3 9 3 12v3h3l2 3h8l2-3h2l1-4-2-2V7l-2-2Z"/><path d="M14 9h.01M8 18v3M16 18v3"/>',
 wallet:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v16H6a3 3 0 0 1-3-3V6.5Z"/><path d="M3 8h17M16 13h4"/>',
 "hand-coins":'<path d="M11 15h2a2 2 0 0 0 2-2 2 2 0 0 0-2-2h-3l-2 2H5"/><path d="M2 14h3l3 4h7l6-5a2 2 0 0 0-2.5-3L14 13"/><circle cx="17" cy="5" r="3"/><path d="M17 3.5v3M15.8 4.5h2.4"/>',
 store:'<path d="m3 9 1.5-6h15L21 9M4 9v11h16V9M9 20v-6h6v6"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',
 calculator:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 16h.01M12 16h.01M16 16h.01"/>',
 "trending-down":'<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
 "trending-up":'<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>'
};
function semanticIcon(key){return '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(semanticIconPaths[key]||semanticIconPaths.chart)+'</svg>';}

const accountIconPaths={
 landmark:'<path d="m3 10 9-7 9 7"/><path d="M4 10h16M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18"/>',
 banknote:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 10h.01M18 14h.01"/>',
 store:'<path d="m3 9 1.5-6h15L21 9M4 9v11h16V9M9 20v-6h6v6"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',
 wallet:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v16H6a3 3 0 0 1-3-3V6.5Z"/><path d="M3 8h17M16 13h4"/>',
 "credit-card":'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
 coins:'<circle cx="8" cy="8" r="5"/><path d="M3 8v4a5 5 0 0 0 9.5 2"/><ellipse cx="16" cy="16" rx="5" ry="3"/><path d="M11 16v3c0 1.7 2.2 3 5 3s5-1.3 5-3v-3"/>',
 "piggy-bank":'<path d="M19 5c-2-2-6-2-9-1L7 2 6 6C4 7 3 9 3 12v3h3l2 3h8l2-3h2l1-4-2-2V7l-2-2Z"/><path d="M14 9h.01M8 18v3M16 18v3"/>'
};
const accountIconChoices=[["landmark","ธนาคาร"],["banknote","เงินสด"],["store","ร้านค้า"],["wallet","วอลเล็ต"],["credit-card","บัตร"],["coins","เหรียญ"],["piggy-bank","กระปุก"]];
function accountIconSvg(key){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(accountIconPaths[key]||accountIconPaths.landmark)+'</svg>'}
function accountIcon(account){const name=String(account.name||"").toLowerCase(),type=String(account.type||"").toLowerCase();let key=account.iconKey;if(!key){if(name.includes("wallet")||type.includes("wallet"))key="wallet";else if(name.includes("เงินสด")||type.includes("เงินสด")||type.includes("cash"))key="banknote";else if(name.includes("ร้านค้า")||type.includes("store"))key="store";else key="landmark"}return '<span class="account-kind-icon" aria-hidden="true">'+accountIconSvg(key)+'</span>'}
let nextPersistMessage=null;
let persistedDataSnapshot=null;
let lastLocalWriteFingerprint=null;
let pendingDataKeys=new Set();
let workspaceWrites=0;
let persistQueue=Promise.resolve();
function persist(overrides=null,options=null){
 const successMessage=nextPersistMessage||"บันทึกข้อมูลลง Firebase แล้ว";nextPersistMessage=null;
 if(!cloudReady||!currentUser||!firebaseServices?.db){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return Promise.resolve(false);}
 const saveUser=currentUser,saveDb=firebaseServices.db;
 workspaceWrites++;
 const isFastPatch=options?.fastPatch===true;
 const task=(isFastPatch?Promise.resolve():persistQueue.catch(()=>false)).then(async()=>{
  if(!cloudReady||!currentUser||currentUser.uid!==saveUser.uid||firebaseServices?.db!==saveDb)return false;
  const snapshot=overrides&&typeof overrides==="object"
   ?{...db,...overrides,stockQuotes:overrides.stockQuotes?{...(db.stockQuotes||{}),...overrides.stockQuotes}:(db.stockQuotes||{}),stockPositions:overrides.stockPositions?{...(db.stockPositions||{}),...overrides.stockPositions}:(db.stockPositions||{}),stockTrades:overrides.stockTrades||db.stockTrades||{},stockUsage:overrides.stockUsage||db.stockUsage}
   :db;
  if(options?.fastPatch===true&&overrides&&typeof overrides==="object"){
   const patch={};
   if(Object.prototype.hasOwnProperty.call(overrides,"stockUsage"))patch.stockUsage=snapshot.stockUsage;
   if(Object.prototype.hasOwnProperty.call(overrides,"stockQuotes"))patch.stockQuotes=snapshot.stockQuotes;
   if(!Object.keys(patch).length)return false;
   await new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>reject(new Error("Firebase เขียนข้อมูลหุ้นเกิน 20 วินาที · ยกเลิกการรอ")),20000);
    firebaseApi.writeRootData(saveDb,patch).then(value=>{clearTimeout(timeout);resolve(value)},error=>{clearTimeout(timeout);reject(error)});
   });
   if(Object.prototype.hasOwnProperty.call(patch,"stockUsage"))db.stockUsage=patch.stockUsage;
   if(Object.prototype.hasOwnProperty.call(patch,"stockQuotes"))db.stockQuotes=patch.stockQuotes;
   persistedDataSnapshot=null;lastLocalWriteFingerprint=null;
   refreshDataWindows(Object.keys(patch));
   toast(successMessage);return true;
  }
  const serialized=serializeRootData(snapshot),fingerprint=JSON.stringify(serialized);
  const previous=persistedDataSnapshot?JSON.parse(persistedDataSnapshot):null;
  const changedKeys=Object.keys(serialized).filter(key=>!previous||JSON.stringify(serialized[key])!==JSON.stringify(previous[key]));

  await firebaseApi.writeRootData(saveDb,serialized);
  const remoteRoot=await firebaseApi.readRootData(saveDb);
  const authoritative=normalizeCloudWorkspace(remoteRoot);
  const refreshedKeys=changedKeys.length?changedKeys:Object.keys(overrides||{});
  refreshedKeys.forEach(key=>{
   if(Object.prototype.hasOwnProperty.call(authoritative,key))db[key]=authoritative[key];
  });
  const confirmed=serializeRootData(db),confirmedFingerprint=JSON.stringify(confirmed);
  persistedDataSnapshot=confirmedFingerprint;lastLocalWriteFingerprint=confirmedFingerprint;
  if(refreshedKeys.length)refreshDataWindows(refreshedKeys);
  toast(successMessage);return true;
 }).catch(error=>{
  console.error("Firebase save failed:",error);toast("บันทึก Firebase ไม่สำเร็จ กรุณาตรวจสอบสิทธิ์ฐานข้อมูล");return false;
 }).finally(()=>{workspaceWrites=Math.max(0,workspaceWrites-1)});
 if(!isFastPatch)persistQueue=task;
 return task;
}
function toast(s){const el=$("#toast");el.textContent=translateText(s);el.classList.add("show");clearTimeout(el._hideTimer);el._hideTimer=setTimeout(()=>el.classList.remove("show"),1000)}
function openWorkspaceFormDialog(button,form,title){
 if(!button||!form)return;
 const placeholder=document.createComment("workspace-form-placeholder");form.before(placeholder);
 const overlay=document.createElement("div");overlay.className="dialog-backdrop workspace-form-backdrop";
 const dialog=document.createElement("section");dialog.className="dialog dialog-form workspace-form-dialog";dialog.setAttribute("role","dialog");dialog.setAttribute("aria-modal","true");
 const heading=document.createElement("div");heading.className="dialog-form-heading";heading.innerHTML="<h3>"+esc(title)+"</h3><p>กรอกข้อมูลด้านล่างให้ครบถ้วน</p>";
 const actions=document.createElement("div");actions.className="workspace-form-actions";
 const cancel=document.createElement("button");cancel.type="button";cancel.className="btn";cancel.textContent="ยกเลิก";
 const submit=form.querySelector('button[type="submit"]');
 const close=()=>{if(placeholder.isConnected)placeholder.replaceWith(form);form.hidden=true;overlay.remove();delete form._closeWorkspaceDialog;};
 cancel.onclick=close;overlay.addEventListener("click",event=>{if(event.target===overlay)close()});
 form.hidden=false;form._closeWorkspaceDialog=close;
 if(submit)submit.classList.add("primary");
 actions.append(cancel);dialog.append(heading,form,actions);overlay.append(dialog);document.body.append(overlay);applyLanguage(overlay);
 requestAnimationFrame(()=>form.querySelector("input,select,textarea")?.focus());
}
function confirmAction(title,message,action,successMessage="ดำเนินการเรียบร้อยแล้ว",danger=false){
 const overlay=document.createElement("div");overlay.className="dialog-backdrop action-confirm-backdrop";
 overlay.innerHTML='<section class="dialog action-confirm-dialog" role="alertdialog" aria-modal="true"><div class="action-confirm-icon '+(danger?"danger":"")+'" aria-hidden="true">'+(danger?"!":"✓")+'</div><h3>'+esc(title)+'</h3><p>'+esc(message)+'</p><div class="dialog-actions"><button type="button" class="btn" data-confirm-cancel>ยกเลิก</button><button type="button" class="btn primary '+(danger?"danger":"")+'" data-confirm-accept>'+(danger?"ยืนยันการลบ":"ยืนยัน")+'</button></div></section>';
 document.body.append(overlay);
 applyLanguage(overlay);
 const close=()=>overlay.remove(),acceptButton=overlay.querySelector("[data-confirm-accept]");overlay.querySelector("[data-confirm-cancel]").onclick=close;
 overlay.onclick=event=>{if(event.target===overlay)close()};
 acceptButton.onclick=()=>{close();nextPersistMessage=successMessage;action();nextPersistMessage=null};
 requestAnimationFrame(()=>acceptButton.focus());
}
function financialYear(){return Number(financialYearSelection)||bangkokNow().getFullYear()}
function financialYearOptions(){const years=new Set([bangkokNow().getFullYear(),financialYear()]);(db.transactions||[]).forEach(tx=>{const year=Number(String(tx.date||"").slice(0,4));if(Number.isInteger(year)&&year>1900)years.add(year)});return [...years].sort((a,b)=>b-a)}
function financialYearSelect(){
 const year=financialYear(),label=uiLanguage==="en"?"Year":"ปี";
 const options=financialYearOptions().map(value=>`<option value="${value}" ${value===year?"selected":""}>${uiLanguage==="en"?value:value+543}</option>`).join("");
 return `<label class="financial-year-field"><span>${label}</span><select class="financial-year-select" data-financial-year>${options}</select></label>`;
}
function budgetCategoryScope(group){return group?.id==="cg3"||group?.name==="ค่าใช้จ่ายร้านค้า"?"business":"personal"}
function budgetCategoryName(id){return (db.categories||[]).find(group=>String(group.id)===String(id))?.name||"หมวดหมู่ที่ไม่มีแล้ว"}
function budgetSpent(b){const period=String(b.period||"");if(!period)return Number(b.used||0);return (db.transactions||[]).filter(t=>t.currency!=="USD"&&t.type==="expense"&&!isCreditCardTransaction(t)&&t.scope===b.scope&&(!b.categoryId||String(t.categoryId)===String(b.categoryId))&&(b.periodType==="year"?String(t.date||"").slice(0,4)===period:String(t.date||"").slice(0,7)===period)).reduce((sum,t)=>sum+Number(t.amount||0),0)}
function isCreditCardAccount(accountId){return (db.accounts||[]).some(account=>String(account.id)===String(accountId)&&account.type==="บัตร")}
function isCreditCardTransaction(transaction){return isCreditCardAccount(transaction?.accountId)}
function isCreditCardIncome(transaction){return transaction?.type==="income"&&isCreditCardTransaction(transaction)}
function total(type,scope,year=null){return db.transactions.filter(t=>t.currency!=="USD"&&(year===null||String(t.date||"").slice(0,4)===String(year))&&t.type!=="transfer"&&(!type||t.type===type)&&(!scope||t.scope===scope)&&!isCreditCardTransaction(t)).reduce((a,t)=>a+Number(t.amount),0)}
function isUsdAccount(account){return ["Portfolio","USD","หุ้น USD"].includes(String(account?.type||""))}
function accountBalance(accountId){const transactions=db.transactions.reduce((sum,t)=>{if(t.currency==="USD"||t.stockTradeId)return sum;const amount=Math.abs(Number(t.amount)||0);if(t.type==="transfer")return sum+(String(t.accountId)===String(accountId)?-amount:String(t.toAccountId)===String(accountId)?amount:0);return sum+(String(t.accountId)===String(accountId)?(t.type==="income"?amount:-amount):0)},0);const purchases=Object.values(db.stockTrades||{}).flatMap(items=>Object.values(items||{})).filter(trade=>trade?.type==="buy"&&String(trade.accountId||"")===String(accountId)).reduce((sum,trade)=>sum+Number(trade.total||((Number(trade.quantity)||0)*(Number(trade.price)||0))),0);return transactions-purchases}
function financeSummaryIndexes(){
 const accountBalances=new Map(),debtPaid=new Map(),budgetMonthly=new Map(),budgetYearly=new Map(),budgetCategoryMonthly=new Map(),budgetCategoryYearly=new Map();
 const add=(map,key,value)=>map.set(key,(map.get(key)||0)+value);
 const debtIds=new Set((debtCategory()?.children||[]).map(child=>String(child.id)));
 for(const tx of db.transactions||[]){
  if(tx.currency==="USD"||tx.stockTradeId)continue;
  const amount=Math.abs(Number(tx.amount)||0),accountId=String(tx.accountId||"");
  if(tx.type==="transfer"){if(accountId)add(accountBalances,accountId,-amount);const toId=String(tx.toAccountId||"");if(toId)add(accountBalances,toId,amount)}
  else if(accountId)add(accountBalances,accountId,tx.type==="income"?amount:-amount);
  if(tx.type==="expense"&&debtIds.has(String(tx.subcategoryId)))add(debtPaid,String(tx.subcategoryId),amount);
  if(tx.type==="expense"&&!isCreditCardTransaction(tx)){
   const scope=String(tx.scope||"personal"),month=String(tx.date||"").slice(0,7),year=String(tx.date||"").slice(0,4),category=String(tx.categoryId||"");
   if(month.length===7&&month[4]==="-"){add(budgetMonthly,scope+"|"+month,amount);if(category)add(budgetCategoryMonthly,scope+"|"+month+"|"+category,amount)}
   if(year.length===4){add(budgetYearly,scope+"|"+year,amount);if(category)add(budgetCategoryYearly,scope+"|"+year+"|"+category,amount)}
  }
 }
 for(const groups of Object.values(db.stockTrades||{}))for(const trade of Object.values(groups||{})){
  if(trade?.type==="buy"&&trade.accountId)add(accountBalances,String(trade.accountId),-Number(trade.total||((Number(trade.quantity)||0)*(Number(trade.price)||0))));
 }
 return {accountBalances,debtPaid,budgetSpent(budget){
  const period=String(budget.period||"");if(!period)return Number(budget.used||0);
  const yearly=budget.periodType==="year",key=String(budget.scope||"personal")+"|"+period,all=yearly?budgetYearly:budgetMonthly,byCategory=yearly?budgetCategoryYearly:budgetCategoryMonthly;
  return budget.categoryId?byCategory.get(key+"|"+String(budget.categoryId))||0:all.get(key)||0;
 }};
}
function syncDockActive(id){
 const dock=$("#app .dock");
 if(!dock)return;
 dock.querySelectorAll(".dock-item[data-open]").forEach(item=>item.classList.toggle("active",item.dataset.open===id));
 dock.querySelectorAll(".dock-group").forEach(group=>{
  const active=!!group.querySelector(".dock-item.active");
  group.classList.toggle("has-active",active);
 });
}
function openWindow(id){let w=windows.find(x=>x.id===id);if(w){if(active===id&&!w.minimized){refreshWorkspaceForWindow(id);return}w.minimized=false;w.z=++z;active=id;syncDockActive(id);drawWindows();saveLayout();refreshWorkspaceForWindow(id);return}
 const d=definitions[id];if(!d)return;const n=windows.length;
 w={id,x:Math.max(14,Math.min(90,55+n*28)),y:Math.max(18,Math.min(85,50+n*24)),width:d[2],height:d[3],resizedWidth:0,offsetX:0,z:++z,minimized:false,maximized:false,restore:null};
 windows.push(w);active=id;syncDockActive(id);drawWindows();saveLayout();refreshWorkspaceForWindow(id);
}
let workspaceRefreshPromise=null;
let workspaceRefreshWindowIds=new Set();
function withWorkspaceTimeout(promise,timeoutMs,message){
 let timer;
 return Promise.race([promise,new Promise((resolve,reject)=>{timer=setTimeout(()=>reject(new Error(message)),timeoutMs)})]).finally(()=>clearTimeout(timer));
}
async function waitForWorkspaceWrites(timeoutMs=8000){
 const deadline=Date.now()+timeoutMs;
 while(workspaceWrites>0&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,50));
 return workspaceWrites===0;
}
function refreshWorkspaceForWindow(id){
 if(!currentUser||!firebaseServices||!cloudReady){toast("ยังไม่พร้อมโหลดข้อมูลจาก Firebase");return Promise.resolve(false);}
 workspaceRefreshWindowIds.add(id);
 const loadingIds=[...workspaceRefreshWindowIds];
 loadingIds.forEach(windowId=>{
  const win=$$("[data-window]",$("#windows")).find(el=>el.dataset.window===windowId);
  const body=win?.querySelector(".window-body");
  if(body){body.setAttribute("aria-busy","true");body.innerHTML='<div class="workspace-loading" role="status" style="display:grid;place-items:center;min-height:120px;color:var(--muted,#9aa8b7)">กำลังโหลดข้อมูลล่าสุดจาก Firebase…</div>';}
 });
 if(workspaceRefreshPromise)return workspaceRefreshPromise;
 workspaceRefreshPromise=(async()=>{
  try{
   if(!await waitForWorkspaceWrites())throw new Error("มีรายการบันทึกข้อมูลค้างอยู่เกิน 8 วินาที · กรุณาลองเปิดหน้าต่างอีกครั้ง");
   const remote=await withWorkspaceTimeout(firebaseApi.readRootData(firebaseServices.db),15000,"Firebase อ่านข้อมูลเกิน 15 วินาที");
   if(!currentUser)return false;
   const incoming=remote&&typeof remote==="object"?normalizeCloudWorkspace(remote):emptyWorkspace();
   const previous=persistedDataSnapshot?JSON.parse(persistedDataSnapshot):null;
   db=incoming;
   const serialized=serializeRootData(db);
   const changed=Object.keys(serialized).filter(key=>!previous||JSON.stringify(serialized[key])!==JSON.stringify(previous[key]));
   persistedDataSnapshot=JSON.stringify(serialized);lastLocalWriteFingerprint=null;
   if(changed.length)refreshDataWindows(changed);
   const refreshIds=[...workspaceRefreshWindowIds];workspaceRefreshWindowIds.clear();
   refreshIds.forEach(windowId=>{
    const win=$$("[data-window]",$("#windows")).find(el=>el.dataset.window===windowId);
    const body=win?.querySelector(".window-body");
    if(body){body.innerHTML=content(windowId);body.removeAttribute("aria-busy");applyLanguage(body);bindWindows(win);}
   });
   updateFirebaseConnectionStatus();
   return true;
  }catch(error){
   console.error("Firebase window refresh failed:",error);
   const refreshIds=[...workspaceRefreshWindowIds];workspaceRefreshWindowIds.clear();
   refreshIds.forEach(windowId=>{
    const win=$$("[data-window]",$("#windows")).find(el=>el.dataset.window===windowId);
    const body=win?.querySelector(".window-body");
    if(body){body.innerHTML=content(windowId);body.removeAttribute("aria-busy");applyLanguage(body);bindWindows(win);}
   });
   toast("โหลดข้อมูลจาก Firebase ไม่สำเร็จ");
   return false;
  }finally{workspaceRefreshPromise=null;}
 })();
 return workspaceRefreshPromise;
}
function drawWindows(){
 if(pendingDataKeys.size){const changed=[...pendingDataKeys];pendingDataKeys.clear();refreshDataWindows(changed);return;}
 const host=$("#windows");
 const desk=$("#desktop-welcome");
 if(desk){if(Number.isFinite(columnWidths[0])&&Number.isFinite(columnWidths[1])){const available=Math.max(620,desk.clientWidth-60);const left=Math.max(310,Math.min(available-310,columnWidths[0]));columnWidths=[left,available-left];desk.style.gridTemplateColumns=`${columnWidths[0]}px ${columnWidths[1]}px`;}else if(Number.isFinite(columnWidths[0]))desk.style.gridTemplateColumns=`${columnWidths[0]}px minmax(310px,1fr)`;else if(Number.isFinite(columnWidths[1]))desk.style.gridTemplateColumns=`minmax(310px,1fr) ${columnWidths[1]}px`;}
 const renderWindow=(w,i)=>{const d=definitions[w.id];return `<section class="window ${w.id===active?"active":""} ${w.maximized?"maximized":""} ${w.minimized?"minimized":""}" data-window="${w.id}" data-column="${i%2}" style="${w.height? "height:"+w.height+"px;":""}${w.resizedWidth? "--window-width:"+w.resizedWidth+"px;":""}${w.offsetX? "--window-offset-x:"+w.offsetX+"px;":""}">
 <header class="window-head" data-drag="${w.id}"><span class="window-icon">${semanticIcon(d[0])}</span><span class="window-title">${d[1]}</span><div class="window-controls"><button data-min="${w.id}" title="ย่อ">—</button><button data-max="${w.id}" title="ขยายเต็มพื้นที่">□</button><button class="close" data-close="${w.id}" title="ปิด">×</button></div></header><div class="window-body">${content(w.id)}</div><div class="resize-edge resize-left" data-resize="${w.id}" data-edge="left" title="ลากขอบซ้ายเพื่อปรับความกว้าง"></div><div class="resize-edge resize-right" data-resize="${w.id}" data-edge="right" title="ลากขอบขวาเพื่อปรับความกว้าง"></div><div class="resize-edge resize-bottom" data-resize="${w.id}" data-edge="bottom" title="ลากขอบล่างเพื่อปรับความสูง"></div></section>`};
 const maximized=windows.filter(w=>w.maximized&&!w.minimized);
 const maximizedIds=new Set(maximized.map(w=>w.id));
 const visible=windows.filter(w=>!maximizedIds.has(w.id));
 const structure=windows.map(w=>w.id+":"+(w.maximized?"max":"normal")).join("|");
 if(structure===lastWindowStructure){
  windows.forEach((w,i)=>{const element=host.querySelector('[data-window="'+w.id+'"]');if(!element)return;element.classList.toggle("active",w.id===active);element.classList.toggle("maximized",!!w.maximized);element.classList.toggle("minimized",!!w.minimized);element.dataset.column=String(i%2);});
  $("#taskbar-windows").innerHTML=windows.map(w=>'<button class="task-window '+(w.id===active&&!w.minimized?"active":"")+'" data-restore="'+w.id+'">'+definitions[w.id][1]+'</button>').join("")+(windows.length?'<button class="taskbar-close-all" type="button" data-close-all title="ปิดหน้าต่างทั้งหมด" aria-label="ปิดหน้าต่างทั้งหมด"><span></span></button>':"");
  applyLanguage($("#taskbar-windows"));updateClockLanguage();return;
 }
 host.innerHTML=[...maximized.map(w=>`<div class="window-maximized-row">${renderWindow(w,windows.indexOf(w))}</div>`),...[0,1].map(column=>`<div class="window-column" data-window-column="${column}">${visible.map((w)=>({w,i:windows.indexOf(w)})).filter(item=>item.i%2===column).map(({w,i})=>renderWindow(w,i)).join("")}</div>`) ].join("");
 $("#taskbar-windows").innerHTML=windows.map(w=>`<button class="task-window ${w.id===active&&!w.minimized?"active":""}" data-restore="${w.id}">${definitions[w.id][1]}</button>`).join("")+(windows.length?`<button class="taskbar-close-all" type="button" data-close-all title="ปิดหน้าต่างทั้งหมด" aria-label="ปิดหน้าต่างทั้งหมด"><span></span></button>`:"");
 lastWindowStructure=structure;
 bindWindows();
 applyLanguage(host);applyLanguage($("#taskbar-windows"));updateClockLanguage();
}
function refreshDataWindows(keys){
 const targets=new Set();
 const dependencies={
  transactions:["dashboard","transactions","accounts","budgets","debts","business","tax","forecast","health","paymentplanner","financialplanning","financialhealth"],
  appointments:["calendar"],
  accounts:["dashboard","accounts","categories","transactions","debts","business","tax","forecast","health","paymentplanner","financialplanning","financialhealth"],
  categories:["categories","priority","budgets","debts","transactions","business","paymentplanner","financialplanning"],
  priorities:["priority"],budgets:["budgets","financialplanning"],paymentPlans:["paymentplanner","financialplanning"],moneyPlans:["allocationgame"],debts:["debts","health","financialhealth"],
  stockQuotes:["stocks"],stockPositions:["stocks"],stockTrades:["stocks"],stockWatchlist:["stocks"],stockUsage:["stocks"],chatMatches:["transactions"],customTables:["transactions"],
  taxSettings:["tax"],taxSettingsByAccount:["tax"],taxClassifications:["tax"],taxSelectedYear:["tax"],taxSelectedAccount:["tax"],
  financialSelectedYear:["dashboard","transactions","financialplanning"],financialGoals:["goals"],debtPlans:["debtplan","health","financialhealth"],emergencyFund:["emergency","health","financialhealth"],assets:["assets","health","financialhealth"]
 };
 const unknownKeys=keys.filter(key=>!Object.prototype.hasOwnProperty.call(dependencies,key));
 keys.forEach(key=>(dependencies[key]||[]).forEach(id=>targets.add(id)));
 if(unknownKeys.length)windows.forEach(window=>targets.add(window.id));
 const host=$("#windows");
 const refreshed=[];
 for(const id of targets){
  const win=host?.querySelector(`[data-window="${id}"]`),body=win?.querySelector(".window-body");
  if(!body)continue;
  body.innerHTML=content(id);applyLanguage(body);refreshed.push(win);
 }
 refreshed.forEach(win=>bindWindows(win));
}
function taxYear(){return Number(taxYearSelection)||bangkokNow().getFullYear()}
function taxAccount(){const accounts=Array.isArray(db.accounts)?db.accounts:[];const selected=String(db.taxSelectedAccount||"");return accounts.some(a=>String(a.id)===selected)?selected:String(accounts[0]?.id||"")}
function taxSettings(year=taxYear(),accountId=taxAccount()){db.taxSettingsByAccount||={};return db.taxSettingsByAccount[year+":"+accountId]||{allowance:60000,otherDeductions:0,withholding:0,businessExpenses:0}}
function taxClass(tx){db.taxClassifications||={};return db.taxClassifications[tx.id]||"review"}
function taxMoney(value){return money(Math.max(0,Number(value)||0))}
function taxSummary(year,accountId=taxAccount()){
 const rows=db.transactions.filter(t=>t.type==="income"&&!isCreditCardAccount(t.accountId)&&String(t.date||"").slice(0,4)===String(year)&&String(t.accountId||"")===String(accountId));
 const classified=rows.reduce((a,t)=>{const kind=taxClass(t);if(kind==="40-1"||kind==="40-2")a.salary+=Number(t.amount)||0;else if(kind==="40-8")a.business+=Number(t.amount)||0;else if(kind==="42-9")a.exempt+=Number(t.amount)||0;else if(kind==="exclude")a.exclude+=Number(t.amount)||0;else a.review+=Number(t.amount)||0;return a},{salary:0,business:0,exempt:0,exclude:0,review:0});
 const settings=taxSettings(year,accountId),salaryExpense=Math.min(classified.salary*.5,100000),netSalary=Math.max(0,classified.salary-salaryExpense);
 const netBusiness=Math.max(0,classified.business-(Number(settings.businessExpenses)||0));
 const netBefore=Math.max(0,netSalary+netBusiness),deductions=Math.min(netBefore,Math.max(0,Number(settings.allowance)||0)+Math.max(0,Number(settings.otherDeductions)||0));
 const taxable=Math.max(0,netBefore-deductions);
 const bands=[[150000,0],[150000,.05],[200000,.10],[250000,.15],[250000,.20],[1000000,.25],[3000000,.30],[Infinity,.35]];
 let remaining=taxable,tax=0;for(const [limit,rate] of bands){const part=Math.min(remaining,limit);if(part>0)tax+=part*rate;remaining-=part;if(remaining<=0)break}
 const due=Math.max(0,tax-(Number(settings.withholding)||0));
 return {...classified,settings,salaryExpense,netSalary,netBusiness,netBefore,deductions,taxable,tax,due,refund:Math.max(0,(Number(settings.withholding)||0)-tax),rows};
}
function taxPage(){
 const year=taxYear(),currentYear=Number(bangkokNow().getFullYear());
 const accounts=Array.isArray(db.accounts)?db.accounts:[];
 const accountId=taxAccount();db.taxSelectedAccount=accountId;
 const summary=taxSummary(year,accountId),settings=summary.settings;
 const selectedAccount=accounts.find(a=>String(a.id)===String(accountId));
 const classes=[["review","รอตรวจสอบ"],["40-1","40(1) เงินเดือน"],["40-2","40(2) รับจ้าง / ค่าบริการ"],["40-8","40(8) ธุรกิจ / ค้าขาย"],["42-9","ยกเว้น ม.42(9)"],["exclude","ไม่ใช่เงินได้"]];
 const rows=summary.rows.slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 return `<div class="tax-page"><div class="tax-page-head"><div><h2>วางแผนภาษีเงินได้บุคคลธรรมดา</h2><div class="subline">เลือกบัญชีจากหน้าจัดการบัญชี เพื่อคำนวณแยกตามบัญชี</div></div><div class="tax-filters"><label class="tax-year-field">บัญชี<select data-tax-account>${accounts.map(a=>`<option value="${esc(a.id)}" ${String(a.id)===String(accountId)?"selected":""}>${esc(a.name)}${a.owner?" · "+esc(a.owner):""}</option>`).join("")}</select></label><label class="tax-year-field">ปีภาษี<select data-tax-year><option value="${currentYear}" ${year===currentYear?"selected":""}>${currentYear+543}</option><option value="${currentYear-1}" ${year===currentYear-1?"selected":""}>${currentYear+542}</option></select></label></div></div>
 <div class="tax-owner-hint">บัญชีที่เลือก: <b>${esc(selectedAccount?.name||"ยังไม่มีบัญชี")}</b>${selectedAccount?.owner?" · เจ้าของบัญชี: "+esc(selectedAccount.owner):""} · แสดงเฉพาะรายการรายรับที่ผูกกับบัญชีนี้</div>
 <div class="tax-summary-grid"><div class="tax-total-card"><small>ภาษีประมาณการที่ต้องชำระเพิ่ม</small><strong>${taxMoney(summary.due)}</strong><span>คำนวณจากข้อมูลที่จัดประเภทแล้ว</span></div><div class="tax-stat"><small>รายรับที่จัดประเภทแล้ว</small><b>${taxMoney(summary.salary+summary.business+summary.exempt+summary.exclude)}</b></div><div class="tax-stat"><small>เงินได้สุทธิหลังหักรายการ</small><b>${taxMoney(summary.taxable)}</b></div><div class="tax-stat"><small>ภาษีหัก ณ ที่จ่าย</small><b>${taxMoney(settings.withholding)}</b></div></div>
 <section class="tax-section"><div class="tax-section-heading"><div><h3>1. ตรวจสอบรายได้</h3><p>ดึงรายการรายรับตามปีภาษีจากธุรกรรมที่บันทึกไว้</p></div><span class="tax-count">${rows.length} รายการ</span></div>
 <div class="tax-class-legend"><span class="tax-legend-review">รอตรวจสอบ ${taxMoney(summary.review)}</span><span class="tax-legend-tax">40(1) + 40(2) + 40(8) ${taxMoney(summary.salary+summary.business)}</span><span class="tax-legend-exempt">ยกเว้น ${taxMoney(summary.exempt)}</span></div><div class="tax-classification-guide"><div><b>ค้าขายออนไลน์</b><span>ซื้อสินค้ามาเพื่อขายหรือขายเป็นกิจการ → พิจารณา 40(8)</span></div><div><b>ขายเสื้อผ้ามือสองส่วนตัว</b><span>ของที่ใช้เองและไม่ได้ซื้อมาเพื่อขาย ต้องพิจารณาข้อเท็จจริงก่อนจัดเป็นเงินได้</span></div><div><b>เงินโอน / เงินคืน</b><span>ไม่ถือเป็นรายได้จากการขายโดยอัตโนมัติ ควรตรวจที่มาของเงิน</span></div></div>
 <div class="table-wrap tax-table-wrap"><table class="tax-table"><thead><tr><th>รายการ</th><th>วันที่</th><th>จำนวนเงิน</th><th>ประเภทภาษี</th></tr></thead><tbody>${rows.length?rows.map(t=>`<tr><td>${esc(t.description)}</td><td>${esc(formatDateDisplay(t.date))}</td><td class="amount income">${taxMoney(t.amount)}</td><td><select data-tax-class="${esc(t.id)}">${classes.map(([v,l])=>`<option value="${v}" ${taxClass(t)===v?"selected":""}>${l}</option>`).join("")}</select></td></tr>`).join(""):`<tr><td colspan="4" class="empty">ยังไม่มีรายการรายรับในปีนี้</td></tr>`}</tbody></table></div>
 <p class="tax-note">ระบบไม่สรุปว่าเงินโอนเข้าทุกยอดเป็นรายได้โดยอัตโนมัติ กรุณาจำแนกตามข้อเท็จจริงและเก็บหลักฐานประกอบ</p></section>
 <details class="tax-section tax-settings-section"><summary class="tax-settings-summary"><span><b>2. ค่าใช้จ่ายและค่าลดหย่อน</b><small>ตั้งค่าเฉพาะที่จำเป็น · แตะเพื่อแก้ไข</small></span><span class="tax-settings-indicator">ปรับค่า <i class="tax-settings-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="m6 9 6 6 6-6"/></svg></i></span></summary><div class="tax-input-grid">
 <label>ค่าใช้จ่ายเงินได้ 40(8)<input type="number" min="0" step="1" data-tax-setting="businessExpenses" value="${Number(settings.businessExpenses)||0}"><small>ยอดที่หักได้ตามหลักเกณฑ์</small></label>
 <label>ค่าลดหย่อนส่วนตัว<input type="number" min="0" step="1" data-tax-setting="allowance" value="${Number(settings.allowance??60000)}"><small>ค่าเริ่มต้น 60,000 บาท</small></label>
 <label>ค่าลดหย่อนอื่น ๆ<input type="number" min="0" step="1" data-tax-setting="otherDeductions" value="${Number(settings.otherDeductions)||0}"><small>รวมสิทธิอื่นที่มี</small></label>
 <label>ภาษีหัก ณ ที่จ่าย<input type="number" min="0" step="1" data-tax-setting="withholding" value="${Number(settings.withholding)||0}"><small>ยอดที่ชำระไว้แล้ว</small></label>
 </div></details>
 <section class="tax-section"><div class="tax-section-heading"><div><h3>3. สรุปการคำนวณเบื้องต้น</h3><p>แสดงขั้นตอนเพื่อให้ตรวจสอบที่มาของตัวเลขได้</p></div></div>
 <div class="tax-breakdown"><div><span>เงินได้ 40(1) + 40(2)</span><b>${taxMoney(summary.salary)}</b></div><div><span>หักค่าใช้จ่าย 40(1) (50% ไม่เกิน 100,000 บาท)</span><b>− ${taxMoney(summary.salaryExpense)}</b></div><div><span>เงินได้ 40(8)</span><b>${taxMoney(summary.business)}</b></div><div><span>หักค่าใช้จ่าย 40(8)</span><b>− ${taxMoney(settings.businessExpenses)}</b></div><div><span>หักค่าลดหย่อนรวม</span><b>− ${taxMoney(settings.allowance+settings.otherDeductions)}</b></div><div class="tax-breakdown-total"><span>เงินได้สุทธิประมาณการ</span><b>${taxMoney(summary.taxable)}</b></div><div><span>ภาษีตามอัตราก้าวหน้า</span><b>${taxMoney(summary.tax)}</b></div><div><span>ภาษีหัก ณ ที่จ่าย</span><b>− ${taxMoney(settings.withholding)}</b></div><div class="tax-breakdown-result"><span>${summary.refund>0?"ภาษีที่อาจขอคืน":"ภาษีที่ต้องจ่ายเพิ่ม"}</span><b>${taxMoney(summary.refund||summary.due)}</b></div></div>
 <p class="tax-note">รายได้ 40(1) และ 40(2) ใช้ค่าใช้จ่ายรวม 50% ไม่เกิน 100,000 บาท ส่วน 40(8) ใช้ยอดค่าใช้จ่ายที่กรอกไว้ ตัวเลขเป็นประมาณการ ยังไม่ใช่แบบยื่นภาษี โปรดตรวจสิทธิและหลักเกณฑ์กับกรมสรรพากร</p></section></div>`;
}
function debtCategory(){return (db.categories||[]).find(group=>String(group.id)==="pc2")||null}
function debtChildFor(record){const group=debtCategory();if(!group)return null;if(record?.subcategoryId){const linked=(group.children||[]).find(child=>String(child.id)===String(record.subcategoryId));if(linked)return linked}const matches=(group.children||[]).filter(child=>String(child.name||"").trim().toLowerCase()===String(record?.name||"").trim().toLowerCase());return matches.length===1?matches[0]:null}
function debtTransactionTotals(record,paidIndex=null){const child=debtChildFor(record);const principal=Math.max(0,Number(record?.principal)||0);if(!child)return {principal,paid:0,remaining:principal};const paid=paidIndex?paidIndex.get(String(child.id))||0:(db.transactions||[]).filter(tx=>String(tx.subcategoryId)===String(child.id)&&String(subcategoryInfo(tx.subcategoryId).categoryId)===String(debtCategory()?.id)&&tx.type==="expense").reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);return {principal,paid,remaining:Math.max(0,principal-paid)}}

function calendarDateKey(date){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-")}
function calendarFormMarkup(){
 const events=Array.isArray(db.appointments)?db.appointments:[];
const form=calendarFormOpen?(()=>{const item=events.find(event=>String(event.id)===String(calendarEditingId))||{};return `<div class="calendar-dialog-backdrop" data-calendar-backdrop><form class="calendar-form" data-calendar-form role="dialog" aria-modal="true" aria-label="${calendarEditingId?"แก้ไขนัดหมาย":"เพิ่มนัดหมาย"}"><div class="calendar-form-title"><strong>${calendarEditingId?"แก้ไขนัดหมาย":"เพิ่มนัดหมาย"}</strong><button type="button" class="btn" data-calendar-cancel aria-label="ปิด">×</button></div><label class="field"><span>หัวข้อนัดหมาย</span><input name="title" required maxlength="120" value="${esc(item.title||"")}" placeholder="เช่น นัดประชุม"></label><label class="field"><span>ประเภทนัดหมาย</span><select name="kind"><option value="general" ${item.kind!=="expense"?"selected":""}>นัดหมายทั่วไป</option><option value="expense" ${item.kind==="expense"?"selected":""}>นัดหมายรายจ่าย</option></select></label><label class="field"><span>จำนวนเงิน (บาท) · สำหรับนัดหมายรายจ่าย</span><input name="amount" type="number" min="0" step="0.01" value="${item.kind==="expense"&&Number.isFinite(Number(item.amount))?esc(item.amount):""}" placeholder="ระบุจำนวนเงิน (ถ้ามี)"></label><label class="field calendar-color-field"><span>สีของนัดหมาย</span><div class="calendar-color-options"><label class="calendar-color-option" title="แดง"><input type="radio" name="color" value="#ef4444" ${(item.color||"#3b82f6")==="#ef4444"?"checked":""}><span style="--choice-color:#ef4444" aria-label="แดง"></span></label><label class="calendar-color-option" title="ส้ม"><input type="radio" name="color" value="#f97316" ${(item.color||"#3b82f6")==="#f97316"?"checked":""}><span style="--choice-color:#f97316" aria-label="ส้ม"></span></label><label class="calendar-color-option" title="เหลือง"><input type="radio" name="color" value="#eab308" ${(item.color||"#3b82f6")==="#eab308"?"checked":""}><span style="--choice-color:#eab308" aria-label="เหลือง"></span></label><label class="calendar-color-option" title="เขียว"><input type="radio" name="color" value="#22c55e" ${(item.color||"#3b82f6")==="#22c55e"?"checked":""}><span style="--choice-color:#22c55e" aria-label="เขียว"></span></label><label class="calendar-color-option" title="น้ำเงิน"><input type="radio" name="color" value="#3b82f6" ${(item.color||"#3b82f6")==="#3b82f6"?"checked":""}><span style="--choice-color:#3b82f6" aria-label="น้ำเงิน"></span></label><label class="calendar-color-option" title="ม่วง"><input type="radio" name="color" value="#a855f7" ${(item.color||"#3b82f6")==="#a855f7"?"checked":""}><span style="--choice-color:#a855f7" aria-label="ม่วง"></span></label></div><small class="calendar-color-hint">เลือกได้ 6 สีตามลำดับสีรุ้ง</small></label><div class="calendar-form-row"><label class="field"><span>วันที่</span><input name="dateDisplay" type="text" inputmode="numeric" autocomplete="off" maxlength="10" pattern="\\d{2}/\\d{2}/\\d{4}" placeholder="วว/ดด/ปปปป" aria-label="วันที่ วัน/เดือน/ปี" required value="${esc((item.date||calendarSelectedDate).split("-").reverse().join("/"))}"></label><label class="field"><span>เวลา</span><input name="time" type="time" value="${esc(item.time||"")}"></label></div><label class="field"><span>สถานที่</span><input name="location" maxlength="160" value="${esc(item.location||"")}" placeholder="ระบุสถานที่ (ถ้ามี)"></label><label class="field"><span>รายละเอียดเพิ่มเติม</span><textarea name="notes" rows="3" maxlength="1000" placeholder="รายละเอียดหรือสิ่งที่ต้องเตรียม">${esc(item.notes||"")}</textarea></label><div class="calendar-form-actions">${calendarEditingId?`<button type="button" class="btn calendar-cancel-action" data-calendar-toggle-cancel="${esc(item.id)}">${item.cancelled?"คืนสถานะนัดหมาย":"ยกเลิกนัดหมาย"}</button>`:""}<button type="button" class="btn" data-calendar-cancel>ปิด</button><button type="submit" class="btn primary">บันทึกนัดหมาย</button></div></form></div>`})():"";
 return form;
}
function calendarPage(){
 const year=calendarViewDate.getFullYear(),month=calendarViewDate.getMonth(),first=new Date(year,month,1),start=new Date(year,month,1-first.getDay()),today=calendarDateKey(bangkokNow()),events=Array.isArray(db.appointments)?db.appointments:[],locale=dateLocale();
 const monthLabel=new Intl.DateTimeFormat(locale,{month:"long",year:"numeric"}).format(first);
 const weekdays=Array.from({length:7},(_,i)=>new Intl.DateTimeFormat(locale,{weekday:"short"}).format(new Date(2024,0,7+i)));
 const holidays=new Set(Array.isArray(db.calendarHolidays)?db.calendarHolidays:[]);const eventsByDate=new Map();for(const event of events){const key=String(event.date||"");if(!eventsByDate.has(key))eventsByDate.set(key,[]);eventsByDate.get(key).push(event)}for(const dayEvents of eventsByDate.values())dayEvents.sort((a,b)=>String(a.time||"").localeCompare(String(b.time||"")));const cells=Array.from({length:42},(_,i)=>{const date=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i),key=calendarDateKey(date),dayEvents=eventsByDate.get(key)||[];return `<button type="button" class="calendar-day ${date.getMonth()!==month?"is-outside":""} ${key===today?"is-today":""} ${key===calendarSelectedDate?"is-selected":""} ${holidays.has(key)?"is-holiday":""}" data-calendar-day="${key}"><span class="calendar-day-top"><span>${date.getDate()}</span><span class="calendar-day-mini-menu"><span class="calendar-day-mini-menu-trigger" role="button" tabindex="0" aria-label="เมนูจัดการวันนี้" aria-expanded="false" data-calendar-day-menu-toggle><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></span><span class="calendar-day-mini-menu-pop" role="menu" hidden><span role="menuitem" tabindex="0" data-calendar-copy-day="${key}" aria-label="คัดลอกนัดหมาย" title="คัดลอกนัดหมาย"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3"/></svg></span><span role="menuitem" tabindex="0" data-calendar-paste-day="${key}" aria-label="วางนัดหมาย" title="วางนัดหมาย"><svg class="calendar-paste-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11V5c0-1.103-.897-2-2-2h-3a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1H4c-1.103 0-2 .897-2 2v13c0 1.103.897 2 2 2h7c0 1.103.897 2 2 2h7c1.103 0 2-.897 2-2v-7c0-1.103-.897-2-2-2zm-9 2v5H4V5h3v2h8V5h3v6h-5c-1.103 0-2 .897-2 2zm2 7v-7h7l.001 7H13z"/></svg></span><span role="menuitem" tabindex="0" data-calendar-toggle-holiday="${key}" aria-label="${holidays.has(key)?"ยกเลิกวันหยุด":"กำหนดเป็นวันหยุด"}" title="${holidays.has(key)?"ยกเลิกวันหยุด":"กำหนดเป็นวันหยุด"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42"/><circle cx="12" cy="12" r="4"/></svg></span><span role="menuitem" tabindex="0" class="calendar-day-clear-action" data-calendar-clear-day="${key}" aria-label="ล้างนัดหมายวันนี้" title="ล้างนัดหมายวันนี้"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"/></svg></span></span></span></span>${dayEvents.slice(0,3).map((event,eventIndex)=>`<span class="calendar-day-event ${event.cancelled?"is-cancelled":""} ${event.completed?"is-completed":""}" style="--event-color:${esc(/^#[0-9a-fA-F]{6}$/.test(event.color||"")?event.color:"#38bdf8")}"><span class="calendar-day-event-head"><span class="calendar-day-event-check" role="checkbox" aria-checked="${event.completed===true}" aria-label="ทำ${esc(event.title||"นัดหมาย")}เสร็จแล้ว" tabindex="0" data-calendar-complete="${esc(event.id)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3.2 3.2L13 4.5"/></svg></span><span class="calendar-day-event-number">${eventIndex+1}.</span><span class="calendar-day-event-content"><small>${event.cancelled?"ยกเลิก · ":""}${esc(event.time||"")}${event.kind==="expense"?" · รายจ่าย"+(Number.isFinite(Number(event.amount))&&event.amount!==""?" ฿"+Number(event.amount).toLocaleString("th-TH",{minimumFractionDigits:2,maximumFractionDigits:2}):""):""}</small><b>${esc(event.title||"นัดหมาย")}</b></span><span class="calendar-day-event-menu"><span class="calendar-day-event-menu-trigger" role="button" tabindex="0" aria-label="เมนูนัดหมาย" data-calendar-menu-toggle><svg class="calendar-menu-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor"><path d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></span><span class="calendar-day-event-menu-pop" role="menu" hidden><span role="menuitem" tabindex="0" data-calendar-edit="${esc(event.id)}">แก้ไข</span><span role="menuitem" tabindex="0" class="calendar-cancel-action" data-calendar-toggle-cancel="${esc(event.id)}">${event.cancelled?"คืนสถานะ":"ยกเลิกนัดหมาย"}</span><span role="menuitem" tabindex="0" class="calendar-delete" data-calendar-delete="${esc(event.id)}">ลบนัดหมาย</span></span></span></span></span>`).join("")}${dayEvents.length>3?`<i aria-label="${dayEvents.length} นัดหมาย">+${dayEvents.length-3}</i>`:""}</button>`});
 const selectedDayCell=cells.find(cell=>cell.includes(`data-calendar-day="${calendarSelectedDate}"`))||cells[0];
 const cellsMarkup=cells.join("");
 const selectedParts=calendarSelectedDate.split("-").map(Number),selectedDay=new Date(selectedParts[0],selectedParts[1]-1,selectedParts[2]),selectedLabel=new Intl.DateTimeFormat(locale,{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(selectedDay);
 const pickerYear=calendarPickerViewDate.getFullYear(),pickerMonth=calendarPickerViewDate.getMonth(),pickerFirst=new Date(pickerYear,pickerMonth,1).getDay(),pickerDays=new Date(pickerYear,pickerMonth+1,0).getDate(),pickerToday=calendarDateKey(bangkokNow()),eventDates=new Set((db.appointments||[]).map(item=>String(item.date||"")));
 const pickerCells=Array.from({length:pickerFirst},()=>'<span class="calendar-picker-empty"></span>');
 for(let day=1;day<=pickerDays;day++){const key=calendarDateKey(new Date(pickerYear,pickerMonth,day)),hasEvents=eventDates.has(key),classes=["calendar-picker-day",key===calendarSelectedDate?"is-selected":"",key===pickerToday?"is-today":"",hasEvents?"has-events":""].filter(Boolean).join(" ");pickerCells.push(`<button type="button" class="${classes}" data-calendar-picker-day="${key}" aria-label="${day}${hasEvents?" มีนัดหมาย":""}"><span>${day}</span>${hasEvents?'<i aria-hidden="true"></i>':""}</button>`);}
 const pickerTitle=new Intl.DateTimeFormat(locale,{month:"long",year:"numeric"}).format(calendarPickerViewDate);
 const mobileDayView=`<div class="calendar-mobile-day-view"><header class="calendar-mobile-day-head"><button type="button" class="calendar-day-nav" data-calendar-day-prev aria-label="วันก่อนหน้า"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><div class="calendar-mobile-date calendar-date-picker"><button type="button" class="picker-trigger" data-calendar-picker-toggle aria-expanded="${calendarPickerOpen}"><span>${esc(selectedLabel)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg></button><div class="picker-popover calendar-picker-popover" data-calendar-picker-panel ${calendarPickerOpen?"":"hidden"}><div class="calendar-picker-head"><button type="button" data-calendar-picker-month="-1" aria-label="เดือนก่อนหน้า">‹</button><strong>${esc(pickerTitle)}</strong><button type="button" data-calendar-picker-month="1" aria-label="เดือนถัดไป">›</button></div><div class="calendar-picker-grid calendar-picker-weekdays">${weekdays.map(day=>`<span>${esc(day)}</span>`).join("")}</div><div class="calendar-picker-grid calendar-picker-days">${pickerCells.join("")}</div><button type="button" class="calendar-picker-today" data-calendar-picker-today>วันนี้</button><div class="calendar-picker-legend"><i></i><span>มีนัดหมาย</span></div></div></div><button type="button" class="calendar-day-nav" data-calendar-day-next aria-label="วันถัดไป"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button><button type="button" class="btn calendar-today" data-calendar-today>วันนี้</button></header>${selectedDayCell}</div>`;
 const form=calendarFormMarkup();
const copyForm=calendarCopyOpen?`<div class="calendar-dialog-backdrop" data-calendar-copy-backdrop><form class="calendar-form calendar-copy-form" data-calendar-copy-form role="dialog" aria-modal="true" aria-label="คัดลอกนัดหมายทั้งวัน"><div class="calendar-form-title"><strong>คัดลอกนัดหมายทั้งวัน</strong><button type="button" class="btn" data-calendar-copy-cancel aria-label="ปิด">×</button></div><label class="field"><span>วันที่ต้นทาง</span><input type="date" value="${esc(calendarCopySourceDate)}" disabled></label><label class="field"><span>วันที่ปลายทาง</span><input type="date" name="targetDate" min="1000-01-01" required value="${esc(calendarCopySourceDate)}"></label><div class="calendar-form-actions"><button type="button" class="btn" data-calendar-copy-cancel>ยกเลิก</button><button type="submit" class="btn primary">คัดลอกนัดหมาย</button></div></form></div>`:"";
  return `<div class="calendar-page"><div class="calendar-toolbar"><div><h2>ปฏิทินนัดหมาย</h2><p class="subline">จัดการกำหนดการและนัดหมายของคุณ</p></div><button type="button" class="btn primary" data-calendar-add>＋ เพิ่มนัดหมาย</button></div><section class="calendar-panel"><div class="calendar-month-view"><header class="calendar-month-head"><button type="button" class="btn" data-calendar-prev aria-label="เดือนก่อนหน้า">‹</button><strong>${esc(monthLabel)}</strong><button type="button" class="btn" data-calendar-next aria-label="เดือนถัดไป">›</button><button type="button" class="btn calendar-today" data-calendar-today>วันนี้</button></header><div class="calendar-grid calendar-weekdays">${weekdays.map(day=>`<span>${esc(day)}</span>`).join("")}</div><div class="calendar-grid calendar-days">${cellsMarkup}</div></div>${mobileDayView}</section>${form}${copyForm}</div>`;
}
function drawCalendarWindow(){const win=$("#windows [data-window='calendar']"),body=win?.querySelector(".window-body");if(!win||!body)return;win.querySelectorAll(".calendar-dialog-backdrop").forEach(backdrop=>backdrop.remove());body.innerHTML=calendarPage();applyLanguage(body);body.querySelectorAll(".calendar-dialog-backdrop").forEach(backdrop=>win.append(backdrop));}
function drawCalendarFormOnly(){const win=$("#windows [data-window='calendar']");if(!win||!calendarFormOpen)return;win.querySelectorAll(".calendar-dialog-backdrop").forEach(backdrop=>backdrop.remove());const template=document.createElement("template");template.innerHTML=calendarFormMarkup();const backdrop=template.content.firstElementChild;if(!backdrop)return;win.append(backdrop);applyLanguage(backdrop);}
function financialOverviewPage(){
 const year=financialYear();
 const accountRows=(db.accounts||[]).filter(account=>!isUsdAccount(account)&&account.scope!=="stocks").map(account=>({...account,balance:accountBalance(account.id)}));
 const assets=accountRows.reduce((sum,account)=>sum+(account.type==="บัตร"?0:Math.max(0,account.balance)),0);
 const accountLiabilities=accountRows.reduce((sum,account)=>sum+Math.max(0,-account.balance),0);
 const debtRows=(db.debts||[]).map(debt=>({...debt,...debtTransactionTotals(debt)}));
 const debtLiabilities=debtRows.reduce((sum,debt)=>sum+debt.remaining,0);
 const liabilities=accountLiabilities+debtLiabilities;
 const netWorth=assets-liabilities;
 const income=total("income",null,year),expenses=total("expense",null,year),netCash=income-expenses;
 const savingRate=income>0?netCash/income*100:0;
 const monthly=Array.from({length:12},(_,index)=>{
  const month=String(index+1).padStart(2,"0");
  const rows=(db.transactions||[]).filter(tx=>tx.currency!=="USD"&&!tx.stockTradeId&&tx.type!=="transfer"&&String(tx.date||"").slice(0,4)===String(year)&&String(tx.date||"").slice(5,7)===month);
  return {month,income:rows.filter(tx=>tx.type==="income"&&!isCreditCardAccount(tx.accountId)).reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0),expense:rows.filter(tx=>tx.type==="expense"&&!isCreditCardTransaction(tx)).reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0)};
 });
 const chartMax=Math.max(1,...monthly.flatMap(item=>[item.income,item.expense]));
 const monthLabels=uiLanguage==="en"?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]:["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
 const recent=(db.transactions||[]).filter(tx=>tx.currency!=="USD"&&!tx.stockTradeId&&tx.type!=="transfer"&&!isCreditCardTransaction(tx)&&String(tx.date||"").slice(0,4)===String(year)).slice().sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||String(b.time||"").localeCompare(String(a.time||""))).slice(0,5);
 const isExcludedDailyCashflow=tx=>{
  if(!tx||tx.currency==="USD"||tx.stockTradeId||tx.type==="transfer"||isCreditCardTransaction(tx))return true;
  const category=subcategoryInfo(tx.subcategoryId,tx);
  const labels=[tx.type,tx.kind,tx.method,tx.description,tx.name,tx.title,tx.note,tx.categoryName,tx.subcategoryName,category?.group,category?.child].filter(Boolean).join(" ").toLocaleLowerCase();
  if(/เงินเดือน|salary|payroll|โอน|transfer|ถอน|cash withdrawal|withdrawal|\bwithdraw\b/.test(labels))return true;
  return tx.type==="income"&&["40-1","40-2"].includes(taxClass(tx));
 };
 const now=bangkokNow(),todayKey=calendarDateKey(now),monthKey=todayKey.slice(0,7),elapsedDays=now.getDate();
 const monthRows=(db.transactions||[]).filter(tx=>!isExcludedDailyCashflow(tx)&&(tx.type==="income"||tx.type==="expense")&&String(tx.date||"").slice(0,7)===monthKey);
 const dayTotals=new Map();
 monthRows.forEach(tx=>{const key=String(tx.date||"");if(!/^\d{4}-\d{2}-\d{2}$/.test(key))return;const item=dayTotals.get(key)||{income:0,expense:0};item[tx.type]+=Math.abs(Number(tx.amount)||0);dayTotals.set(key,item)});
 const monthIncome=monthRows.filter(tx=>tx.type==="income").reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);
 const monthExpense=monthRows.filter(tx=>tx.type==="expense").reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);
 const incomeDays=[...dayTotals.values()].filter(item=>item.income>0).length;
 const expenseDays=[...dayTotals.values()].filter(item=>item.expense>0).length;
 const highestIncome=[...dayTotals.entries()].filter(([,v])=>v.income>0).sort((a,b)=>b[1].income-a[1].income)[0];
 const highestExpense=[...dayTotals.entries()].filter(([,v])=>v.expense>0).sort((a,b)=>b[1].expense-a[1].expense)[0];
 const displayDay=key=>{if(!key)return "—";const [y,m,d]=key.split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString(dateLocale(),{day:"numeric",month:"short"})};
 const selectedDate=overviewSelectedDate&&overviewSelectedDate<=todayKey?overviewSelectedDate:todayKey;
 overviewSelectedDate=selectedDate;
 const selectedRows=(db.transactions||[]).filter(tx=>!isExcludedDailyCashflow(tx)&&String(tx.date||"")===selectedDate&&(tx.type==="income"||tx.type==="expense"));
 const dayIncome=selectedRows.filter(tx=>tx.type==="income").reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);
 const dayExpense=selectedRows.filter(tx=>tx.type==="expense").reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);
 const [selectedYear,selectedMonth,selectedDay]=selectedDate.split("-").map(Number);
 const selectedDateLabel=new Date(selectedYear,selectedMonth-1,selectedDay).toLocaleDateString(dateLocale(),{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 return `<div class="financial-overview-heading"><div><h2>ภาพรวมการเงิน</h2><div class="subline">สรุปสินทรัพย์ หนี้สิน และผลการเงินจากข้อมูลที่บันทึกไว้</div></div><div class="dashboard-year-toolbar">${financialYearSelect()}</div></div>
  <div class="metric-grid financial-overview-metrics">${metric("สินทรัพย์ในบัญชี",money(assets),"positive","wallet")}${metric("หนี้สินรวม",money(liabilities),"negative","hand-coins")}${metric("มูลค่าสุทธิ",money(netWorth),netWorth>=0?"positive":"negative","chart")}</div>
 <section class="financial-overview-section daily-finance-panel">
  <div class="section-title"><div><h3>สรุปรายวัน</h3><small class="financial-panel-caption">สถิติและยอดรวมของเดือนปัจจุบัน</small></div><span class="daily-finance-month">${now.toLocaleDateString(dateLocale(),{month:"long",year:"numeric"})}</span></div>
  <div class="daily-finance-month-totals">
   <div><small>รายรับสะสมเดือนนี้</small><b class="positive">${money(monthIncome)}</b></div>
   <div><small>รายจ่ายสะสมเดือนนี้</small><b class="negative">${money(monthExpense)}</b></div>
   <div><small>ยอดสุทธิเดือนนี้</small><b class="${monthIncome-monthExpense>=0?"positive":"negative"}">${money(monthIncome-monthExpense)}</b></div>
  </div>
  <div class="daily-finance-insights">
   <article><small>วันที่รายรับสูงสุด</small><strong>${displayDay(highestIncome?.[0])}</strong><b class="positive">${highestIncome?money(highestIncome[1].income):"—"}</b></article>
   <article><small>วันที่รายจ่ายสูงสุด</small><strong>${displayDay(highestExpense?.[0])}</strong><b class="negative">${highestExpense?money(highestExpense[1].expense):"—"}</b></article>
   <article><small>รายรับเฉลี่ย / วันที่มีรายการ</small><strong class="positive">${money(incomeDays?monthIncome/incomeDays:0)}</strong><span>นับ ${incomeDays} วัน</span></article>
   <article><small>รายจ่ายเฉลี่ย / วันที่มีรายการ</small><strong class="negative">${money(expenseDays?monthExpense/expenseDays:0)}</strong><span>นับ ${expenseDays} วัน</span></article>
  </div>
  <div class="daily-finance-detail">
   <div class="daily-finance-datebar">
    <button type="button" class="btn" data-overview-day-prev aria-label="วันก่อนหน้า">‹</button>
    <div><strong>${selectedDateLabel}</strong><small>เลือกดูข้อมูลทีละวัน</small></div>
    <button type="button" class="btn" data-overview-day-next aria-label="วันถัดไป" ${selectedDate>=todayKey?"disabled":""}>›</button>
    <button type="button" class="btn daily-finance-today" data-overview-day-today ${selectedDate===todayKey?"disabled":""}>วันนี้</button>
   </div>
   <div class="daily-finance-day-totals">
    <div><small>รายรับวันนี้</small><b class="positive">${money(dayIncome)}</b></div>
    <div><small>รายจ่ายวันนี้</small><b class="negative">${money(dayExpense)}</b></div>
    <div><small>ยอดสุทธิวันนี้</small><b class="${dayIncome-dayExpense>=0?"positive":"negative"}">${money(dayIncome-dayExpense)}</b></div>
   </div>
  </div>
 </section>
 <div class="financial-overview-columns"><section class="financial-overview-panel financial-overview-cashflow"><div class="section-title"><div><h3>กระแสเงินสด · ปี ${year}</h3><small class="financial-panel-caption">เปรียบเทียบรายรับและรายจ่ายรายเดือน</small></div><button class="btn" data-open="cashflow">ดูรายละเอียด</button></div><div class="financial-overview-flow"><div><small>รายรับ</small><b class="positive">${money(income)}</b></div><div><small>รายจ่าย</small><b class="negative">${money(expenses)}</b></div><div><small>เงินเหลือ</small><b class="${netCash>=0?"positive":"negative"}">${money(netCash)}</b></div></div><div class="financial-month-chart" role="img" aria-label="กราฟเปรียบเทียบรายรับและรายจ่ายรายเดือน">${monthly.map((item,index)=>`<div class="financial-month-column" title="${monthLabels[index]} · รายรับ ${money(item.income)} · รายจ่าย ${money(item.expense)}"><div class="financial-month-bars"><i class="income" style="height:${Math.max(item.income?3:0,item.income/chartMax*100)}%"></i><i class="expense" style="height:${Math.max(item.expense?3:0,item.expense/chartMax*100)}%"></i></div><small>${monthLabels[index]}</small></div>`).join("")}</div><div class="financial-chart-legend"><span><i class="income"></i>รายรับ</span><span><i class="expense"></i>รายจ่าย</span></div><div class="financial-saving-rate"><div><span>อัตราเงินเหลือจากรายรับ</span><b>${savingRate.toFixed(1)}%</b></div><div class="bar"><i style="width:${Math.max(0,Math.min(100,savingRate))}%"></i></div></div></section>
 <section class="financial-overview-panel financial-overview-debts"><div class="section-title"><div><h3>สรุปหนี้สิน</h3><small class="financial-panel-caption">ภาระหนี้และยอดติดลบในบัญชี</small></div><button class="btn" data-open="debts">จัดการหนี้</button></div><div class="financial-debt-total"><small>ภาระหนี้รวม</small><strong class="negative">${money(liabilities)}</strong></div><div class="financial-debt-breakdown"><div><span>ยอดหนี้ตามรายการ</span><b class="negative">${money(debtLiabilities)}</b></div><div><span>ยอดติดลบในบัญชี</span><b class="negative">${money(accountLiabilities)}</b></div></div><div class="financial-debt-footnote"><span class="financial-status-dot"></span>คำนวณจากข้อมูลหนี้และยอดคงเหลือในบัญชี</div></section></div>
 <section class="financial-overview-section"><div class="section-title"><div><h3>บัญชีและสินทรัพย์สภาพคล่อง</h3><small class="financial-panel-caption">ยอดคงเหลือของบัญชีเงินบาท</small></div><button class="btn" data-open="accounts">จัดการบัญชี</button></div>
 <div class="financial-account-list">${accountRows.length?accountRows.map(account=>`<div class="account-row"><span>${esc(account.name)} <small class="muted">${translateText(account.scope==="business"?"ธุรกิจ":"ส่วนตัว")}</small></span><b class="${account.balance>=0?"account-balance-positive":"account-balance-negative"}">${money(account.balance)}</b></div>`).join(""):`<div class="empty">ยังไม่มีบัญชีเงินบาท</div>`}</div></section>
 <section class="financial-overview-section financial-recent-section"><div class="section-title"><div><h3>ความเคลื่อนไหวล่าสุด</h3><small class="financial-panel-caption">รายการล่าสุดของปีที่เลือก</small></div><button class="btn" data-open="transactions">ดูทั้งหมด</button></div>${recent.length?`<div class="financial-recent-list">${recent.map(tx=>{const category=subcategoryInfo(tx.subcategoryId,tx);return `<div class="financial-recent-item"><span class="financial-recent-marker ${tx.type}"></span><div class="financial-recent-copy"><strong>${esc(tx.description||category.child||"รายการ")}</strong><small>${esc(formatDateDisplay(tx.date))} · ${esc(category.child||"ไม่ระบุหมวดหมู่")}</small></div><b class="${tx.type==="income"?"positive":"negative"}">${tx.type==="income"?"+":"−"}${money(Math.abs(Number(tx.amount)||0))}</b></div>`}).join("")}</div>`:`<div class="empty">ยังไม่มีรายการในปีนี้</div>`}</section>
 <p class="financial-note muted">ยังไม่รวมพอร์ตหุ้นและบัญชี USD ในมูลค่าสุทธิ เนื่องจากยังไม่มีอัตราแลกเปลี่ยนกลางสำหรับแปลงเป็นเงินบาท</p>`;
}
function cashFlowPage(){
 const year=financialYear();
 const months=Array.from({length:12},(_,index)=>{
  const key=String(index+1).padStart(2,"0");
  const rows=(db.transactions||[]).filter(tx=>tx.currency!=="USD"&&!tx.stockTradeId&&String(tx.date||"").slice(0,4)===String(year)&&String(tx.date||"").slice(5,7)===key&&tx.type!=="transfer");
  const income=rows.filter(tx=>tx.type==="income"&&!isCreditCardAccount(tx.accountId)).reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);
  const expense=rows.filter(tx=>tx.type==="expense").reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);
  return {index,key,income,expense,net:income-expense,rows:rows.length};
 });
 const income=months.reduce((sum,item)=>sum+item.income,0),expenses=months.reduce((sum,item)=>sum+item.expense,0),max=Math.max(1,...months.flatMap(item=>[item.income,item.expense]));
 const categoryMap=new Map();
 (db.transactions||[]).forEach(tx=>{
  if(tx.type!=="expense"||tx.currency==="USD"||tx.stockTradeId||isCreditCardTransaction(tx)||String(tx.date||"").slice(0,4)!==String(year))return;
  const info=subcategoryInfo(tx.subcategoryId,tx),key=String(tx.categoryId||info.categoryId||"unknown");
  const item=categoryMap.get(key)||{name:info.group,color:info.color,total:0,count:0};
  item.total+=Math.abs(Number(tx.amount)||0);item.count++;categoryMap.set(key,item);
 });
 const categories=[...categoryMap.values()].sort((a,b)=>b.total-a.total).slice(0,8),categoryMax=Math.max(1,...categories.map(item=>item.total));
 const monthName=index=>new Intl.DateTimeFormat(dateLocale(),{month:"short"}).format(new Date(Number(year),index,1));
 return `<h2>กระแสเงินสด</h2><div class="subline">ติดตามรายรับ รายจ่าย และเงินเหลือรายเดือน โดยไม่นับรายการโอนเงิน</div><div class="dashboard-year-toolbar">${financialYearSelect()}</div>
 <div class="metric-grid">${metric("รายรับรวม",money(income),"positive","trending-up")}${metric("รายจ่ายรวม",money(expenses),"negative","trending-down")}${metric("กระแสเงินสดสุทธิ",money(income-expenses),income>=expenses?"positive":"negative","chart")}</div>
 <section class="cashflow-section"><div class="section-title"><h3>เปรียบเทียบรายเดือน</h3><small class="muted">ปี ${year}</small></div><div class="cashflow-month-list">${months.map(item=>`<div class="cashflow-month-row"><div class="cashflow-month-label">${monthName(item.index)}</div><div class="cashflow-bars"><div class="cashflow-bar-line"><span>รับ</span><div class="cashflow-track"><i class="cashflow-income-bar" style="width:${item.income/max*100}%"></i></div><b>${money(item.income)}</b></div><div class="cashflow-bar-line"><span>จ่าย</span><div class="cashflow-track"><i class="cashflow-expense-bar" style="width:${item.expense/max*100}%"></i></div><b>${money(item.expense)}</b></div></div><strong class="cashflow-net ${item.net>=0?"positive":"negative"}">${money(item.net)}</strong></div>`).join("")}</div></section>
 <section class="cashflow-section"><div class="section-title"><h3>รายจ่ายแยกตามหมวดหมู่</h3><small class="muted">สูงสุด 8 หมวด</small></div>${categories.length?categories.map(item=>`<div class="cashflow-category-row"><div class="cashflow-category-name"><i style="background:${esc(item.color)}"></i><span>${esc(item.name)}</span><b>${money(item.total)}</b></div><div class="cashflow-track"><i style="width:${item.total/categoryMax*100}%;background:${esc(item.color)}"></i></div></div>`).join(""):`<div class="empty">ยังไม่มีรายจ่ายในปีนี้</div>`}</section>`;
}
function financialGoalsPage(){
 const goals=Array.isArray(db.financialGoals)?db.financialGoals:[];
 const typeLabels={savings:"เงินออม",home:"บ้าน",car:"รถ",retirement:"เกษียณ",travel:"ท่องเที่ยว",other:"อื่น ๆ"};
 const totalTarget=goals.reduce((sum,item)=>sum+Math.max(0,Number(item.targetAmount)||0),0);
 const totalSaved=goals.reduce((sum,item)=>sum+Math.max(0,Number(item.currentAmount)||0),0);
 const dateLabel=value=>{if(!value)return "ไม่กำหนดวันที่";const [y,m,d]=String(value).split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString(dateLocale(),{day:"2-digit",month:"short",year:"numeric"})};
 return `<h2>เป้าหมายการเงิน</h2><div class="subline">วางแผนเป้าหมายและติดตามความคืบหน้าการออมของคุณ</div>
 <div class="metric-grid financial-goal-summary">${metric("เป้าหมายทั้งหมด",String(goals.length)+" รายการ","","piggy-bank")}${metric("ยอดเงินเป้าหมาย",money(totalTarget),"","wallet")}${metric("สะสมแล้ว",money(totalSaved),"positive","wallet")}</div>
 <section class="financial-goal-form-panel"><div class="section-title"><h3>เป้าหมายของฉัน</h3><button type="button" class="btn primary" data-workspace-dialog-open="[data-goal-form]" data-dialog-title="เพิ่มเป้าหมาย">＋ เพิ่มเป้าหมาย</button></div><form class="financial-goal-form" data-goal-form hidden>
 <label><span>ชื่อเป้าหมาย</span><input name="name" maxlength="100" required placeholder="เช่น เงินดาวน์บ้าน"></label>
 <label><span>ประเภทเป้าหมาย</span><select name="type"><option value="savings">เงินออม</option><option value="home">บ้าน</option><option value="car">รถ</option><option value="retirement">เกษียณ</option><option value="travel">ท่องเที่ยว</option><option value="other">อื่น ๆ</option></select></label>
 <label><span>เงินเป้าหมาย (บาท)</span><input name="targetAmount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
 <label><span>สะสมแล้ว (บาท)</span><input name="currentAmount" type="number" min="0" step="0.01" value="0"></label>
 <label><span>วันที่ต้องการ</span><input name="targetDate" type="date"></label>
 <button class="btn primary" type="submit">เพิ่มเป้าหมาย</button></form></section>
 <section class="financial-goal-list-section"><div class="section-title"><h3>เป้าหมายของฉัน</h3><span class="muted">${goals.length} รายการ</span></div>
 ${goals.length?goals.map(goal=>{const target=Math.max(0,Number(goal.targetAmount)||0),saved=Math.max(0,Number(goal.currentAmount)||0),rate=target>0?Math.min(100,saved/target*100):0;return `<article class="financial-goal-card" data-goal-card="${esc(goal.id)}"><div class="financial-goal-card-head"><div><span class="financial-goal-type">${esc(typeLabels[goal.type]||typeLabels.other)}</span><h4>${esc(goal.name||"เป้าหมาย")}</h4></div><button type="button" class="financial-goal-delete" data-goal-delete="${esc(goal.id)}" aria-label="ลบเป้าหมาย">×</button></div><div class="financial-goal-values"><strong>${money(saved)}</strong><span> / ${money(target)}</span><b>${rate.toFixed(1)}%</b></div><div class="financial-goal-progress"><i style="width:${rate}%"></i></div><div class="financial-goal-card-foot"><span>${goal.targetDate?"วันที่ต้องการ: "+esc(dateLabel(goal.targetDate)):"ไม่กำหนดวันที่"}</span><span>เหลืออีก ${money(Math.max(0,target-saved))}</span></div><form class="financial-goal-update" data-goal-update-form="${esc(goal.id)}"><label><span>อัปเดตยอดสะสม</span><input name="currentAmount" type="number" min="0" step="0.01" value="${saved.toFixed(2)}" required></label><button type="submit" class="btn">บันทึกยอด</button></form></article>`}).join(""):`<div class="empty">ยังไม่มีเป้าหมายการเงิน</div>`}
 </section>`;
}
function debtPlanningPage(){
 const debts=Array.isArray(db.debts)?db.debts:[],plans=Array.isArray(db.debtPlans)?db.debtPlans:[];
 const rows=debts.map(debt=>{const totals=debtTransactionTotals(debt),plan=plans.find(item=>String(item.debtId)===String(debt.id))||{},rate=Math.max(0,Number(plan.annualInterestRate)||0),extra=Math.max(0,Number(plan.monthlyExtra)||0),payment=Math.max(0,Number(debt.payment)||0),monthlyRate=rate/1200;let balance=totals.remaining,months=0,interest=0;
  if(balance>0&&payment+extra>0){while(balance>0.01&&months<1200){const charge=balance*monthlyRate,paid=Math.min(balance+charge,payment+extra);if(paid<=charge)break;interest+=charge;balance=Math.max(0,balance+charge-paid);months++;}}
  return {debt,totals,rate,extra,payment,months,interest,plan};});
 const remaining=rows.reduce((sum,row)=>sum+row.totals.remaining,0),interest=rows.reduce((sum,row)=>sum+row.interest,0);
 return '<h2>วางแผนชำระหนี้</h2><div class="subline">จำลองระยะเวลาปิดหนี้จากยอดคงเหลือ ค่างวด และดอกเบี้ยที่คุณกำหนด โดยไม่แก้ไขรายการหนี้เดิม</div><div class="metric-grid">'+metric("ยอดหนี้คงเหลือ",money(remaining),"negative","hand-coins")+metric("ดอกเบี้ยประมาณการ",money(interest),"","wallet")+metric("จำนวนหนี้",String(debts.length)+" รายการ","")+'</div><section class="debt-plan-list"><h3>แผนชำระรายหนี้</h3>'+(rows.length?rows.map(row=>{const child=debtChildFor(row.debt),name=child?child.name:row.debt.name,finish=row.months?new Date(bangkokNow().getFullYear(),bangkokNow().getMonth()+row.months,1).toLocaleDateString(dateLocale(),{month:"short",year:"numeric"}):"ยังประเมินไม่ได้";return '<article class="debt-plan-card"><div class="debt-plan-head"><div><b>'+esc(name||"หนี้สิน")+'</b><small>ยอดคงเหลือ '+money(row.totals.remaining)+' · ค่างวดเดิม '+money(row.payment)+'/เดือน</small></div><strong>'+(row.months?row.months+" เดือน":"—")+'</strong></div><form class="debt-plan-form" data-debt-plan-form="'+esc(row.debt.id)+'"><label>ดอกเบี้ยต่อปี (%)<input name="annualInterestRate" type="number" min="0" max="100" step="0.01" value="'+row.rate+'"></label><label>จ่ายเพิ่มต่อเดือน (บาท)<input name="monthlyExtra" type="number" min="0" step="0.01" value="'+row.extra+'"></label><button class="btn primary" type="submit">บันทึกแผน</button></form><div class="debt-plan-result"><span>ปิดหนี้ประมาณ</span><b>'+finish+'</b><span>ดอกเบี้ยระหว่างทาง</span><b>'+money(row.interest)+'</b></div>'+(row.payment+row.extra>0?'<p class="muted">ค่างวดรวมต่อเดือน '+money(row.payment+row.extra)+'</p>':'<p class="muted">กรุณากำหนดค่างวดเดิมหรือจ่ายเพิ่มเพื่อคำนวณ</p>')+'</article>';}).join(""):'<div class="empty">ยังไม่มีรายการหนี้ กรุณาเพิ่มหนี้ในหน้า หนี้สิน ก่อน</div>')+'<p class="financial-note muted">เป็นการประมาณแบบลดต้นลดดอกและจ่ายเท่ากันทุกเดือน ไม่รวมค่าธรรมเนียม เงื่อนไขดอกเบี้ยเปลี่ยนแปลง หรือการชำระจริงที่ไม่ตรงกำหนด</p></section>';
}
function emergencyFundPage(){
 const setting=db.emergencyFund&&typeof db.emergencyFund==="object"?db.emergencyFund:{months:6,savedAmount:0,monthlyContribution:0};
 const now=bangkokNow(),start=new Date(now.getFullYear(),now.getMonth()-6,1),end=new Date(now.getFullYear(),now.getMonth(),1),localKey=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
 const expenses=(db.transactions||[]).filter(tx=>tx.type==="expense"&&tx.currency!=="USD"&&!tx.stockTradeId&&!isCreditCardTransaction(tx)&&String(tx.date||"")>=localKey(start)&&String(tx.date||"")<localKey(end)).reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);
 const average=expenses/6,target=average*Math.max(1,Number(setting.months)||6),saved=Math.max(0,Number(setting.savedAmount)||0),contribution=Math.max(0,Number(setting.monthlyContribution)||0),progress=target>0?Math.min(100,saved/target*100):0,remaining=Math.max(0,target-saved),finish=remaining===0?"ครบเป้าหมายแล้ว":contribution>0?Math.ceil(remaining/contribution)+" เดือน":"ยังไม่กำหนดเงินออมต่อเดือน";
 return '<h2>เงินสำรองฉุกเฉิน</h2><div class="subline">ประเมินเงินสำรองจากค่าใช้จ่ายจริงย้อนหลัง 6 เดือนเต็ม และติดตามการสะสมเงินสำรอง</div><div class="metric-grid">'+metric("ค่าใช้จ่ายเฉลี่ย / เดือน",money(average),"","wallet")+metric("เป้าหมายเงินสำรอง",money(target),"","piggy-bank")+metric("เงินที่ยังขาด",money(remaining),remaining>0?"negative":"positive","chart")+'</div><section class="emergency-fund-panel"><h3>ตั้งค่าเงินสำรอง</h3><form class="emergency-fund-form" data-emergency-fund-form><label>ระยะเวลาสำรอง<select name="months"><option value="3" '+(Number(setting.months)===3?"selected":"")+'>3 เดือน</option><option value="6" '+(Number(setting.months)===6?"selected":"")+'>6 เดือน</option><option value="9" '+(Number(setting.months)===9?"selected":"")+'>9 เดือน</option><option value="12" '+(Number(setting.months)===12?"selected":"")+' >12 เดือน</option></select></label><label>เงินสำรองที่มี (บาท)<input name="savedAmount" type="number" min="0" step="0.01" value="'+saved+'"></label><label>ออมเพิ่มต่อเดือน (บาท)<input name="monthlyContribution" type="number" min="0" step="0.01" value="'+contribution+'"></label><button class="btn primary" type="submit">บันทึกข้อมูล</button></form><div class="emergency-fund-progress"><div><span>ความคืบหน้า</span><b>'+progress.toFixed(1)+'%</b></div><div class="financial-goal-progress"><i style="width:'+progress+'%"></i></div><div class="debt-plan-result"><span>เงินสำรองปัจจุบัน</span><b>'+money(saved)+'</b><span>คาดว่าจะครบเป้าใน</span><b>'+finish+'</b></div></div></section><p class="financial-note muted">คำนวณจากรายจ่ายเงินบาท 6 เดือนเต็มก่อนเดือนปัจจุบัน ไม่รวมรายการ USD และธุรกรรมหุ้น ตัวเลขเฉลี่ยอาจเปลี่ยนตามรูปแบบค่าใช้จ่ายของคุณ</p>';
}


function financialPeriodStats(){
 const now=bangkokNow(),start=new Date(now.getFullYear(),now.getMonth()-6,1),end=new Date(now.getFullYear(),now.getMonth(),1),key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
 const rows=(db.transactions||[]).filter(tx=>tx.currency!=="USD"&&!tx.stockTradeId&&tx.type!=="transfer"&&(tx.type==="income"||tx.type==="expense")&&!isCreditCardTransaction(tx)&&String(tx.date||"")>=key(start)&&String(tx.date||"")<key(end));
 const income=rows.filter(tx=>tx.type==="income").reduce((s,t)=>s+Math.abs(Number(t.amount)||0),0),expenses=rows.filter(tx=>tx.type==="expense").reduce((s,t)=>s+Math.abs(Number(t.amount)||0),0);
 return {now,rows,income,expenses,averageIncome:income/6,averageExpenses:expenses/6,averageNet:(income-expenses)/6};
}
function financialForecastPage(){
 const stats=financialPeriodStats(),accounts=(db.accounts||[]).filter(a=>!isUsdAccount(a)&&a.scope!=="stocks"&&a.type!=="บัตร"),opening=accounts.reduce((s,a)=>s+accountBalance(a.id),0),hasData=stats.rows.length>0;
 const months=Array.from({length:12},(_,i)=>{const date=new Date(stats.now.getFullYear(),stats.now.getMonth()+i+1,1);return {date,income:stats.averageIncome,expenses:stats.averageExpenses,net:stats.averageNet,balance:opening+stats.averageNet*(i+1)};}),label=d=>d.toLocaleDateString(dateLocale(),{month:"short",year:"numeric"});
 return '<h2>คาดการณ์การเงิน</h2><div class="subline">จำลองแนวโน้ม 12 เดือนข้างหน้าจากค่าเฉลี่ยรายรับและรายจ่าย 6 เดือนเต็มที่ผ่านมา</div><div class="metric-grid">'+metric("เงินตั้งต้นในบัญชี",money(opening),opening>=0?"positive":"negative","wallet")+metric("รายรับเฉลี่ย / เดือน",money(stats.averageIncome),"positive","trending-up")+metric("รายจ่ายเฉลี่ย / เดือน",money(stats.averageExpenses),"negative","trending-down")+metric("เงินสุทธิเฉลี่ย / เดือน",money(stats.averageNet),stats.averageNet>=0?"positive":"negative","chart")+'</div>'+
 (hasData?'<section class="forecast-panel"><div class="section-title"><h3>ประมาณการ 12 เดือน</h3><span class="muted">ไม่รวม USD / หุ้น / โอนเงิน</span></div><div class="forecast-table-wrap"><table class="forecast-table"><thead><tr><th>เดือน</th><th>รายรับ</th><th>รายจ่าย</th><th>เงินสุทธิ</th><th>ยอดคงเหลือประมาณการ</th></tr></thead><tbody>'+months.map(m=>'<tr><td>'+label(m.date)+'</td><td class="positive">'+money(m.income)+'</td><td class="negative">'+money(m.expenses)+'</td><td class="'+(m.net>=0?"positive":"negative")+'">'+money(m.net)+'</td><td class="'+(m.balance>=0?"positive":"negative")+'">'+money(m.balance)+'</td></tr>').join("")+'</tbody></table></div><div class="forecast-end-balance"><span>ยอดคงเหลือคาดการณ์ปลาย 12 เดือน</span><b class="'+(months[11].balance>=0?"positive":"negative")+'">'+money(months[11].balance)+'</b></div></section>':'<div class="empty forecast-empty">ยังไม่มีธุรกรรมย้อนหลัง 6 เดือนเต็ม จึงยังคำนวณแนวโน้มไม่ได้</div>')+
 '<p class="financial-note muted">สมมติว่ารายรับและรายจ่ายในอนาคตเท่ากับค่าเฉลี่ยของ 6 เดือนเต็มก่อนเดือนปัจจุบันทุกเดือน ไม่ใช่การรับประกันผลลัพธ์ และไม่รวมดอกเบี้ย เงินเฟ้อ หรือรายการที่ยังไม่ได้บันทึก</p>';
}
function financialHealthPage(){
 const stats=financialPeriodStats(),accounts=(db.accounts||[]).filter(a=>!isUsdAccount(a)&&a.scope!=="stocks"),accountTotal=accounts.reduce((s,a)=>s+accountBalance(a.id),0),debts=(db.debts||[]).map(debt=>({debt,totals:debtTransactionTotals(debt)})),debtTotal=debts.reduce((s,x)=>s+x.totals.remaining,0),payments=debts.reduce((s,x)=>s+Math.max(0,Number(x.debt.payment)||0),0);
 const reserve=Math.max(0,Number(db.emergencyFund?.savedAmount)||0),reserveMonths=stats.averageExpenses>0?reserve/stats.averageExpenses:0,assetTotal=(db.assets||[]).reduce((s,x)=>s+Math.max(0,Number(x.currentValue)||0),0),netWorth=accountTotal+assetTotal-debtTotal;
 const savingsRate=stats.averageIncome>0?(stats.averageIncome-stats.averageExpenses)/stats.averageIncome*100:null,debtRatio=stats.averageIncome>0?payments/stats.averageIncome*100:null;
 const savingsScore=savingsRate===null?0:savingsRate>=20?30:savingsRate>=10?24:savingsRate>=0?18:5,reserveScore=reserveMonths>=6?30:reserveMonths>=3?24:reserveMonths>=1?15:reserveMonths>0?8:0,debtScore=debtRatio===null?0:debtRatio<=20?25:debtRatio<=35?18:debtRatio<=50?10:3,netScore=netWorth>0?15:netWorth===0?8:0,score=savingsScore+reserveScore+debtScore+netScore;
 const rows=[{name:"อัตราเงินเหลือจากรายรับ",value:savingsRate===null?"ไม่มีข้อมูล":savingsRate.toFixed(1)+"%",detail:"เป้าหมายอ้างอิง 20% ขึ้นไป",score:savingsScore,max:30},{name:"เงินสำรองฉุกเฉิน",value:reserveMonths.toFixed(1)+" เดือน",detail:"อิงค่าใช้จ่ายเฉลี่ยย้อนหลัง 6 เดือน",score:reserveScore,max:30},{name:"ภาระผ่อนหนี้ต่อรายรับ",value:debtRatio===null?"ไม่มีข้อมูล":debtRatio.toFixed(1)+"%",detail:"ค่างวดหนี้รวมเทียบรายรับเฉลี่ย",score:debtScore,max:25},{name:"มูลค่าสุทธิ",value:money(netWorth),detail:"ยอดบัญชี + สินทรัพย์ - หนี้คงเหลือ",score:netScore,max:15}],enough=stats.rows.length>0||accounts.length>0||debts.length>0||(db.assets||[]).length>0,level=score>=80?"แข็งแรง":score>=60?"ค่อนข้างดี":score>=40?"ควรปรับปรุง":"ต้องใส่ใจเป็นพิเศษ";
 return '<h2>สุขภาพทางการเงิน</h2><div class="subline">ประเมินภาพรวมจากการออม เงินสำรอง ภาระหนี้ และมูลค่าสุทธิ</div><div class="health-score-panel"><div><small>คะแนนประเมินเบื้องต้น</small><strong>'+score+'<span>/100</span></strong><b>'+(enough?level:"ยังมีข้อมูลไม่เพียงพอ")+'</b></div><p>คะแนนนี้เป็นเกณฑ์ประเมินภายในแอปเพื่อช่วยติดตามแนวโน้ม ไม่ใช่คะแนนเครดิตหรือคำวินิจฉัยทางการเงิน</p></div><div class="metric-grid">'+metric("เงินเหลือเฉลี่ย / เดือน",money(stats.averageNet),stats.averageNet>=0?"positive":"negative","wallet")+metric("เงินสำรองฉุกเฉิน",money(reserve),"","shield-check")+metric("ยอดหนี้คงเหลือ",money(debtTotal),"negative","hand-coins")+metric("มูลค่าสุทธิ",money(netWorth),netWorth>=0?"positive":"negative","chart")+'</div><section class="health-indicators"><div class="section-title"><h3>ตัวชี้วัดสุขภาพการเงิน</h3><span class="muted">คะแนนรวม 100</span></div>'+rows.map(x=>'<article class="health-indicator"><div class="health-indicator-head"><div><b>'+x.name+'</b><small>'+x.detail+'</small></div><strong>'+x.value+'</strong></div><div class="health-indicator-track"><i style="width:'+(x.score/x.max*100)+'%"></i></div><div class="health-indicator-foot"><span>คะแนนที่ได้</span><b>'+x.score+' / '+x.max+'</b></div></article>').join("")+'</section><p class="financial-note muted">ใช้ข้อมูลธุรกรรมเงินบาท 6 เดือนเต็มก่อนเดือนปัจจุบัน · ไม่นับ USD หุ้น และรายการโอน · หากข้อมูลไม่ครบ คะแนนอาจต่ำกว่าความเป็นจริง</p>';
}
Object.assign(translations,{
 "คาดการณ์การเงิน":"Financial Forecast","จำลองแนวโน้ม 12 เดือนข้างหน้าจากค่าเฉลี่ยรายรับและรายจ่าย 6 เดือนเต็มที่ผ่านมา":"Project the next 12 months using average income and expenses from the previous six complete months.",
 "เงินตั้งต้นในบัญชี":"Starting Account Balance","รายรับเฉลี่ย / เดือน":"Average Monthly Income","รายจ่ายเฉลี่ย / เดือน":"Average Monthly Expenses","เงินสุทธิเฉลี่ย / เดือน":"Average Monthly Net","ประมาณการ 12 เดือน":"12-Month Projection","เดือน":"Month","รายรับ":"Income","รายจ่าย":"Expenses","เงินสุทธิ":"Net Cash Flow","ยอดคงเหลือประมาณการ":"Projected Balance","ยอดคงเหลือคาดการณ์ปลาย 12 เดือน":"Projected Balance After 12 Months",
 "ยังไม่มีธุรกรรมย้อนหลัง 6 เดือนเต็ม จึงยังคำนวณแนวโน้มไม่ได้":"Not enough transactions in the previous six full months to calculate a forecast.",
 "สมมติว่ารายรับและรายจ่ายในอนาคตเท่ากับค่าเฉลี่ยของ 6 เดือนเต็มก่อนเดือนปัจจุบันทุกเดือน ไม่ใช่การรับประกันผลลัพธ์ และไม่รวมดอกเบี้ย เงินเฟ้อ หรือรายการที่ยังไม่ได้บันทึก":"Assumes future monthly income and expenses match the previous six full months. This is not a guarantee and excludes interest, inflation, and unrecorded items.",
 "สุขภาพทางการเงิน":"Financial Health","ประเมินภาพรวมจากการออม เงินสำรอง ภาระหนี้ และมูลค่าสุทธิ":"Review savings, emergency reserves, debt burden, and net worth.","คะแนนประเมินเบื้องต้น":"Preliminary Health Score",
 "แข็งแรง":"Strong","ค่อนข้างดี":"Fairly Good","ควรปรับปรุง":"Needs Improvement","ต้องใส่ใจเป็นพิเศษ":"Needs Attention","ยังมีข้อมูลไม่เพียงพอ":"Insufficient Data",
 "คะแนนนี้เป็นเกณฑ์ประเมินภายในแอปเพื่อช่วยติดตามแนวโน้ม ไม่ใช่คะแนนเครดิตหรือคำวินิจฉัยทางการเงิน":"This in-app indicator helps track trends. It is not a credit score or professional financial assessment.",
 "ตัวชี้วัดสุขภาพการเงิน":"Financial Health Indicators","คะแนนรวม 100":"Score out of 100","อัตราเงินเหลือจากรายรับ":"Savings Rate","เป้าหมายอ้างอิง 20% ขึ้นไป":"Reference target: 20% or higher","ภาระผ่อนหนี้ต่อรายรับ":"Debt Payment-to-Income","ค่างวดหนี้รวมเทียบรายรับเฉลี่ย":"Total monthly debt payments compared with average income",
 "เงินสำรองฉุกเฉิน":"Emergency Fund","ยอดหนี้คงเหลือ":"Outstanding Debt","มูลค่าสุทธิ":"Net Worth","เงินเหลือเฉลี่ย / เดือน":"Average Monthly Surplus","คะแนนที่ได้":"Score",
 "ใช้ข้อมูลธุรกรรมเงินบาท 6 เดือนเต็มก่อนเดือนปัจจุบัน · ไม่นับ USD หุ้น และรายการโอน · หากข้อมูลไม่ครบ คะแนนอาจต่ำกว่าความเป็นจริง":"Uses THB transactions from the previous six complete months; excludes USD, stocks, and transfers. Incomplete data may understate the score."
});

function assetsInvestmentPage(){
 const assets=Array.isArray(db.assets)?db.assets:[],accounts=Array.isArray(db.accounts)?db.accounts:[],debts=Array.isArray(db.debts)?db.debts:[];
 const thbAccounts=accounts.filter(item=>!isUsdAccount(item)&&item.scope!=="stocks"),cash=thbAccounts.filter(item=>item.type!=="บัตร").reduce((sum,item)=>sum+Math.max(0,accountBalance(item.id)),0),accountLiabilities=thbAccounts.reduce((sum,item)=>sum+Math.max(0,-accountBalance(item.id)),0);
 const liabilities=debts.reduce((sum,item)=>sum+debtTransactionTotals(item).remaining,0)+accountLiabilities;
 const assetTotal=assets.reduce((sum,item)=>sum+Math.max(0,Number(item.currentValue)||0),0),totalAssets=cash+assetTotal;
 const stockRows=Object.entries(db.stockPositions||{}).map(([symbol,position])=>{const quote=db.stockQuotes?.[symbol],quantity=Math.max(0,Number(position?.quantity)||0),market=Number(quote?.close)||0,cost=Math.max(0,Number(position?.totalCost)||0);return {symbol,quantity,marketValue:market*quantity,cost,hasQuote:market>0};}).filter(item=>item.quantity>0);
 const stockValue=stockRows.reduce((sum,item)=>sum+item.marketValue,0),stockCost=stockRows.reduce((sum,item)=>sum+item.cost,0);
 const types={property:"อสังหาริมทรัพย์",vehicle:"ยานพาหนะ",valuable:"ของมีค่า",other:"อื่น ๆ"};
 return '<h2>สินทรัพย์และการลงทุน</h2><div class="subline">รวบรวมสินทรัพย์ที่คุณบันทึก เงินในบัญชี หนี้สิน และมูลค่าพอร์ตหุ้นจากข้อมูลที่มี</div>'+
 '<div class="metric-grid">'+metric("สินทรัพย์เงินบาท",money(totalAssets),"positive","landmark")+metric("หนี้สินรวม",money(liabilities),"negative","hand-coins")+metric("มูลค่าสุทธิเงินบาท",money(totalAssets-liabilities),totalAssets>=liabilities?"positive":"negative","chart")+'</div>'+
 '<div class="assets-investment-columns"><section class="assets-investment-panel"><h3>สินทรัพย์สภาพคล่อง</h3><div class="assets-investment-total">'+money(cash)+'</div><p class="muted">รวมยอดบัญชีเงินบาทที่ไม่ใช่บัญชีหุ้น</p></section><section class="assets-investment-panel"><h3>พอร์ตหุ้น (USD)</h3><div class="assets-investment-total">'+(stockRows.length?money(stockValue):"—")+'</div><p class="muted">ต้นทุน '+money(stockCost)+' · กำไร/ขาดทุนที่ยังไม่รับรู้ '+(stockRows.length?money(stockValue-stockCost):"—")+'</p><button type="button" class="btn" data-open="stocks">ดูพอร์ตหุ้น</button></section></div>'+
 '<section class="assets-form-panel"><div class="section-title"><h3>สินทรัพย์ที่บันทึก</h3><button type="button" class="btn primary" data-workspace-dialog-open="[data-asset-form]" data-dialog-title="เพิ่มสินทรัพย์">＋ เพิ่มสินทรัพย์</button></div><form class="assets-form" data-asset-form hidden><label>ชื่อสินทรัพย์<input name="name" maxlength="100" required placeholder="เช่น รถยนต์ บ้าน หรือทองคำ"></label><label>ประเภท<select name="type"><option value="property">อสังหาริมทรัพย์</option><option value="vehicle">ยานพาหนะ</option><option value="valuable">ของมีค่า</option><option value="other">อื่น ๆ</option></select></label><label>มูลค่าปัจจุบัน (บาท)<input name="currentValue" type="number" min="0" step="0.01" required placeholder="0.00"></label><label>ราคาที่ซื้อมา (บาท)<input name="purchaseValue" type="number" min="0" step="0.01" value="0"></label><label class="assets-form-note">หมายเหตุ<input name="note" maxlength="200" placeholder="รายละเอียดเพิ่มเติม (ถ้ามี)"></label><button type="submit" class="btn primary">เพิ่มสินทรัพย์</button></form></section>'+
 '<section class="assets-list-panel"><div class="section-title"><h3>สินทรัพย์ที่บันทึก</h3><span class="muted">'+assets.length+' รายการ</span></div>'+
 (assets.length?assets.map(item=>{const value=Math.max(0,Number(item.currentValue)||0),purchase=Math.max(0,Number(item.purchaseValue)||0),diff=value-purchase;return '<article class="asset-item-card"><div class="asset-item-head"><div><small>'+esc(types[item.type]||types.other)+'</small><b>'+esc(item.name||"สินทรัพย์")+'</b></div><button type="button" class="asset-delete" data-asset-delete="'+esc(item.id)+'" aria-label="ลบสินทรัพย์">×</button></div><div class="asset-item-value">'+money(value)+'</div><div class="asset-item-foot"><span>ราคาที่ซื้อ '+money(purchase)+'</span><b class="'+(diff>=0?"positive":"negative")+'">'+(diff>=0?"+":"")+money(diff)+'</b></div><form class="asset-update-form" data-asset-update="'+esc(item.id)+'"><label>มูลค่าปัจจุบัน (บาท)<input name="currentValue" type="number" min="0" step="0.01" value="'+value.toFixed(2)+'" required></label><button type="submit" class="btn">อัปเดตมูลค่า</button></form>'+(item.note?'<p class="muted">'+esc(item.note)+'</p>':"")+'</article>';}).join(""):'<div class="empty">ยังไม่มีสินทรัพย์ที่บันทึก</div>')+'</section>'+
 '<section class="assets-list-panel"><div class="section-title"><h3>รายการลงทุนในหุ้น</h3><span class="muted">'+stockRows.length+' หลักทรัพย์</span></div>'+
 (stockRows.length?'<div class="table-wrap"><table><thead><tr><th>สัญลักษณ์</th><th>จำนวน</th><th>มูลค่าตลาด</th><th>ต้นทุน</th><th>กำไร/ขาดทุน</th></tr></thead><tbody>'+stockRows.map(item=>'<tr><td><b>'+esc(item.symbol)+'</b></td><td>'+number(item.quantity)+'</td><td>'+(item.hasQuote?money(item.marketValue):"ไม่มีราคาล่าสุด")+'</td><td>'+money(item.cost)+'</td><td class="'+(item.marketValue-item.cost>=0?"positive":"negative")+'">'+(item.hasQuote?money(item.marketValue-item.cost):"—")+'</td></tr>').join("")+'</tbody></table></div>':'<div class="empty">ยังไม่มีรายการซื้อหุ้น</div>')+
 '<p class="financial-note muted">มูลค่าพอร์ตหุ้นแสดงเป็น USD แยกจากสินทรัพย์เงินบาท และยังไม่รวมในมูลค่าสุทธิ เพื่อหลีกเลี่ยงการแปลงสกุลเงินโดยไม่มีอัตราแลกเปลี่ยนที่ยืนยันได้</p></section>';
}


Object.assign(translations,{
 "แผนค่าใช้จ่าย":"Payment Planner","เพิ่มแผนค่าใช้จ่าย":"Add Payment Plan","ชื่อรายการ":"Payment Name","จำนวนเงิน (บาท)":"Amount (THB)","วันครบกำหนดเริ่มต้น":"First Due Date","ความถี่":"Frequency","ครั้งเดียว":"One-time","ทุกเดือน":"Monthly","ทุกปี":"Yearly","บัญชีที่จ่าย":"Pay From Account","หมวดหมู่หลัก":"Main Category","หมายเหตุ":"Notes","เพิ่มรายการ":"Add Item","บันทึกการแก้ไข":"Save Changes","รายการที่ต้องจ่ายในเดือนนี้":"Payments Due This Month","ยอดต้นเดือน":"Opening Balance","ยอดที่ต้องจ่าย":"Scheduled Amount","ชำระตามแผนแล้ว":"Paid as Planned","เงินคงเหลือปลายเดือน":"Projected Ending Balance","เลือกเดือน":"Select Month","ไทม์ไลน์เงินเข้าออก":"Cash Timeline","รายการตามแผน":"Planned Payment","รายจ่ายจริง":"Actual Expense","เงินคงเหลือหลังรายการ":"Balance After Item","ไม่มีรายการที่วางแผนไว้ในเดือนนี้":"No planned payments this month","ไม่มีรายการในเดือนนี้":"No events this month","เลยกำหนด":"Overdue","รอถึงกำหนด":"Upcoming","ชำระแล้ว":"Paid","ล้างฟอร์ม":"Clear Form","แก้ไข":"Edit","ลบ":"Delete","เลือกบัญชี":"Select account","ไม่ระบุหมวดหมู่":"Uncategorized","กำหนดวันจ่ายล่วงหน้า ดูรายการประจำ และคำนวณเงินคงเหลือตามลำดับวันที่":"Plan due dates, track recurring payments, and calculate your running balance.","รายการประจำจะสร้างกำหนดจ่ายให้อัตโนมัติในเดือนถัดไป":"Recurring items automatically appear in future months.","เมื่อกด “ชำระแล้ว” ระบบจะสร้างธุรกรรมรายจ่ายในวันครบกำหนดให้อัตโนมัติ เพื่อให้ยอดบัญชีและรายงานตรงกัน":"Marking a payment as paid automatically creates an expense transaction.","เงินต้นเดือนคำนวณจากธุรกรรมที่บันทึกก่อนเดือนที่เลือก · เงินคงเหลือเป็นการคาดการณ์จากรายรับ/รายจ่ายจริงและแผนที่ยังไม่ชำระ · ไม่รวมบัญชีหุ้น USD":"Opening balance uses transactions before the selected month. Projection includes actual income/expenses and unpaid planned items; USD stock accounts are excluded."
});
function paymentPlannerOccurrences(monthKey){
 const parts=monthKey.split("-").map(Number),year=parts[0],month=parts[1],lastDay=new Date(year,month,0).getDate(),rows=[];
 (db.paymentPlans||[]).filter(item=>item.active!==false).forEach(item=>{
  const start=String(item.dueDate||"").slice(0,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(start))return;
  const recurrence=item.recurrence||"once";let dueDate="";
  if(recurrence==="monthly"){
   if(monthKey<start.slice(0,7))return;
   const day=Math.min(Number(start.slice(8,10))||1,lastDay);dueDate=year+"-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0");
  }else if(recurrence==="yearly"){
   if(month!==Number(start.slice(5,7))||year<Number(start.slice(0,4)))return;
   const day=Math.min(Number(start.slice(8,10))||1,lastDay);dueDate=year+"-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0");
  }else{
   if(start.slice(0,7)!==monthKey)return;dueDate=start;
  }
  rows.push({...item,occurrenceDate:dueDate,paid:!!item.paidOccurrences?.[dueDate]});
 });
 return rows.sort((a,b)=>a.occurrenceDate.localeCompare(b.occurrenceDate)||String(a.name).localeCompare(String(b.name)));
}
function paymentPlannerPage(){
 const monthKey=paymentPlannerMonth||(()=>{const d=bangkokNow();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")})();
 const parts=monthKey.split("-").map(Number),year=parts[0],month=parts[1],monthStart=monthKey+"-01",monthEndKey=year+(month===12?"-01-01":"-"+String(month+1).padStart(2,"0")+"-01"),accounts=(db.accounts||[]).filter(item=>!isUsdAccount(item)&&item.scope!=="stocks"&&item.type!=="บัตร"),categories=db.categories||[],plans=paymentPlannerOccurrences(monthKey);
 const moneyLabel=value=>"฿"+Number(value||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
 const monthTitle=new Date(year,month-1,1).toLocaleDateString(dateLocale(),{month:"long",year:"numeric"});
 const opening=accounts.reduce((total,account)=>total+(db.transactions||[]).reduce((balance,tx)=>{
  if(tx.currency==="USD"||tx.stockTradeId||String(tx.date||"")>=monthStart)return balance;
  const amount=Math.abs(Number(tx.amount)||0);
  if(tx.type==="transfer")return balance+(String(tx.accountId)===String(account.id)?-amount:String(tx.toAccountId)===String(account.id)?amount:0);
  return balance+(String(tx.accountId)===String(account.id)?(tx.type==="income"?amount:tx.type==="expense"?-amount:0):0);
 },0),0);
 const events=[];
 (db.transactions||[]).forEach(tx=>{
  const txDate=String(tx.date||"").slice(0,10);
  if(txDate<monthStart||txDate>=monthEndKey||tx.currency==="USD"||tx.stockTradeId||!["income","expense"].includes(tx.type)||isCreditCardAccount(tx.accountId))return;
  const amount=Math.abs(Number(tx.amount)||0);if(!amount)return;
  events.push({date:txDate,title:tx.description||"ธุรกรรม",amount:tx.type==="income"?amount:-amount,kind:tx.type==="income"?"income":"actual",detail:tx.type==="income"?"รายรับ":"รายจ่ายจริง",accountId:tx.accountId});
 });
 plans.filter(item=>!item.paid).forEach(item=>events.push({date:item.occurrenceDate,title:item.name,amount:-Math.abs(Number(item.amount)||0),kind:"planned",detail:"รายการตามแผน",accountId:item.accountId,planId:item.id}));
 events.sort((a,b)=>a.date.localeCompare(b.date)||(b.amount-a.amount)||a.title.localeCompare(b.title));
 let running=opening;events.forEach(event=>{running+=event.amount;event.balance=running;});
 const scheduled=plans.filter(item=>!item.paid).reduce((sum,item)=>sum+Math.abs(Number(item.amount)||0),0);
 const paid=plans.filter(item=>item.paid).reduce((sum,item)=>sum+Math.abs(Number(item.amount)||0),0);
 const projectedEnd=running;
 const accountOptions=accounts.map(item=>'<option value="'+esc(item.id)+'">'+esc(item.name)+'</option>').join("");
 const categoryOptions=categories.map(item=>'<option value="'+esc(item.id)+'">'+esc(item.name)+'</option>').join("");
 const renderDate=value=>{const parts=String(value).split("-").map(Number);return new Date(parts[0],parts[1]-1,parts[2]).toLocaleDateString(dateLocale(),{day:"numeric",month:"short"});};
 const planRows=plans.length?plans.map(item=>{
  const isLate=!item.paid&&item.occurrenceDate<date(),status=item.paid?"ชำระแล้ว":isLate?"เลยกำหนด":"รอถึงกำหนด";
  const accountName=accounts.find(account=>String(account.id)===String(item.accountId))?.name||"ไม่พบบัญชี";
  const actions=(item.paid?"":'<button class="btn primary" type="button" data-payment-paid="'+esc(item.id)+'" data-payment-date="'+esc(item.occurrenceDate)+'">ชำระแล้ว</button>')+
   '<button class="btn" type="button" data-payment-edit="'+esc(item.id)+'">แก้ไข</button><button class="btn danger" type="button" data-payment-delete="'+esc(item.id)+'">ลบ</button>';
  return '<div class="payment-plan-row"><div class="payment-plan-date">'+renderDate(item.occurrenceDate)+'</div><div class="payment-plan-info"><strong>'+esc(item.name)+'</strong><small>'+esc(accountName)+' · '+(item.recurrence==="monthly"?"ทุกเดือน":item.recurrence==="yearly"?"ทุกปี":"ครั้งเดียว")+'</small></div><div class="payment-plan-amount">'+moneyLabel(item.amount)+'</div><span class="payment-status '+(item.paid?"is-paid":isLate?"is-overdue":"is-upcoming")+'">'+status+'</span><div class="payment-plan-actions">'+actions+'</div></div>';
 }).join(""):'<div class="empty">ไม่มีรายการที่วางแผนไว้ในเดือนนี้</div>';
 const timeline=events.length?events.map(event=>'<div class="payment-timeline-row"><div class="payment-timeline-info"><strong>'+esc(renderDate(event.date)+' · '+event.title)+'</strong><small>'+event.detail+(event.accountId?" · "+esc(accounts.find(item=>String(item.id)===String(event.accountId))?.name||"บัญชีที่ไม่มีแล้ว"):"")+'</small></div><div class="payment-timeline-amount '+(event.amount>=0?"positive":"negative")+'">'+(event.amount>=0?"+":"−")+moneyLabel(Math.abs(event.amount))+'</div><div class="payment-timeline-balance">'+moneyLabel(event.balance)+'</div></div>').join(""):'<div class="empty">ไม่มีรายการในเดือนนี้</div>';
 return '<h2>แผนค่าใช้จ่าย</h2><div class="subline">กำหนดวันจ่ายล่วงหน้า ดูรายการประจำ และคำนวณเงินคงเหลือตามลำดับวันที่</div>'+
 '<div class="payment-planner-toolbar"><label class="financial-year-field"><span>เลือกเดือน</span><input type="month" value="'+esc(monthKey)+'" data-payment-month></label><strong class="payment-month-title">'+esc(monthTitle)+'</strong></div>'+
 '<div class="metric-grid payment-planner-metrics">'+metric("ยอดต้นเดือน",moneyLabel(opening),opening>=0?"positive":"negative","wallet")+metric("ยอดที่ต้องจ่าย",moneyLabel(scheduled),"negative","calendar")+metric("ชำระตามแผนแล้ว",moneyLabel(paid),"positive","check-circle")+metric("เงินคงเหลือปลายเดือน",moneyLabel(projectedEnd),projectedEnd>=0?"positive":"negative","trending-up")+'</div>'+
 '<section class="payment-planner-panel"><div class="section-title"><div><h3>แผนค่าใช้จ่าย</h3><small class="muted">รายการประจำจะสร้างกำหนดจ่ายให้อัตโนมัติในเดือนถัดไป</small></div><button type="button" class="btn primary" data-workspace-dialog-open="[data-payment-form]" data-dialog-title="เพิ่มแผนค่าใช้จ่าย">＋ เพิ่มแผน</button></div>'+
 '<form class="payment-plan-form" data-payment-form hidden><input type="hidden" name="id" value="">'+
 '<label><span>ชื่อรายการ</span><input name="name" required maxlength="100" placeholder="เช่น ค่าเช่าบ้าน / ค่าอินเทอร์เน็ต"></label>'+
 '<label><span>จำนวนเงิน (บาท)</span><input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>'+
 '<label><span>วันครบกำหนดเริ่มต้น</span><input name="dueDate" type="date" value="'+esc(date())+'" required></label>'+
 '<label><span>ความถี่</span><select name="recurrence"><option value="once">ครั้งเดียว</option><option value="monthly">ทุกเดือน</option><option value="yearly">ทุกปี</option></select></label>'+
 '<label><span>บัญชีที่จ่าย</span><select name="accountId" required><option value="">เลือกบัญชี</option>'+accountOptions+'</select></label>'+
 '<label><span>หมวดหมู่หลัก</span><select name="categoryId"><option value="">ไม่ระบุหมวดหมู่</option>'+categoryOptions+'</select></label>'+
 '<label class="payment-plan-notes"><span>หมายเหตุ</span><input name="notes" maxlength="240" placeholder="รายละเอียดเพิ่มเติม (ถ้ามี)"></label>'+
 '<div class="payment-plan-form-actions"><button class="btn primary" type="submit" data-payment-submit>เพิ่มรายการ</button></div></form>'+
 '<p class="payment-plan-hint">เมื่อกด “ชำระแล้ว” ระบบจะสร้างธุรกรรมรายจ่ายในวันครบกำหนดให้อัตโนมัติ เพื่อให้ยอดบัญชีและรายงานตรงกัน</p></section>'+
 '<section class="payment-planner-panel"><div class="section-title"><h3>รายการที่ต้องจ่ายในเดือนนี้</h3><span class="muted">'+plans.length+' รายการ</span></div><div class="payment-plan-list">'+planRows+'</div></section>'+
 '<section class="payment-planner-panel"><div class="section-title"><h3>ไทม์ไลน์เงินเข้าออก</h3><small class="muted">เรียงตามวัน พร้อมยอดคงเหลือหลังแต่ละรายการ</small></div><div class="payment-timeline"><div class="payment-timeline-head"><span>วันที่ / รายการ</span><span>จำนวนเงิน</span><span>เงินคงเหลือ</span></div>'+timeline+'</div></section>'+
 '<p class="payment-plan-hint">เงินต้นเดือนคำนวณจากธุรกรรมที่บันทึกก่อนเดือนที่เลือก · เงินคงเหลือเป็นการคาดการณ์จากรายรับ/รายจ่ายจริงและแผนที่ยังไม่ชำระ · ไม่รวมบัญชีหุ้น USD</p>';
}

function financialPlanningHubPage(){
 const indexes=financeSummaryIndexes(),year=financialYear(),monthKey=date().slice(0,7),monthRows=(db.transactions||[]).filter(tx=>tx.currency!=="USD"&&!tx.stockTradeId&&String(tx.date||"").slice(0,7)===monthKey&&tx.type!=="transfer"&&!isCreditCardTransaction(tx));
 const income=monthRows.filter(tx=>tx.type==="income").reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0),expenses=monthRows.filter(tx=>tx.type==="expense").reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0);
 const plans=paymentPlannerOccurrences(monthKey),unpaid=plans.filter(item=>!item.paid),scheduled=unpaid.reduce((sum,item)=>sum+Math.abs(Number(item.amount)||0),0);
 const currentBudgets=(db.budgets||[]).filter(item=>item.period===monthKey||item.period===String(year)),budgetLimit=currentBudgets.reduce((sum,item)=>sum+Math.max(0,Number(item.limit)||0),0),budgetSpentTotal=currentBudgets.reduce((sum,item)=>sum+indexes.budgetSpent(item),0);
 const cash=(db.accounts||[]).filter(account=>!isUsdAccount(account)&&account.scope!=="stocks"&&account.type!=="บัตร").reduce((sum,account)=>sum+(indexes.accountBalances.get(String(account.id))||0),0),projected=cash-scheduled;
 return '<div class="finance-hub"><div class="finance-hub-heading"><div><h2>วางแผนการเงิน</h2><p class="subline">มองภาพเงินเข้า เงินออก ภาระที่กำลังจะถึง และงบประมาณในมุมเดียว</p></div>'+financialYearSelect()+'</div>'+
 '<div class="metric-grid">'+metric("รายรับเดือนนี้",money(income),"positive","trending-up")+metric("รายจ่ายเดือนนี้",money(expenses),"negative","trending-down")+metric("ภาระที่รอชำระ",money(scheduled),"","calendar")+metric("เงินคงเหลือหลังภาระตามแผน",money(projected),projected>=0?"positive":"negative","wallet")+'</div>'+
 '<section class="financial-overview-panel"><div class="section-title"><h3>งบประมาณที่ใช้อยู่</h3><button class="btn" data-open="budgets">จัดการงบประมาณ</button></div><div class="financial-overview-flow"><div><small>วงเงินรวม</small><b>'+money(budgetLimit)+'</b></div><div><small>ใช้ไป</small><b>'+money(budgetSpentTotal)+'</b></div><div><small>คงเหลือ</small><b class="'+(budgetLimit-budgetSpentTotal>=0?"positive":"negative")+'">'+money(budgetLimit-budgetSpentTotal)+'</b></div></div><div class="budget-progress"><i style="width:'+Math.max(0,Math.min(100,budgetLimit>0?budgetSpentTotal/budgetLimit*100:0))+'%"></i></div></section>'+
 '<section class="financial-overview-panel"><div class="section-title"><h3>ภาระที่กำลังจะถึง</h3><button class="btn" data-open="paymentplanner">ดูแผนชำระ</button></div>'+(unpaid.length?unpaid.slice(0,4).map(item=>'<div class="account-row"><span>'+esc(item.name)+' <small class="muted">'+esc(item.occurrenceDate)+'</small></span><b>'+money(item.amount)+'</b></div>').join(""):'<div class="empty">ไม่มีรายการที่รอชำระในเดือนนี้</div>')+'</section>'+
 '<div class="section-title"><h3>เครื่องมือวางแผน</h3><span class="muted">รายละเอียดแต่ละด้าน</span></div><div class="finance-hub-links"><button class="btn" data-open="cashflow">กระแสเงินสด</button><button class="btn" data-open="forecast">คาดการณ์การเงิน</button><button class="btn" data-open="budgets">งบประมาณ</button><button class="btn" data-open="paymentplanner">แผนค่าใช้จ่าย</button></div></div>';
}
function financialHealthHubPage(){
 const indexes=financeSummaryIndexes(),debts=(db.debts||[]).map(item=>({...item,...debtTransactionTotals(item,indexes.debtPaid)})),debtTotal=debts.reduce((sum,item)=>sum+item.remaining,0),monthlyPayments=debts.reduce((sum,item)=>sum+Math.max(0,Number(item.payment)||0),0);
 const setting=db.emergencyFund&&typeof db.emergencyFund==="object"?db.emergencyFund:{months:6,savedAmount:0,monthlyContribution:0},saved=Math.max(0,Number(setting.savedAmount)||0);
 const now=bangkokNow(),start=new Date(now.getFullYear(),now.getMonth()-6,1),end=new Date(now.getFullYear(),now.getMonth(),1),key=value=>[value.getFullYear(),String(value.getMonth()+1).padStart(2,"0"),String(value.getDate()).padStart(2,"0")].join("-");
 const sixMonthExpenses=(db.transactions||[]).filter(tx=>tx.type==="expense"&&tx.currency!=="USD"&&!tx.stockTradeId&&!isCreditCardTransaction(tx)&&String(tx.date||"")>=key(start)&&String(tx.date||"")<key(end)).reduce((sum,tx)=>sum+Math.abs(Number(tx.amount)||0),0),target=sixMonthExpenses/6*Math.max(1,Number(setting.months)||6);
 const assetValue=(db.assets||[]).reduce((sum,item)=>sum+Math.max(0,Number(item.currentValue??item.value)||0),0),accountValue=(db.accounts||[]).filter(account=>!isUsdAccount(account)&&account.scope!=="stocks").reduce((sum,account)=>sum+(indexes.accountBalances.get(String(account.id))||0),0),netWorth=assetValue+accountValue-debtTotal;
 return '<div class="finance-hub"><div class="finance-hub-heading"><div><h2>สุขภาพทางการเงิน</h2><p class="subline">ประเมินความมั่นคงจากสินทรัพย์ หนี้สิน และเงินสำรองฉุกเฉิน</p></div></div>'+
 '<div class="metric-grid">'+metric("มูลค่าสุทธิประมาณการ",money(netWorth),netWorth>=0?"positive":"negative","chart")+metric("หนี้คงเหลือ",money(debtTotal),"negative","hand-coins")+metric("ค่างวดหนี้ต่อเดือน",money(monthlyPayments),"","calendar")+metric("เงินสำรองที่สะสม",money(saved),saved>=target?"positive":"","shield-check")+'</div>'+
 '<section class="financial-overview-panel"><div class="section-title"><h3>ความพร้อมเงินสำรอง</h3><button class="btn" data-open="emergency">วางแผนเงินสำรอง</button></div><div class="financial-overview-flow"><div><small>เป้าหมาย</small><b>'+money(target)+'</b></div><div><small>สะสมแล้ว</small><b>'+money(saved)+'</b></div><div><small>ยังขาด</small><b class="'+(target-saved>0?"negative":"positive")+'">'+money(Math.max(0,target-saved))+'</b></div></div><div class="budget-progress"><i style="width:'+Math.max(0,Math.min(100,target>0?saved/target*100:0))+'%"></i></div></section>'+
 '<section class="financial-overview-panel"><div class="section-title"><h3>ภาระหนี้</h3><button class="btn" data-open="debts">จัดการหนี้สิน</button></div>'+(debts.length?debts.slice(0,4).map(item=>'<div class="account-row"><span>'+esc(debtChildFor(item)?.name||item.name)+'</span><b class="negative">'+money(item.remaining)+'</b></div>').join(""):'<div class="empty">ยังไม่มีรายการหนี้</div>')+'</section>'+
 '<div class="section-title"><h3>เครื่องมือสุขภาพการเงิน</h3></div><div class="finance-hub-links"><button class="btn" data-open="health">คะแนนสุขภาพการเงิน</button><button class="btn" data-open="debtplan">วางแผนชำระหนี้</button><button class="btn" data-open="assets">สินทรัพย์</button><button class="btn" data-open="goals">เป้าหมายการเงิน</button></div></div>';
}
function content(id){
 if(id==="allocationgame")return renderAllocationGame(db,uiLanguage);
 if(id==="financialplanning")return financialPlanningHubPage();
 if(id==="financialhealth")return financialHealthHubPage();
 if(id==="cashflow")return cashFlowPage();
 if(id==="paymentplanner")return paymentPlannerPage();
 if(id==="goals")return financialGoalsPage();
 if(id==="debtplan")return debtPlanningPage();
 if(id==="emergency")return emergencyFundPage();
 if(id==="assets")return assetsInvestmentPage();
 if(id==="forecast")return financialForecastPage();
 if(id==="health")return financialHealthPage();
 if(id==="calendar")return calendarPage();
 if(id==="stocks")return renderStockWindow(db,uiLanguage);
 if(id==="tax")return taxPage();
 if(id==="dashboard")return financialOverviewPage();
 if(id==="dashboard-legacy"){const year=financialYear(),yearRows=db.transactions.filter(t=>String(t.date||"").slice(0,4)===String(year)),inc=total("income",null,year),out=total("expense",null,year),bi=total("income","business",year),be=total("expense","business",year),now=bangkokNow(),isCurrentYear=Number(year)===now.getFullYear(),monthCount=isCurrentYear?now.getMonth()+1:12,currentMonthIndex=isCurrentYear?now.getMonth():11,previousMonthIndex=isCurrentYear?now.getMonth()-1:10,previousMonthLabel=previousMonthIndex>=0?new Date(Number(year),previousMonthIndex,1).toLocaleDateString(uiLanguage==="en"?"en-US":"th-TH",{month:"long",year:"numeric"}):new Date(Number(year)-1,11,1).toLocaleDateString(uiLanguage==="en"?"en-US":"th-TH",{month:"long",year:"numeric"}),categoryAverages=(db.categories||[]).map(group=>{const monthlySummary=Array.from({length:monthCount},(_,month)=>({month,total:0,records:0}));(db.transactions||[]).forEach(tx=>{if(tx.type!=="expense"||tx.currency==="USD"||String(tx.date||"").slice(0,4)!==String(year))return;const parentId=tx.categoryId||subcategoryInfo(tx.subcategoryId,tx)?.categoryId;if(String(parentId)!==String(group.id))return;const month=Number(String(tx.date||"").slice(5,7))-1;if(month>=0&&month<monthCount){monthlySummary[month].total+=Math.abs(Number(tx.amount)||0);monthlySummary[month].records++}});const monthlyTotal=monthlySummary.reduce((sum,item)=>sum+item.total,0),activeMonths=monthlySummary.filter(item=>item.records>0).length;return {...group,average:activeMonths?monthlyTotal/activeMonths:0,previous:previousMonthIndex>=0?monthlySummary[previousMonthIndex]?.total||0:0,current:monthlySummary[currentMonthIndex]?.total||0}}).filter(group=>group.average>0||group.previous>0||group.current>0);return `<h2>ภาพรวมการเงิน</h2><div class="subline">สรุปสถานะจากข้อมูลตัวอย่างและรายการที่คุณบันทึก</div><div class="dashboard-year-toolbar">${financialYearSelect()}</div><div class="metric-grid">${metric("รายรับทั้งหมด",money(inc),"positive")}${metric("รายจ่ายทั้งหมด",money(out),"negative")}${metric("คงเหลือสุทธิ",money(inc-out),inc-out<0?"negative":"","piggy-bank")}${metric("กำไรร้านค้า",money(bi-be),bi-be>=0?"positive":"negative",bi-be>=0?"trending-up":"trending-down")}</div><div class="section-title dashboard-category-average-title"><h3>${translateText("ค่าใช้จ่ายเฉลี่ยต่อเดือน")}</h3><small>${translateText("ยอดเดือนก่อนหน้า")}: ${esc(previousMonthLabel)}</small></div>${categoryAverages.length?`<div class="table-wrap dashboard-category-averages dashboard-category-average-table-wrap"><table class="data-table dashboard-category-average-table"><thead><tr><th>${translateText("หมวดหมู่")}</th><th class="numeric">${translateText("เฉลี่ย/เดือน")}</th><th class="numeric">${translateText("ยอดเดือนก่อนหน้า")}</th><th class="numeric">${translateText("ยอดปัจจุบัน")}</th></tr></thead><tbody>${categoryAverages.map(group=>`<tr><td><span class="dashboard-category-average-name"><i style="--category-color:${esc(group.color||"#64748b")}"></i>${esc(translateText(group.name))}</span></td><td class="numeric dashboard-average-value">${money(group.average)}</td><td class="numeric dashboard-previous-value">${money(group.previous)}</td><td class="numeric"><strong class="dashboard-category-current ${group.current>group.average?"dashboard-category-current-high":"dashboard-category-current-normal"}">${money(group.current)}</strong></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">${translateText("ยังไม่มีรายการ")}</div>`}<div class="section-title"><h3>รายการล่าสุด</h3><button class="btn" data-open="transactions">ดูทั้งหมด</button></div>${transactionTable(yearRows.slice().sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))).slice(0,6),false)}<div class="section-title"><h3>บัญชีของฉัน</h3><button class="btn" data-open="accounts">จัดการบัญชี</button></div>${db.accounts.map(a=>{const balance=accountBalance(a.id);return `<div class="account-row"><span>${esc(a.name)} <small class="muted">${translateText(a.scope==="stocks"?"บัญชีหุ้น":a.scope==="business"?"ธุรกิจ":"ส่วนตัว")}</small></span><b class="${balance>0?"account-balance-positive":balance<0?"account-balance-negative":""}">${(isUsdAccount(a)?"$":"฿")+Number(balance||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</b></div>`}).join("")}`}
 if(id==="transactions")return `<h2>ธุรกรรม</h2><div class="subline">จัดการรายรับรายจ่ายส่วนตัวและร้านค้า</div><div class="toolbar transaction-toolbar"><input data-search placeholder="ค้นหารายการ..."><div class="transaction-toolbar-filter">${makeCustomSelect("scopeFilter",[{value:"all",label:"ทุกขอบเขต"},{value:"personal",label:"ส่วนตัว"},{value:"business",label:"ร้านค้า"},{value:"stocks",label:"บัญชีหุ้น"}],"all","data-scope-filter")}</div>${financialYearSelect()}<button class="btn primary transaction-add-btn" data-add="transaction"><span aria-hidden="true">＋</span> เพิ่มรายการ</button></div><div data-tx-table>${transactionPageMarkup(db.transactions.filter(t=>String(t.date||"").slice(0,4)===String(financialYear())),1)}</div>`;
 if(id==="categories"){
  const isDebtCategory=group=>String(group?.name||"").normalize("NFC").replace(/[\s\u200B-\u200D\uFEFF]/g,"")==="หนี้สิน";
   const renderCategoryGroup=group=>{const allAccounts=Array.isArray(db.accounts)?db.accounts:[],linked=new Set((group.accountIds||[]).map(String));return `<section class="category-group" style="border-left-color:${esc(group.color||"#64748b")}"><div class="category-group-head"><div class="category-group-title"><span class="category-badge category-badge-group">${esc(group.name)}</span></div><label class="category-color-control" title="เปลี่ยนสีหมวดหมู่หลัก"><input type="color" value="${esc(group.color||"#38bdf8")}" data-category-group-color="${group.id}" aria-label="เลือกสี ${esc(group.name)}"></label>${isDebtCategory(group)?"":`<button class="btn" data-category-add-child="${group.id}">＋ เพิ่มหมวดหมู่ย่อย</button>`}${isDebtCategory(group)?"":`<button type="button" class="category-delete category-delete-group" data-category-delete-group="${group.id}" aria-label="ลบหมวดหมู่หลัก ${esc(group.name)} และหมวดหมู่ย่อยทั้งหมด" title="ลบหมวดหมู่หลัก ${esc(group.name)} และหมวดหมู่ย่อยทั้งหมด">×</button>`}</div><div class="category-account-links"><div class="category-account-links-title">บัญชีที่ผูกกับหมวดหมู่นี้</div><div class="category-account-options">${allAccounts.length?allAccounts.map(account=>`<label><input type="checkbox" data-category-account="${esc(group.id)}" value="${esc(account.id)}" ${linked.has(String(account.id))?"checked":""}><span>${esc(account.name||account.accountName||"บัญชี")} <small class="muted">${account.scope==="business"?"ร้านค้า":"ส่วนตัว"}</small></span></label>`).join(""):`<span class="muted">ยังไม่มีบัญชีในหน้า Accounts</span>`}</div><small class="muted">เลือกได้หลายบัญชี · หากไม่เลือก ระบบจะยังไม่จำกัดบัญชีของหมวดหมู่นี้</small></div><div class="category-children">${(group.children||[]).map(child=>`<div class="category-child"><span class="category-badge category-badge-child"><span class="category-color-dot" aria-hidden="true" style="--dot-color:${esc(group.color||"#64748b")};display:inline-block;width:10px;height:10px;min-width:10px;border-radius:50%;background-color:${esc(group.color||"#64748b")};margin-right:7px;vertical-align:middle"></span>${esc(child.name)}</span>${isDebtCategory(group)?"":`<button type="button" class="category-delete category-delete-child" data-category-delete="${group.id}:${child.id}" aria-label="ลบหมวดหมู่ย่อย ${esc(child.name)}" title="ลบหมวดหมู่ย่อย ${esc(child.name)}">×</button>`}</div>`).join("")||`<div class="muted category-empty">ยังไม่มีหมวดหมู่ย่อย</div>`}</div></section>`};
  const categories=db.categories||[];
  const debtCategory=categories.find(isDebtCategory);
  return `<h2>จัดการหมวดหมู่</h2><div class="subline">จัดการหมวดหมู่หลัก 8 ด้านและหมวดหมู่ย่อยสำหรับวางแผนการเงิน</div><div class="section-title"><h3>หมวดหมู่ทั้งหมด</h3><button type="button" class="btn primary add-button" data-category-add-group>＋ เพิ่มหมวดหมู่หลัก</button></div><div class="category-groups">${categories.filter(group=>!isDebtCategory(group)).map(renderCategoryGroup).join("")}</div>${debtCategory?`<div class="category-special-divider"><span>หมวดหมู่พิเศษ</span></div><div class="category-groups-special">${renderCategoryGroup(debtCategory)}</div>`:""}`;
 }
 if(id==="priority"){
  const priorities=(db.priorities||[]).filter(item=>String(item.id)!=="p9").slice().sort((a,b)=>(parseInt(String(a.rank||"").replace("P",""),10)||0)-(parseInt(String(b.rank||"").replace("P",""),10)||0));
  const shop=(db.categories||[]).find(g=>g.id==="cg3"||g.name==="ค่าใช้จ่ายร้านค้า");
  const byId=new Map(priorities.map(p=>[String(p.id),p]));
  if(shop)byId.set("shop",shop);
  const fallback=priorities.map(p=>String(p.id));
  if(shop)fallback.push("shop");
  const saved=Array.isArray(db.priorityOrder)?db.priorityOrder.map(String).filter(key=>byId.has(key)):[];
  const orderedIds=[...saved,...fallback.filter(key=>!saved.includes(key))];
  const priorityRows=orderedIds.map((id,i)=>{
   if(id==="shop")return `<section class="priority-row priority-shop-row"><div class="priority-order"><span class="rank">P${i+1}</span><div class="priority-order-actions"><button type="button" data-priority-up="shop" ${i===0?"disabled":""} aria-label="เลื่อนขึ้น">↑</button><button type="button" data-priority-down="shop" ${i===orderedIds.length-1?"disabled":""} aria-label="เลื่อนลง">↓</button></div></div><div class="priority-main"><div class="priority-heading"><b><span class="priority-dot" style="--priority-color:#2563EB;background-color:#2563EB" aria-hidden="true"></span>${esc(shop.name)}</b></div><div class="muted priority-description">ค่าใช้จ่ายและหมวดหมู่สำหรับร้านค้า</div><div class="priority-category-list">${(shop.children||[]).map(child=>`<span class="category-tag">${esc(child.name)}</span>`).join("")||`<span class="muted">ยังไม่มีหมวดหมู่ย่อย</span>`}</div></div></section>`;
   const p=byId.get(id),group=(db.categories||[]).find(g=>g.priorityId===p.id);
   const children=(group?.children||[]).map(child=>`<span class="category-tag">${esc(child.name)}</span>`).join("");
   return `<section class="priority-row"><div class="priority-order"><span class="rank">P${i+1}</span><div class="priority-order-actions"><button type="button" data-priority-up="${esc(p.id)}" ${i===0?"disabled":""} aria-label="เลื่อนขึ้น">↑</button><button type="button" data-priority-down="${esc(p.id)}" ${i===orderedIds.length-1?"disabled":""} aria-label="เลื่อนลง">↓</button></div></div><div class="priority-main"><div class="priority-heading"><b><span class="priority-dot priority-color-${i+1}" style="--priority-color:${esc(group?.color||p.color||"#64748b")}" aria-hidden="true"></span>${esc(p.name)}</b></div><div class="muted priority-description">${esc(p.description||"")}</div><div class="priority-category-list">${children||`<span class="muted">ยังไม่มีหมวดหมู่ย่อย</span>`}</div><div class="priority-meta">งบประมาณ ${money(p.budget||0)} <span>·</span> ใช้ไป ${money(p.spent||0)}</div></div></section>`;
  }).join("")||`<div class="empty">ยังไม่มีระดับความสำคัญ</div>`;
  db.priorityOrder=orderedIds;
  return `<h2>ลำดับความสำคัญ</h2><div class="subline">จัดลำดับความสำคัญและดูหมวดหมู่ย่อยที่อยู่ในแต่ละด้าน</div><div class="section-title"><h3>ลำดับการจัดสรรเงิน</h3></div><div class="priority-list">${priorityRows}</div>`;
 }
  if(id==="budgets")return `<h2>งบประมาณ</h2><div class="subline">กำหนดช่วงเวลาและติดตามรายจ่ายตามงบที่ตั้งไว้</div><div class="section-title"><h3>วงเงินที่ตั้งไว้</h3><button class="btn primary" data-add="budget">＋ เพิ่มงบ</button></div>${db.budgets.map(b=>{const spent=budgetSpent(b),ratio=b.limit>0?spent/b.limit*100:0,percent=Math.max(0,Math.min(100,ratio)),remaining=Number(b.limit||0)-spent,state=ratio>=100?"over":ratio>=80?"warning":"normal",periodLabel=b.periodType==="year"?(uiLanguage==="en"?"Year ":"ปี ")+(Number(b.period)||"—"):(uiLanguage==="en"?"Month ":"เดือน ")+(b.period||"—"),categoryLabel=budgetCategoryName(b.categoryId),tags=(b.name.includes("ต้นทุน")?["ต้นทุนสินค้า","ค่าขนส่ง"]:b.name.includes("การตลาด")?["การตลาด"]:b.name.includes("ค่าธรรมเนียม")?["ค่าธรรมเนียม"]:[]);return `<div class="budget-row budget-card ${state}"><div class="budget-card-main"><div class="budget-card-heading"><div class="budget-card-title"><b>${tags.map(name=>`<span class="category-tag">${esc(name)}</span>`).join("")||esc(b.name)}</b><span class="budget-scope">${b.scope==="business"?"ธุรกิจ":"ส่วนตัว"}</span></div><button class="budget-delete" data-budget-delete="${b.id}" title="ลบงบประมาณ ${esc(b.name)}" aria-label="ลบงบประมาณ ${esc(b.name)}">×</button></div><div class="budget-meta-line"><span>${esc(categoryLabel)} · ${periodLabel}</span></div><div class="budget-amount-line"><strong>${money(spent)}</strong><span>ใช้จาก ${money(b.limit)}</span></div><div class="budget-progress"><i style="width:${percent}%;background-size:${percent>0?10000/percent:100}% 100%"></i></div><div class="budget-card-footer"><span>ใช้ไป ${Math.round(ratio)}%</span><span class="budget-remaining">${remaining>=0?"เหลือ ":"เกิน "}${money(Math.abs(remaining))}</span></div></div></div>`}).join("")}`;
 if(id==="accounts"){const thbAccounts=db.accounts.filter(a=>!isUsdAccount(a)),usdAccounts=db.accounts.filter(a=>isUsdAccount(a)),cashThbAccounts=thbAccounts.filter(a=>a.type!=="บัตร"),thbBalance=cashThbAccounts.reduce((sum,a)=>sum+accountBalance(a.id),0),usdBalance=usdAccounts.reduce((sum,a)=>sum+accountBalance(a.id),0),thbGross=cashThbAccounts.reduce((sum,a)=>sum+db.transactions.filter(t=>t.type==="income"&&t.currency!=="USD"&&!isCreditCardAccount(t.accountId)&&String(t.accountId)===String(a.id)).reduce((value,t)=>value+(Number(t.amount)||0),0),0),usdGross=usdAccounts.reduce((sum,a)=>sum+db.transactions.filter(t=>t.type==="income"&&t.currency==="USD"&&String(t.accountId)===String(a.id)).reduce((value,t)=>value+(Number(t.amount)||0),0),0);return `<div class="account-page-heading"><div><h2>บัญชี</h2><div class="subline">จัดการบัญชีและยอดเงินที่ใช้งานในระบบ</div></div><span class="account-count-chip"><b>${db.accounts.length}</b> บัญชี</span></div><section class="account-total-summary"><div class="account-total-heading">${translateText("มูลค่าคงเหลือรวม")}</div><div class="account-total-values"><div class="account-total-item"><span>${translateText("ยอดเงินรับรวมก่อนหักรายจ่าย")} · ${translateText("บัญชีเงินบาท")}</span><strong class="positive">฿${thbGross.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</strong></div><div class="account-total-item"><span>${translateText("มูลค่าคงเหลือ")} · ${translateText("บัญชีเงินบาท")}</span><strong class="${thbBalance<0?"negative":"positive"}">${thbBalance<0?"−":""}฿${Math.abs(thbBalance).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</strong></div>${usdAccounts.length?`<div class="account-total-item"><span>${translateText("ยอดเงินรับรวมก่อนหักรายจ่าย")} · ${translateText("บัญชีดอลลาร์")}</span><strong class="positive">${usdGross.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</strong></div><div class="account-total-item"><span>${translateText("มูลค่าคงเหลือ")} · ${translateText("บัญชีดอลลาร์")}</span><strong class="${usdBalance<0?"negative":"positive"}">${usdBalance<0?"−":""}${Math.abs(usdBalance).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</strong></div>`:""}</div></section><div class="section-title account-toolbar"><div><h3>บัญชีทั้งหมด</h3><span class="account-list-caption">ยอดเงินและรายละเอียดแยกตามบัญชี</span></div><button class="btn primary" data-add="account">＋ เพิ่มบัญชี</button></div><div class="window-maximized-row account-card-list">${db.accounts.length?db.accounts.map(a=>{const balance=accountBalance(a.id),isCard=a.type==="บัตร",limit=Math.max(0,Number(a.creditLimit)||0),used=isCard?Math.max(0,-balance):0,available=Math.max(0,limit-used),creditPercent=limit>0?Math.max(0,Math.min(100,available/limit*100)):0,creditGradient=creditPercent<22?"linear-gradient(90deg,#ef5350,#ff8a80)":creditPercent<42?"linear-gradient(90deg,#f28c45,#ffc078)":creditPercent<68?"linear-gradient(90deg,#e8c84a,#fff0a6)":"linear-gradient(90deg,#8fce70,#35bd83)";return `<article class="account-mini-card ${isCard?"account-card-row":""} ${isUsdAccount(a)?"account-usd-card":""}">${isCard?`<div class="account-credit-summary"><div><span>วงเงินรวม</span><strong>${money(limit)}</strong></div><div class="account-credit-available-group"><div class="account-credit-available"><span>วงเงินคงเหลือ</span><strong class="${available>0?"positive":"negative"}">${money(available)}</strong></div><div class="account-credit-available"><span>ใช้ไป</span><strong class="negative">${money(used)}</strong></div></div><div class="account-credit-track"><i style="width:${creditPercent}%;--credit-gradient:${creditGradient}"></i></div><div class="account-credit-percentages"><span>คงเหลือ ${limit>0?(Math.max(0,available)/limit*100).toFixed(1):"0.0"}%</span><span>ใช้ไป ${limit>0?(used/limit*100).toFixed(1):"0.0"}%</span></div></div>`:`<div class="account-value"><span class="account-balance-label">ยอดเงิน</span><div class="account-balance-wrap"><span class="account-balance-text amount ${balance>0?"positive":balance<0?"negative":""}">${balance.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</span><span class="account-currency-icon" aria-label="${isUsdAccount(a)?"USD":"THB"}">${isUsdAccount(a)?"$":"฿"}</span></div></div>`}<div class="account-fields"><div class="account-name-wrap">${accountIcon(a)}<div class="account-name-text">${esc(a.name)}</div><button class="account-delete-inline" data-account-delete="${a.id}" title="ลบบัญชี ${esc(a.name)}">ลบบัญชี</button></div><div class="account-meta-fields"><span class="account-type-text">${esc(isUsdAccount(a)?"Portfolio":a.type==="หุ้น THB"?"THB":a.type)}</span><span class="account-scope-text">${translateText(a.scope==="stocks"?"บัญชีหุ้น":a.scope==="business"?"ธุรกิจ":"ส่วนตัว")}</span><span class="account-owner-text">เจ้าของ: ${esc(a.owner||"ยังไม่ระบุ")}</span></div></div></article>`}).join(""):`<div class="empty account-empty">ยังไม่มีบัญชี</div>`}</div>`;}
 if(id==="debts"){const totals=db.debts.map(d=>debtTransactionTotals(d));return `<h2>หนี้สิน</h2><div class="subline">คำนวณยอดหนี้จากธุรกรรมในหมวดหนี้สินและหัวข้อย่อยที่เชื่อมโยงกัน</div><div class="metric-grid">${metric("ยอดหนี้ปัจจุบัน",money(totals.reduce((sum,d)=>sum+d.principal,0)),"","hand-coins")}${metric("ยอดคงเหลือที่ต้องจ่าย",money(totals.reduce((sum,d)=>sum+d.remaining,0)),"negative","wallet")}${metric("ค่างวดต่อเดือน",money(db.debts.reduce((sum,d)=>sum+Number(d.payment||0),0)),"")}${metric("จำนวนรายการ",db.debts.length+" รายการ","")}</div><div class="section-title"><h3>รายการหนี้</h3><button class="btn primary" data-add="debt">＋ เพิ่มรายการหนี้</button></div>${db.debts.map(d=>{const debtChild=debtChildFor(d);const debtName=debtChild?.name||d.name;const {principal,paid,remaining}=debtTransactionTotals(d);const paidPercent=principal>0?Math.max(0,Math.min(100,paid/principal*100)):0;return `<div class="budget-row debt-card"><div class="debt-card-top"><div class="debt-card-title"><b>${esc(debtName)}</b><span class="debt-due">ครบกำหนด ${esc(d.due)}</span></div><button class="debt-delete" data-debt-delete="${d.id}" title="ลบรายการนี้: ${esc(d.name)}" aria-label="ลบรายการนี้">×</button></div><div class="debt-balance-label">ยอดคงเหลือที่ต้องจ่าย</div><div class="debt-remaining">${money(remaining)}</div><div class="debt-progress-track"><i style="width:${paidPercent}%;background-size:${paidPercent>0?10000/paidPercent:100}% 100%"></i></div><div class="debt-progress-meta"><span>ชำระแล้ว ${Math.round(paidPercent)}%</span><span>เหลือ ${Math.round(100-paidPercent)}%</span></div><div class="debt-details"><div><small>ยอดหนี้ตั้งต้น</small><b>${money(principal)}</b></div><div><small>ชำระไปแล้ว</small><b>${money(paid)}</b></div><div><small>ค่างวด / เดือน</small><b>${money(d.payment)}</b></div><div><small>${translateText("งวดที่เหลือ")}</small><b>${Number(d.payment)>0?`${Math.ceil(remaining/Number(d.payment))} ${uiLanguage==="en"?"Inst.":"งวด"}`:"—"}</b></div></div></div>`}).join("")}`;}
  if(id==="business"){const year=financialYear(),sales=total("income","business",year),costs=total("expense","business",year);const rows=db.transactions.filter(t=>t.scope==="business"&&String(t.date||"").slice(0,4)===String(year)).slice().sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||String(b.time||"").localeCompare(String(a.time||"")));return `<h2>การเงินร้านค้า</h2><div class="subline">ภาพรวมรายรับ ต้นทุน และกำไรจากรายการธุรกิจ</div><div class="dashboard-year-toolbar">${financialYearSelect()}</div><div class="metric-grid">${metric("ยอดขาย",money(sales),"positive")}${metric("ต้นทุน/ค่าใช้จ่าย",money(costs),"negative")}${metric("กำไรสุทธิ",money(sales-costs),sales-costs>=0?"positive":"negative",sales-costs>=0?"trending-up":"trending-down")}</div><div class="section-title"><h3>รายการธุรกิจ</h3><button class="btn" data-open="transactions">จัดการธุรกรรม</button></div><div data-business-table data-page="1">${transactionPageMarkup(rows,1,10,false)}</div>`}
}
function subcategoryOptions(){return (db.categories||[]).flatMap(group=>(group.children||[]).map(child=>({id:child.id,categoryId:group.id,label:group.name+" / "+child.name,name:child.name,scope:group.id==="cg3"||group.name==="ค่าใช้จ่ายร้านค้า"?"business":"personal"})))}
function subcategoryInfo(id,record=null){for(const group of db.categories||[]){const child=(group.children||[]).find(item=>String(item.id)===String(id));if(child)return {categoryId:group.id,subcategoryId:child.id,group:group.name,color:group.color||"#64748b",child:child.name,scope:group.id==="cg3"||group.name==="ค่าใช้จ่ายร้านค้า"?"business":"personal"}}if(record?.subcategoryName||record?.categoryName)return {categoryId:record.categoryId||"",subcategoryId:id||"",group:record.categoryName||"หมวดหมู่เดิม",color:record.categoryColor||"#64748b",child:record.subcategoryName||"ไม่ระบุ",scope:record.scope||"personal"};return {categoryId:"",subcategoryId:"",group:"ไม่ระบุ",color:"#64748b",child:"ไม่ระบุ",scope:"personal"}}
function createDemoTransactions(){
 const pick=(groupId,name)=>{
  const group=(db.categories||[]).find(item=>item.id===groupId);
  const child=(group?.children||[]).find(item=>item.name===name)||(group?.children||[])[0];
  return child?{categoryId:group.id,subcategoryId:child.id}:null;
 };
 const shop=(db.categories||[]).find(group=>group.id==="cg3"||group.name==="ค่าใช้จ่ายร้านค้า");
 const templates=[
  {description:"ซื้ออาหารกลางวัน",amount:120,type:"expense",groupId:"pc1",subcategory:"อาหาร",scope:"personal",accountId:"a1",time:"12:15"},
  {description:"ซื้อกาแฟ",amount:75,type:"expense",groupId:"pc8",subcategory:"กาแฟและขนม",scope:"personal",accountId:"a1",time:"09:20"},
  {description:"เติมน้ำมันรถ",amount:1200,type:"expense",groupId:"pc5",subcategory:"ค่าน้ำมัน",scope:"personal",accountId:"a2",time:"17:45"},
  {description:"ค่าอาหารเย็น",amount:180,type:"expense",groupId:"pc1",subcategory:"อาหาร",scope:"personal",accountId:"a1",time:"19:10"},
  {description:"ค่าอินเทอร์เน็ตบ้าน",amount:590,type:"expense",groupId:"pc1",subcategory:"อินเทอร์เน็ต",scope:"personal",accountId:"a2",time:"10:00"},
  {description:"ขายเสื้อผ้าออนไลน์",amount:1590,type:"income",groupId:shop?.id,subcategory:"รายได้",scope:"business",accountId:"a3",time:"13:20"},
  {description:"ซื้อบรรจุภัณฑ์",amount:320,type:"expense",groupId:shop?.id,subcategory:"บรรจุภัณฑ์",scope:"business",accountId:"a4",time:"11:10"},
  {description:"สั่งซื้อสินค้าเข้าร้าน",amount:2450,type:"expense",groupId:shop?.id,subcategory:"ต้นทุนสินค้า",scope:"business",accountId:"a3",time:"14:30"},
  {description:"ค่าขนส่งพัสดุ",amount:85,type:"expense",groupId:shop?.id,subcategory:"ค่าขนส่ง",scope:"business",accountId:"a4",time:"16:05"},
  {description:"ขายเสื้อผ้าผ่านออนไลน์",amount:890,type:"income",groupId:shop?.id,subcategory:"รายได้",scope:"business",accountId:"a3",time:"20:15"}
 ];
 const demoMonth=bangkokNow(),start=new Date(demoMonth.getFullYear(),demoMonth.getMonth()-1,1);
 const samples=Array.from({length:50},(_,index)=>{
  const template=templates[index%templates.length],day=new Date(start);
  day.setDate(Math.max(1,day.getDate()-Math.floor(index/5)));
  const dateKey=[day.getFullYear(),String(day.getMonth()+1).padStart(2,"0"),String(day.getDate()).padStart(2,"0")].join("-");
  return {...template,id:"demo-tx-"+(index+1),date:dateKey};
 });
 return samples.map(sample=>{
  const ref=sample.groupId?pick(sample.groupId,sample.subcategory):null;
  if(!ref?.subcategoryId)return null;
  return {id:sample.id,description:sample.description,amount:sample.amount,type:sample.type,subcategoryId:ref.subcategoryId,scope:sample.scope,accountId:sample.accountId,date:sample.date,time:sample.time};
 }).filter(Boolean);
}

function importTwoMonthDemoData(){
 const accounts=(db.accounts||[]).filter(account=>account.scope!=="stocks"&&!isUsdAccount(account));
 const options=subcategoryOptions();
 if(!accounts.length||!options.length){toast("กรุณาเพิ่มบัญชีและหมวดหมู่ก่อนนำเข้าข้อมูลตัวอย่าง");return}
 const existing=new Set((db.transactions||[]).map(item=>String(item.id)));
 const descriptions={personalExpense:["[ตัวอย่าง] ซื้ออาหารกลางวัน","[ตัวอย่าง] ซื้อกาแฟ","[ตัวอย่าง] เติมน้ำมันรถ","[ตัวอย่าง] ซื้อของใช้ในบ้าน","[ตัวอย่าง] ค่าอินเทอร์เน็ต","[ตัวอย่าง] ค่าเดินทาง","[ตัวอย่าง] ซื้อยาและเวชภัณฑ์","[ตัวอย่าง] รับประทานอาหารกับครอบครัว"],businessExpense:["[ตัวอย่าง] ซื้อวัตถุดิบ","[ตัวอย่าง] ค่าบรรจุภัณฑ์","[ตัวอย่าง] ค่าขนส่งสินค้า","[ตัวอย่าง] ค่าโฆษณาออนไลน์","[ตัวอย่าง] ซื้อสินค้าเข้าร้าน"],personalIncome:["[ตัวอย่าง] เงินเดือน","[ตัวอย่าง] รับเงินคืน","[ตัวอย่าง] รายได้พิเศษ"],businessIncome:["[ตัวอย่าง] รับชำระเงินจากลูกค้า","[ตัวอย่าง] ยอดขายออนไลน์","[ตัวอย่าง] รับเงินจากการขายสินค้า"]};
 const now=bangkokNow(),start=new Date(now.getFullYear(),now.getMonth()-2,1),end=new Date(now.getFullYear(),now.getMonth(),0),samples=[],dayCount=Math.round((end-start)/86400000)+1;
 for(let i=0;i<dayCount;i++){
  const date=new Date(start);date.setDate(start.getDate()+i);
  const dateKey=date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
  const business=i%4===3&&accounts.some(a=>a.scope==="business"),scope=business?"business":"personal";
  const account=accounts.find(a=>a.scope===scope)||accounts[0],resolvedScope=account.scope==="business"?"business":"personal";
  const scoped=options.filter(option=>option.scope===resolvedScope),usable=scoped.length?scoped:options;
  const income=i%7===0||(business&&i%3===0),incomeOptions=usable.filter(option=>/รายได้|เงินเดือน|ขาย|รับเงิน/i.test(option.name||option.label||""));
  const choices=income&&incomeOptions.length?incomeOptions:usable,category=choices[i%choices.length];
  const labels=business?(income?descriptions.businessIncome:descriptions.businessExpense):(income?descriptions.personalIncome:descriptions.personalExpense);
  const amounts=income?(business?[890,1250,1590,2350,3200]:[18000,850,1200,2500]):(business?[180,320,450,890,2450]:[65,95,120,180,290,590,1200]);
  const id="demo-"+start.getFullYear()+"-"+String(start.getMonth()+1).padStart(2,"0")+"-"+String(i+1).padStart(3,"0");if(existing.has(id))continue;
  samples.push({id,description:labels[i%labels.length],amount:amounts[i%amounts.length],type:income?"income":"expense",subcategoryId:category.id,scope:resolvedScope,accountId:account.id,date:dateKey,time:String(8+(i*7)%13).padStart(2,"0")+":"+String((i*17)%60).padStart(2,"0")});
 }
 if(!samples.length){toast("มีข้อมูลตัวอย่างชุดนี้อยู่แล้ว");return}
 const dateRange=start.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"})+" ถึง "+end.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"});
 confirmAction("นำเข้าข้อมูลตัวอย่าง 2 เดือน","ระบบจะเพิ่มธุรกรรมตัวอย่าง "+samples.length+" รายการ ตั้งแต่ "+dateRange+" โดยใช้บัญชีและหมวดหมู่ที่มีอยู่ ข้อมูลเดิมจะไม่ถูกลบหรือแก้ไข",()=>{
  db.transactions=[...(db.transactions||[]),...samples];persist().then(saved=>{if(saved)drawWindows()});
 },"เพิ่มข้อมูลตัวอย่างเรียบร้อยแล้ว");
}
function removeTwoMonthDemoData(){
 const demoPattern=/^demo-(?:2026-\d{3}|\d{4}-\d{2}-\d{3})$/;
 const demoCount=(db.transactions||[]).filter(item=>demoPattern.test(String(item.id||""))).length;
 if(!demoCount){toast("ไม่พบข้อมูลตัวอย่าง 2 เดือน");return}
 confirmAction("ลบข้อมูลตัวอย่าง 2 เดือน","ระบบจะลบเฉพาะธุรกรรมตัวอย่าง "+demoCount+" รายการ (เฉพาะรหัสข้อมูลตัวอย่าง) ข้อมูลธุรกรรมอื่นจะไม่ถูกลบ",()=>{
  db.transactions=(db.transactions||[]).filter(item=>!demoPattern.test(String(item.id||"")));
  persist().then(saved=>{if(saved)drawWindows()});
 },"ลบข้อมูลตัวอย่างเรียบร้อยแล้ว");
}
function defaultSubcategoryId(scope){const options=subcategoryOptions().filter(item=>item.scope===(scope||"personal"));return options[0]?.id||subcategoryOptions()[0]?.id||""}
function normalizeTransaction(item){if(item.currency==="USD"||item.stockTradeId){item.scope="stocks";return item}const options=subcategoryOptions();const legacyChildId=item.subcategoryId||options.find(option=>String(option.id)===String(item.categoryId))?.id;const match=options.find(option=>option.name===item.category||option.label===item.category);const resolved=subcategoryInfo(legacyChildId||match?.id||defaultSubcategoryId(item.scope));item.subcategoryId=resolved.subcategoryId;delete item.categoryId;delete item.category;const account=(db.accounts||[]).find(entry=>String(entry.id)===String(item.accountId));if(account)item.scope=account.scope==="business"?"business":"personal";else if(!item.scope)item.scope=resolved.scope;return item}
function metric(label,val,cls,iconKey){return `<div class="metric">${iconKey?`<span class="metric-icon" aria-hidden="true">${semanticIcon(iconKey)}</span>`:""}<small>${label}</small><strong class="${cls}">${val}</strong></div>`}
function transactionTable(items,actions){return `<div class="table-wrap"><table><thead><tr><th>รายการ</th><th>หมวดหมู่</th><th>บัญชี</th><th>วันที่</th><th>เวลา</th><th>ประเภท</th><th>จำนวนเงิน</th></tr></thead><tbody>${items.length?items.map(t=>{const account=db.accounts.find(a=>String(a.id)===String(t.accountId)),transfer=t.type==="transfer",stock=t.currency==="USD"||Boolean(t.stockTradeId);return `<tr><td class="tx-description-cell">${actions?(stock?`<button type="button" class="tx-delete-btn tx-delete-hidden" data-tx-delete="${t.id}" aria-label="ลบธุรกรรม ${esc(t.description)}" title="ลบธุรกรรม ${esc(t.description)}" disabled tabindex="-1" aria-hidden="true">×</button>`:`<button type="button" class="tx-delete-btn" data-tx-delete="${t.id}" aria-label="ลบธุรกรรม ${esc(t.description)}" title="ลบธุรกรรม ${esc(t.description)}">×</button>`):""}<span>${esc(t.description)}</span></td><td>${stock?"Portfolio":transfer?"—":(()=>{const category=subcategoryInfo(t.subcategoryId,t);return `<span class="tx-category"><span class="tx-category-dot" aria-hidden="true" style="--dot-color:${esc(category.color)};background:${esc(category.color)}"></span><span>${esc(category.child)}</span></span>`})()}</td><td><span class="tx-account-name">${transfer?`${esc(db.accounts.find(a=>String(a.id)===String(t.fromAccountId||t.accountId))?.name||"ไม่ระบุบัญชี")} → ${esc(db.accounts.find(a=>String(a.id)===String(t.toAccountId))?.name||"ไม่ระบุบัญชี")}`:esc(account?.name||"ไม่ระบุบัญชี")}<small class="account-scope-text">${translateText(t.scope==="stocks"?"บัญชีหุ้น":t.scope==="business"?"ธุรกิจ":"ส่วนตัว")}</small></span></td><td>${esc(formatDateDisplay(t.date))}</td><td>${esc(t.time||"—")}</td><td><span class="tx-type ${t.type}">${t.type==="income"?"รายรับ":transfer?"โอนเงิน":"รายจ่าย"}</span></td><td class="amount ${transfer?"":t.type}">${stock?"$"+Number(t.amount||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}):money(t.amount)}</td></tr>`}).join(""):`<tr><td class="empty" colspan="7">ยังไม่มีรายการ</td></tr>`}</tbody></table></div>`}
function transactionPageMarkup(items,page,pageSize=10,actions=true){
 const total=items.length,pages=Math.max(1,Math.ceil(total/pageSize));
 const current=Math.max(1,Math.min(pages,Number(page)||1)),start=(current-1)*pageSize;
 const rows=items.slice(start,start+pageSize);
 const previousLabel=uiLanguage==="en"?"Previous page":"หน้าก่อนหน้า",nextLabel=uiLanguage==="en"?"Next page":"หน้าถัดไป";
 return `${transactionTable(rows,actions)}<div class="transaction-pagination"><div class="transaction-page-controls"><button type="button" class="transaction-page-btn" data-tx-page="${current-1}" ${current===1?"disabled":""} aria-label="${previousLabel}" title="${previousLabel}">‹</button><span class="transaction-page-status" aria-live="polite"><input class="transaction-page-input" type="number" min="1" max="${pages}" value="${current}" data-tx-page-input aria-label="${uiLanguage==="en"?"Go to page":"ไปยังหน้า"}">/${pages}</span><button type="button" class="transaction-page-btn" data-tx-page="${current+1}" ${current===pages?"disabled":""} aria-label="${nextLabel}" title="${nextLabel}">›</button></div></div>`;
}
function bindTransactionDeleteMenus(container){
 $$(".tx-delete-btn[data-tx-delete]",container).forEach(button=>button.onclick=e=>{
  e.stopPropagation();const id=button.dataset.txDelete,name=db.transactions.find(t=>String(t.id)===String(id))?.description||"รายการนี้";
  confirmAction("ยืนยันการลบธุรกรรม",`ต้องการลบ “${name}” ใช่หรือไม่?`,()=>{db.transactions=db.transactions.filter(t=>String(t.id)!==String(id));persist();drawWindows()},"ลบธุรกรรมเรียบร้อยแล้ว",true);
 });
}
function filterBusinessTransactions(win,page){
 const table=$("[data-business-table]",win);if(!table)return;
 const year=financialYear();const items=db.transactions.filter(t=>t.scope==="business"&&String(t.date||"").slice(0,4)===String(year)).slice().sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||String(b.time||"").localeCompare(String(a.time||"")));
 const current=page??Number(table.dataset.page||1);table.dataset.page=String(current);table.innerHTML=transactionPageMarkup(items,current,10,false);
}
function bindWindows(scope=null){
 const host=scope||$("#windows");
 bindStockWindow(host,db,persist,toast,drawWindows,uiLanguage);
 bindAllocationGame(host,db,persist,toast,drawWindows,uiLanguage,refreshCloudWorkspace);
 const calendarHost=$("#app");
 calendarHost.removeEventListener("click",calendarHost._calendarClickHandler);
 calendarHost._calendarClickHandler=async e=>{let target=e.target.closest("[data-calendar-menu-toggle],[data-calendar-day-menu-toggle],[data-calendar-copy-day],[data-calendar-paste-day],[data-calendar-clear-day],[data-calendar-toggle-holiday],[data-calendar-complete],[data-calendar-prev],[data-calendar-next],[data-calendar-day-prev],[data-calendar-day-next],[data-calendar-today],[data-calendar-picker-toggle],[data-calendar-picker-month],[data-calendar-picker-day],[data-calendar-picker-today],[data-calendar-day],[data-calendar-add],[data-calendar-copy-cancel],[data-calendar-cancel],[data-calendar-edit],[data-calendar-delete],[data-calendar-toggle-cancel]");if(!target&&e.target.matches("[data-calendar-backdrop]"))target=e.target;if(calendarPickerOpen&&!e.target.closest(".calendar-date-picker")){calendarPickerOpen=false;calendarHost.querySelector("[data-calendar-picker-panel]")?.setAttribute("hidden","");calendarHost.querySelector("[data-calendar-picker-toggle]")?.setAttribute("aria-expanded","false");}if(!target||!calendarHost.contains(target))return;
  if(target.hasAttribute("data-calendar-picker-toggle")){e.preventDefault();calendarPickerOpen=!calendarPickerOpen;if(calendarPickerOpen){const [y,m]=calendarSelectedDate.split("-").map(Number);calendarPickerViewDate=new Date(y,m-1,1);}drawCalendarWindow();return;}
  if(target.hasAttribute("data-calendar-picker-month")){e.preventDefault();calendarPickerViewDate=new Date(calendarPickerViewDate.getFullYear(),calendarPickerViewDate.getMonth()+Number(target.dataset.calendarPickerMonth),1);drawCalendarWindow();return;}
  if(target.hasAttribute("data-calendar-picker-day")){e.preventDefault();calendarSelectedDate=target.dataset.calendarPickerDay;const [y,m]=calendarSelectedDate.split("-").map(Number);calendarViewDate=new Date(y,m-1,1);calendarPickerOpen=false;drawCalendarWindow();return;}
  if(target.hasAttribute("data-calendar-picker-today")){e.preventDefault();calendarSelectedDate=calendarDateKey(bangkokNow());const [y,m]=calendarSelectedDate.split("-").map(Number);calendarViewDate=new Date(y,m-1,1);calendarPickerViewDate=new Date(y,m-1,1);calendarPickerOpen=false;drawCalendarWindow();return;}
  if(target.hasAttribute("data-calendar-copy-day")||target.hasAttribute("data-calendar-paste-day")||target.hasAttribute("data-calendar-clear-day")||target.hasAttribute("data-calendar-toggle-holiday")){e.preventDefault();e.stopPropagation();const pop=target.closest(".calendar-day-mini-menu-pop");if(pop){pop.hidden=true;pop.parentElement.querySelector("[data-calendar-day-menu-toggle]")?.setAttribute("aria-expanded","false");}}if(target.hasAttribute("data-calendar-complete")){e.preventDefault();e.stopPropagation();const id=target.dataset.calendarComplete,item=(db.appointments||[]).find(v=>String(v.id)===String(id));if(!item||item.cancelled)return;const previous=db.appointments;const completed=item.completed!==true;db.appointments=previous.map(v=>String(v.id)===String(id)?{...v,completed,completedAt:completed?new Date().toISOString():null}:v);if(!await persist()){db.appointments=previous;return;}drawCalendarWindow();return;}
  if(target.hasAttribute("data-calendar-menu-toggle")||target.hasAttribute("data-calendar-day-menu-toggle")){e.preventDefault();e.stopPropagation();const isDayMenu=target.hasAttribute("data-calendar-day-menu-toggle"),pop=target.parentElement.querySelector(isDayMenu?".calendar-day-mini-menu-pop":".calendar-day-event-menu-pop");if(pop){pop.hidden=!pop.hidden;target.setAttribute("aria-expanded",String(!pop.hidden));}return;}
  if(target.hasAttribute("data-calendar-toggle-holiday")){e.preventDefault();e.stopPropagation();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}const holidayDate=target.dataset.calendarToggleHoliday,previous=Array.isArray(db.calendarHolidays)?db.calendarHolidays:[],isHoliday=previous.includes(holidayDate);db.calendarHolidays=isHoliday?previous.filter(value=>value!==holidayDate):[...previous,holidayDate];if(!await persist()){db.calendarHolidays=previous;return;}drawCalendarWindow();toast(isHoliday?"ยกเลิกวันหยุดแล้ว":"กำหนดวันหยุดแล้ว");return;}
  if(target.hasAttribute("data-calendar-edit")||target.hasAttribute("data-calendar-delete")||target.hasAttribute("data-calendar-toggle-cancel")){e.preventDefault();e.stopPropagation();target.closest(".calendar-day-event-menu-pop")?.setAttribute("hidden","");}
  if(target.hasAttribute("data-calendar-day-prev")||target.hasAttribute("data-calendar-day-next")){const [year,month,day]=calendarSelectedDate.split("-").map(Number);const step=target.hasAttribute("data-calendar-day-prev")?-1:1;const nextDate=new Date(year,month-1,day+step);calendarSelectedDate=calendarDateKey(nextDate);calendarViewDate=new Date(nextDate.getFullYear(),nextDate.getMonth(),1);}
  else if(target.hasAttribute("data-calendar-prev"))calendarViewDate=new Date(calendarViewDate.getFullYear(),calendarViewDate.getMonth()-1,1);
  else if(target.hasAttribute("data-calendar-next"))calendarViewDate=new Date(calendarViewDate.getFullYear(),calendarViewDate.getMonth()+1,1);
  else if(target.hasAttribute("data-calendar-today")){calendarViewDate=bangkokNow();calendarSelectedDate=calendarDateKey(bangkokNow());}
  else if(target.hasAttribute("data-calendar-day")){calendarSelectedDate=target.dataset.calendarDay;const [y,m]=calendarSelectedDate.split("-").map(Number);calendarViewDate=new Date(y,m-1,1);calendarFormOpen=true;calendarEditingId=null;}
  else if(target.hasAttribute("data-calendar-add")){calendarFormOpen=true;calendarEditingId=null;}
  else if(target.hasAttribute("data-calendar-copy-day")){e.preventDefault();e.stopPropagation();const sourceDate=target.dataset.calendarCopyDay,sourceEvents=(db.appointments||[]).filter(item=>item.date===sourceDate);if(!sourceEvents.length){toast("วันที่เลือกไม่มีนัดหมายให้คัดลอก");return;}calendarCopySourceDate=sourceDate;drawCalendarWindow();toast("เลือกนัดหมายแล้ว เลือกวันที่ต้องการวาง");return;}
  else if(target.hasAttribute("data-calendar-clear-day")){e.preventDefault();e.stopPropagation();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}const clearDate=target.dataset.calendarClearDay,previous=db.appointments||[],dayEvents=previous.filter(item=>item.date===clearDate);if(!dayEvents.length){toast("วันนี้ไม่มีนัดหมายให้ล้าง");return;}const displayDate=clearDate.split("-").reverse().join("/");confirmAction("ยืนยันการล้างนัดหมายทั้งวัน",`ต้องการลบนัดหมายทั้งหมด ${dayEvents.length} รายการ ของวันที่ ${displayDate} ใช่หรือไม่?`,async()=>{db.appointments=previous.filter(item=>item.date!==clearDate);if(!await persist()){db.appointments=previous;return;}drawCalendarWindow();},"ล้างนัดหมายทั้งวันเรียบร้อยแล้ว",true);return;}
  else if(target.hasAttribute("data-calendar-paste-day")){e.preventDefault();e.stopPropagation();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}const targetDate=target.dataset.calendarPasteDay,sourceDate=calendarCopySourceDate,source=(db.appointments||[]).filter(item=>item.date===sourceDate);if(!sourceDate||!source.length){calendarCopySourceDate=null;drawCalendarWindow();toast("ไม่พบข้อมูลต้นทางสำหรับวาง");return;}if(targetDate===sourceDate)return;const previous=db.appointments||[],now=new Date().toISOString(),copies=source.map(item=>({...item,id:uid(),date:targetDate,completed:false,completedAt:null,cancelled:false,cancelledAt:null,createdAt:now,updatedAt:now}));db.appointments=[...previous,...copies];if(!await persist()){db.appointments=previous;return;}calendarSelectedDate=targetDate;const [year,month]=targetDate.split("-").map(Number);calendarViewDate=new Date(year,month-1,1);drawCalendarWindow();toast("วางนัดหมายทั้งหมดแล้ว");return;}
  else if(target.hasAttribute("data-calendar-cancel")||(target.hasAttribute("data-calendar-backdrop")&&e.target===target)){calendarFormOpen=false;calendarEditingId=null;}
  else if(target.hasAttribute("data-calendar-edit")){calendarFormOpen=true;calendarEditingId=target.dataset.calendarEdit;}
  else if(target.hasAttribute("data-calendar-toggle-cancel")){const id=target.dataset.calendarToggleCancel,item=(db.appointments||[]).find(v=>String(v.id)===String(id));if(!item)return;const restoring=item.cancelled===true;confirmAction(restoring?"คืนสถานะนัดหมาย":"ยืนยันการยกเลิกนัดหมาย",restoring?`ต้องการคืนสถานะนัดหมาย “${item.title}” ใช่หรือไม่?`:`ต้องการยกเลิกนัดหมาย “${item.title}” ใช่หรือไม่?`,async()=>{const previous=db.appointments;db.appointments=previous.map(v=>String(v.id)===String(id)?{...v,cancelled:!restoring,cancelledAt:restoring?null:new Date().toISOString()}:v);if(!await persist()){db.appointments=previous;return;}drawCalendarWindow();},restoring?"คืนสถานะนัดหมายแล้ว":"ยกเลิกนัดหมายแล้ว",true);return;}
  else if(target.hasAttribute("data-calendar-delete")){const id=target.dataset.calendarDelete,item=(db.appointments||[]).find(v=>String(v.id)===String(id));if(!item)return;confirmAction("ยืนยันการลบนัดหมาย",`ต้องการลบนัดหมาย “${item.title}” ใช่หรือไม่?`,async()=>{const previous=db.appointments;db.appointments=previous.filter(v=>String(v.id)!==String(id));if(!await persist())db.appointments=previous;drawCalendarWindow();},"ลบนัดหมายเรียบร้อยแล้ว",true);return;}
  if(target.hasAttribute("data-calendar-add")||target.hasAttribute("data-calendar-edit"))drawCalendarFormOnly();
  else if(target.hasAttribute("data-calendar-cancel")||target.hasAttribute("data-calendar-backdrop"))$("#windows [data-window='calendar']")?.querySelectorAll(".calendar-dialog-backdrop").forEach(backdrop=>backdrop.remove());
  else drawCalendarWindow();
  if(calendarFormOpen)requestAnimationFrame(()=>calendarHost.querySelector('[data-calendar-form] input[name="title"]')?.focus({preventScroll:true}));
 };
 calendarHost.addEventListener("click",calendarHost._calendarClickHandler);

 calendarHost.removeEventListener("keydown",calendarHost._calendarKeyHandler);
 calendarHost._calendarKeyHandler=e=>{const copy=e.target.closest("[data-calendar-copy-day],[data-calendar-paste-day],[data-calendar-clear-day],[data-calendar-day-menu-toggle]");if(copy&&calendarHost.contains(copy)&&(e.key===" "||e.key==="Enter")){e.preventDefault();copy.click();return;}const check=e.target.closest("[data-calendar-complete]");if(!check||!calendarHost.contains(check)||!(e.key===" "||e.key==="Enter"))return;e.preventDefault();check.click();};
 calendarHost.addEventListener("keydown",calendarHost._calendarKeyHandler);
 calendarHost.removeEventListener("submit",calendarHost._calendarSubmitHandler);
 calendarHost._calendarSubmitHandler=async e=>{const copyForm=e.target.closest("[data-calendar-copy-form]");if(copyForm&&calendarHost.contains(copyForm)){e.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}const targetDate=String(new FormData(copyForm).get("targetDate")||"").trim(),sourceDate=calendarCopySourceDate;if(!/^\d{4}-\d{2}-\d{2}$/.test(targetDate)){toast("กรุณาเลือกวันที่ปลายทาง");return;}const [year,month,day]=targetDate.split("-").map(Number),parsed=new Date(year,month-1,day);if(parsed.getFullYear()!==year||parsed.getMonth()!==month-1||parsed.getDate()!==day){toast("วันที่ปลายทางไม่ถูกต้อง");return;}if(targetDate===sourceDate){toast("วันที่ปลายทางต้องไม่ตรงกับวันที่ต้นทาง");return;}const source=(db.appointments||[]).filter(item=>item.date===sourceDate);if(!source.length){toast("วันที่ต้นทางไม่มีนัดหมายให้คัดลอก");calendarCopyOpen=false;drawCalendarWindow();return;}const previous=db.appointments||[],now=new Date().toISOString(),copies=source.map(item=>({...item,id:uid(),date:targetDate,completed:false,completedAt:null,cancelled:false,cancelledAt:null,createdAt:now,updatedAt:now}));db.appointments=[...previous,...copies];if(!await persist()){db.appointments=previous;return;}calendarCopyOpen=false;calendarSelectedDate=targetDate;calendarViewDate=new Date(year,month-1,1);drawCalendarWindow();toast("คัดลอกนัดหมายทั้งหมดแล้ว");return;}const form=e.target.closest("[data-calendar-form]");if(!form||!calendarHost.contains(form))return;e.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}const values=Object.fromEntries(new FormData(form).entries()),title=String(values.title||"").trim(),dateMatch=String(values.dateDisplay||"").trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!title||!dateMatch){toast("กรุณาระบุหัวข้อและวันที่ในรูปแบบ วัน/เดือน/ปี");return;}const [,day,month,year]=dateMatch,dateValue=`${year}-${month}-${day}`,parsedDate=new Date(Number(year),Number(month)-1,Number(day));if(parsedDate.getFullYear()!==Number(year)||parsedDate.getMonth()!==Number(month)-1||parsedDate.getDate()!==Number(day)){toast("วันที่ไม่ถูกต้อง กรุณาตรวจสอบวัน เดือน ปี");return;}const previous=db.appointments||[],id=calendarEditingId||uid(),record={id,title,kind:values.kind==="expense"?"expense":"general",...(values.kind==="expense"&&String(values.amount||"").trim()!==""?{amount:Math.max(0,Number(values.amount)||0)}:{}),date:dateValue,time:String(values.time||""),location:String(values.location||"").trim(),notes:String(values.notes||"").trim(),color:/^#[0-9a-fA-F]{6}$/.test(String(values.color||""))?String(values.color):"#38bdf8",updatedAt:new Date().toISOString()};const submitButton=form.querySelector('button[type="submit"]');if(submitButton?.disabled)return;if(submitButton)submitButton.disabled=true;db.appointments=calendarEditingId?previous.map(item=>{if(String(item.id)!==String(id))return item;const {repeat,...cleanItem}=item;return {...cleanItem,...record};}):[...previous,record];if(!await persist()){db.appointments=previous;if(submitButton)submitButton.disabled=false;return;}calendarSelectedDate=record.date;const [y,m]=record.date.split("-").map(Number);calendarViewDate=new Date(y,m-1,1);calendarFormOpen=false;calendarEditingId=null;drawCalendarWindow();};
 calendarHost.addEventListener("submit",calendarHost._calendarSubmitHandler);
 host.removeEventListener("click",host._categoryAddChildHandler);
 host._categoryAddChildHandler=e=>{
  const button=e.target.closest("[data-category-add-child]");
  if(!button||!host.contains(button))return;
  e.preventDefault();e.stopPropagation();
  const groupId=String(button.dataset.categoryAddChild||"");
  const group=(db.categories||[]).find(item=>String(item.id)===groupId);
  if(!group){toast("ไม่พบหมวดหมู่หลักที่ต้องการเพิ่มรายการ");return;}
  showDialog("เพิ่มหมวดหมู่ย่อย",[["name","ชื่อหมวดหมู่ย่อย","text"]],async v=>{
   try{
    const name=String(v.name||"").trim();
    if(!name){toast("กรุณาระบุชื่อหมวดหมู่ย่อย");return;}
    if((db.categories||[]).some(g=>(Array.isArray(g.children)?g.children:Object.values(g.children||{})).some(c=>String(c.name||"").trim().toLowerCase()===name.toLowerCase()))){toast("มีหมวดหมู่ย่อยนี้อยู่แล้ว");return;}
    if(!cloudReady||!currentUser||!firebaseServices?.db){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}
    const previousChildren=group.children;
    const existing=Array.isArray(group.children)?group.children.slice():Object.values(group.children||{});
    const keywords=buildCategoryKeywords(name);
    const child={id:uid(),name,characters:keywords.characters,words:splitCategoryWords(v.words??keywords.words.join(", "))};
    if(group.priorityId!==undefined)child.priorityId=group.priorityId;
    existing.push(child);
    group.children=existing;
    if(!await persist()){
     group.children=previousChildren;
     return;
    }
    drawWindows();
   }catch(error){
    console.error("Add subcategory failed:",error);
    toast("เพิ่มหมวดหมู่ย่อยไม่สำเร็จ");
   }
  });
 };
 host.addEventListener("click",host._categoryAddChildHandler);
 bindCustomSelects(host);
 bindTransactionDeleteMenus(host);
 $$("[data-business-table]",host).forEach(table=>{
  table.addEventListener("click",e=>{const button=e.target.closest("[data-tx-page]");if(!button||button.disabled)return;filterBusinessTransactions(table.closest("[data-window]"),Number(button.dataset.txPage));});
  table.addEventListener("change",e=>{if(e.target.matches("[data-tx-page-input]"))filterBusinessTransactions(table.closest("[data-window]"),Number(e.target.value)||1);});
  table.addEventListener("keydown",e=>{if(e.target.matches("[data-tx-page-input]")&&e.key==="Enter"){e.preventDefault();filterBusinessTransactions(table.closest("[data-window]"),Number(e.target.value)||1);}});
 });
   host.querySelectorAll("[data-financial-year]").forEach(select=>select.onchange=()=>{financialYearSelection=Number(select.value)||bangkokNow().getFullYear();drawWindows()});
 host.querySelectorAll("[data-overview-day-prev]").forEach(button=>button.onclick=()=>{const key=overviewSelectedDate||calendarDateKey(bangkokNow()),[y,m,d]=key.split("-").map(Number),date=new Date(y,m-1,d-1);overviewSelectedDate=calendarDateKey(date);drawWindows()});
 host.querySelectorAll("[data-overview-day-next]").forEach(button=>button.onclick=()=>{const today=calendarDateKey(bangkokNow()),key=overviewSelectedDate||today,[y,m,d]=key.split("-").map(Number),date=new Date(y,m-1,d+1),next=calendarDateKey(date);if(next<=today){overviewSelectedDate=next;drawWindows()}});
 host.querySelectorAll("[data-overview-day-today]").forEach(button=>button.onclick=()=>{overviewSelectedDate=calendarDateKey(bangkokNow());drawWindows()});
 host.querySelectorAll("[data-payment-month]").forEach(input=>input.onchange=()=>{if(/^\d{4}-\d{2}$/.test(input.value)){paymentPlannerMonth=input.value;drawWindows()}});
 host.querySelectorAll("[data-workspace-dialog-open]").forEach(button=>button.onclick=()=>{const form=host.querySelector(button.dataset.workspaceDialogOpen);if(form)openWorkspaceFormDialog(button,form,button.dataset.dialogTitle||"เพิ่มข้อมูล")});
  host.querySelectorAll("[data-payment-form]").forEach(form=>form.onsubmit=async event=>{
  event.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}
  const values=Object.fromEntries(new FormData(form)),name=String(values.name||"").trim(),amount=Number(values.amount),dueDate=String(values.dueDate||""),recurrence=["once","monthly","yearly"].includes(values.recurrence)?values.recurrence:"once";
  const account=(db.accounts||[]).find(item=>String(item.id)===String(values.accountId));
  const category=(db.categories||[]).find(item=>String(item.id)===String(values.categoryId));
  if(!name||!Number.isFinite(amount)||amount<=0||!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)||!account||isUsdAccount(account)||account.scope==="stocks"){toast("กรุณาตรวจสอบชื่อ จำนวนเงิน วันที่ และบัญชีที่ใช้จ่าย");return;}
  if(category&&(budgetCategoryScope(category)!==(account.scope==="business"?"business":"personal")||((category.accountIds||[]).length&&!category.accountIds.map(String).includes(String(account.id))))){toast("บัญชีที่เลือกไม่ตรงกับหมวดหมู่ค่าใช้จ่าย");return;}
  const previous=db.paymentPlans||[],editId=String(values.id||""),existing=previous.find(item=>String(item.id)===editId);
  const record={...(existing||{}),id:existing?.id||uid(),name,amount,dueDate,recurrence,accountId:account.id,categoryId:category?.id||"",scope:account.scope==="business"?"business":"personal",notes:String(values.notes||"").trim(),paidOccurrences:existing?.paidOccurrences&&typeof existing.paidOccurrences==="object"?existing.paidOccurrences:{},active:true,updatedAt:new Date().toISOString(),createdAt:existing?.createdAt||new Date().toISOString()};
  db.paymentPlans=existing?previous.map(item=>String(item.id)===editId?record:item):[...previous,record];
  if(!await persist()){db.paymentPlans=previous;return;}
  form._closeWorkspaceDialog?.();paymentPlannerMonth=dueDate.slice(0,7);drawWindows();
 });
 host.querySelectorAll("[data-payment-edit]").forEach(button=>button.onclick=()=>{const item=(db.paymentPlans||[]).find(row=>String(row.id)===String(button.dataset.paymentEdit)),form=host.querySelector("[data-payment-form]");if(!item||!form)return;form.reset();for(const key of ["id","name","amount","dueDate","recurrence","accountId","categoryId","notes"])if(form.elements[key])form.elements[key].value=item[key]??"";form.querySelector("[data-payment-submit]").textContent="บันทึกการแก้ไข";openWorkspaceFormDialog(button,form,"แก้ไขแผนค่าใช้จ่าย");});
 host.querySelectorAll("[data-payment-delete]").forEach(button=>button.onclick=()=>{const id=button.dataset.paymentDelete,item=(db.paymentPlans||[]).find(row=>String(row.id)===String(id));if(!item)return;confirmAction("ยืนยันการลบแผนค่าใช้จ่าย","ต้องการลบ “"+item.name+"” ใช่หรือไม่? ธุรกรรมที่ชำระไปแล้วจะยังคงอยู่",async()=>{const previous=db.paymentPlans||[];db.paymentPlans=previous.filter(row=>String(row.id)!==String(id));if(!await persist()){db.paymentPlans=previous;return;}drawWindows();},"ลบแผนค่าใช้จ่ายเรียบร้อยแล้ว",true);});
 host.querySelectorAll("[data-payment-paid]").forEach(button=>button.onclick=async()=>{if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}const id=button.dataset.paymentPaid,dueDate=button.dataset.paymentDate,item=(db.paymentPlans||[]).find(row=>String(row.id)===String(id));if(!item||item.paidOccurrences?.[dueDate])return;const account=(db.accounts||[]).find(row=>String(row.id)===String(item.accountId));if(!account){toast("ไม่พบบัญชีที่ผูกกับรายการนี้ กรุณาแก้ไขแผนก่อน");return;}const previousTransactions=db.transactions,previousPaid=item.paidOccurrences;item.paidOccurrences={...(previousPaid||{}),[dueDate]:true};db.transactions=[...(db.transactions||[]),{id:uid(),description:item.name,type:"expense",amount:Number(item.amount)||0,accountId:account.id,scope:account.scope==="business"?"business":"personal",categoryId:item.categoryId||"",date:date(),time:time(),paidAt:new Date().toISOString(),planItemId:item.id,planOccurrenceDate:dueDate}];if(!await persist()){db.transactions=previousTransactions;item.paidOccurrences=previousPaid||{};return;}toast("บันทึกรายการชำระเงินแล้ว");drawWindows();});
  host.querySelectorAll("[data-goal-form]").forEach(form=>form.onsubmit=async event=>{
   event.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}
   const values=Object.fromEntries(new FormData(form)),name=String(values.name||"").trim(),targetAmount=Number(values.targetAmount),currentAmount=Number(values.currentAmount||0);
   if(!name||!(targetAmount>0)||!Number.isFinite(currentAmount)||currentAmount<0){toast(targetAmount>0?"ยอดสะสมต้องไม่ติดลบ":"ยอดเป้าหมายต้องมากกว่าศูนย์");return;}
   const previous=db.financialGoals||[];db.financialGoals=[...previous,{id:uid(),name,type:values.type||"other",targetAmount,currentAmount,targetDate:values.targetDate||"",createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}];
   if(!await persist()){db.financialGoals=previous;return;}form._closeWorkspaceDialog?.();drawWindows();
  });
  host.querySelectorAll("[data-goal-update-form]").forEach(form=>form.onsubmit=async event=>{
   event.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}
   const id=form.dataset.goalUpdateForm,value=Number(new FormData(form).get("currentAmount")),previous=db.financialGoals||[];
   if(!Number.isFinite(value)||value<0){toast("ยอดสะสมต้องไม่ติดลบ");return;}
   db.financialGoals=previous.map(goal=>String(goal.id)===String(id)?{...goal,currentAmount:value,updatedAt:new Date().toISOString()}:goal);
   if(!await persist()){db.financialGoals=previous;return;}drawWindows();
  });
  host.querySelectorAll("[data-goal-delete]").forEach(button=>button.onclick=()=>{
   const id=button.dataset.goalDelete,goal=(db.financialGoals||[]).find(item=>String(item.id)===String(id));if(!goal)return;
   confirmAction("ยืนยันการลบเป้าหมาย",`ต้องการลบเป้าหมาย “${goal.name}” ใช่หรือไม่?`,async()=>{const previous=db.financialGoals||[];db.financialGoals=previous.filter(item=>String(item.id)!==String(id));if(!await persist()){db.financialGoals=previous;return;}drawWindows();},"ลบเป้าหมายเรียบร้อยแล้ว",true);
  });
 host.querySelectorAll("[data-debt-plan-form]").forEach(form=>form.onsubmit=async event=>{
  event.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}
  const id=form.dataset.debtPlanForm,values=Object.fromEntries(new FormData(form).entries()),rate=Number(values.annualInterestRate),extra=Number(values.monthlyExtra);
  if(!Number.isFinite(rate)||rate<0||rate>100||!Number.isFinite(extra)||extra<0){toast("กรุณาตรวจสอบดอกเบี้ยและยอดจ่ายเพิ่ม");return;}
  const previous=db.debtPlans||[],next=previous.filter(item=>String(item.debtId)!==String(id));next.push({debtId:id,annualInterestRate:rate,monthlyExtra:extra,updatedAt:new Date().toISOString()});db.debtPlans=next;
  if(!await persist()){db.debtPlans=previous;return;}drawWindows();
 });
 host.querySelectorAll("[data-emergency-fund-form]").forEach(form=>form.onsubmit=async event=>{
  event.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}
  const values=Object.fromEntries(new FormData(form).entries()),months=Number(values.months),savedAmount=Number(values.savedAmount),monthlyContribution=Number(values.monthlyContribution);
  if(![3,6,9,12].includes(months)||!Number.isFinite(savedAmount)||savedAmount<0||!Number.isFinite(monthlyContribution)||monthlyContribution<0){toast("กรุณาตรวจสอบจำนวนเงิน");return;}
  const previous=db.emergencyFund;db.emergencyFund={months,savedAmount,monthlyContribution,updatedAt:new Date().toISOString()};if(!await persist()){db.emergencyFund=previous;return;}drawWindows();
 });
   host.querySelectorAll("[data-asset-form]").forEach(form=>form.onsubmit=async event=>{
   event.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}
   const values=Object.fromEntries(new FormData(form).entries()),name=String(values.name||"").trim(),currentValue=Number(values.currentValue),purchaseValue=Number(values.purchaseValue||0);
   if(!name||!Number.isFinite(currentValue)||currentValue<0||!Number.isFinite(purchaseValue)||purchaseValue<0){toast("กรุณาตรวจสอบชื่อและมูลค่าสินทรัพย์");return;}
   const previous=db.assets||[];db.assets=[...previous,{id:uid(),name,type:values.type||"other",currentValue,purchaseValue,note:String(values.note||"").trim(),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}];
   if(!await persist()){db.assets=previous;return;}form._closeWorkspaceDialog?.();drawWindows();
  });
  host.querySelectorAll("[data-asset-update]").forEach(form=>form.onsubmit=async event=>{
   event.preventDefault();if(!cloudReady||!currentUser){toast("ยังไม่พร้อมบันทึก: กรุณาเชื่อมต่อ Firebase");return;}
   const id=form.dataset.assetUpdate,value=Number(new FormData(form).get("currentValue")),previous=db.assets||[];
   if(!Number.isFinite(value)||value<0){toast("มูลค่าสินทรัพย์ต้องไม่ติดลบ");return;}
   db.assets=previous.map(item=>String(item.id)===String(id)?{...item,currentValue:value,updatedAt:new Date().toISOString()}:item);
   if(!await persist()){db.assets=previous;return;}drawWindows();
  });
  host.querySelectorAll("[data-asset-delete]").forEach(button=>button.onclick=()=>{
   const id=button.dataset.assetDelete,item=(db.assets||[]).find(row=>String(row.id)===String(id));if(!item)return;
   confirmAction("ยืนยันการลบสินทรัพย์",`ต้องการลบ “${item.name}” ใช่หรือไม่?`,async()=>{const previous=db.assets||[];db.assets=previous.filter(row=>String(row.id)!==String(id));if(!await persist()){db.assets=previous;return;}drawWindows();},"ลบสินทรัพย์เรียบร้อยแล้ว",true);
  });
  host.querySelectorAll("[data-tax-class]").forEach(select=>select.onchange=()=>{db.taxClassifications||={};db.taxClassifications[select.dataset.taxClass]=select.value;persist();drawWindows()});
 host.querySelectorAll("[data-tax-setting]").forEach(input=>input.onchange=()=>{const year=taxYear(),accountId=taxAccount();db.taxSettingsByAccount||={};const key=year+":"+accountId;db.taxSettingsByAccount[key]||={...taxSettings(year,accountId)};db.taxSettingsByAccount[key][input.dataset.taxSetting]=Math.max(0,Number(input.value)||0);persist();drawWindows()});
 host.querySelectorAll("[data-tax-account]").forEach(select=>select.onchange=()=>{db.taxSelectedAccount=select.value;persist();drawWindows()});
 host.querySelectorAll("[data-tax-year]").forEach(select=>select.onchange=()=>{taxYearSelection=Number(select.value)||bangkokNow().getFullYear();drawWindows()});
 // Bind each freshly-rendered priority button directly.
 host.querySelectorAll(".priority-order-actions button[data-priority-up],.priority-order-actions button[data-priority-down]").forEach(button=>{
  button.addEventListener("click",e=>{
   e.preventDefault();e.stopPropagation();if(button.disabled)return;
   const id=button.getAttribute("data-priority-up")||button.getAttribute("data-priority-down");
   const direction=button.hasAttribute("data-priority-up")?-1:1;
   const priorities=(db.priorities||[]).filter(item=>String(item.id)!=="p9").slice().sort((a,b)=>(parseInt(String(a.rank||"").replace("P",""),10)||0)-(parseInt(String(b.rank||"").replace("P",""),10)||0));
   const shop=(db.categories||[]).find(g=>g.id==="cg3"||g.name==="ค่าใช้จ่ายร้านค้า");
   const valid=new Set(priorities.map(item=>String(item.id)));if(shop)valid.add("shop");
   const fallback=priorities.map(item=>String(item.id));if(shop)fallback.push("shop");
   const saved=Array.isArray(db.priorityOrder)?db.priorityOrder.map(String).filter(key=>valid.has(key)):[];
   const ordered=[...saved,...fallback.filter(key=>!saved.includes(key))];
   const index=ordered.indexOf(String(id)),target=index+direction;
   if(index<0||target<0||target>=ordered.length)return;
   const [moved]=ordered.splice(index,1);ordered.splice(target,0,moved);db.priorityOrder=ordered;
   ordered.forEach((key,i)=>{const item=priorities.find(entry=>String(entry.id)===key);if(item)item.rank="P"+(i+1);});
   persist();drawWindows();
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
  e.preventDefault();e.stopPropagation();focus(w.id);
  try{handle.setPointerCapture(e.pointerId)}catch{}
  const rect=host.querySelector(`[data-window="${w.id}"]`).getBoundingClientRect();
  const workspace=$("#desktop-welcome");
  const desk=$("#desktop-welcome"),available=Math.max(620,(desk?.clientWidth||rect.width*2)-60),startColumns=columnWidths.every(Number.isFinite)?[...columnWidths]:[available/2,available/2];
   drag={kind:"resize",id:w.id,edge:handle.dataset.edge||"bottom",startX:e.clientX,startY:e.clientY,startHeight:rect.height,startWidth:rect.width,startOffset:Number(w.offsetX)||0,column:Number(windows.indexOf(w)%2),startColumnWidths:startColumns,availableColumns:available};
 }));
 $$("[data-min]",host).forEach(b=>b.onclick=()=>{const w=find(b.dataset.min);if(!w)return;w.minimized=true;if(active===w.id){const next=windows.find(x=>!x.minimized);active=next?.id||null;}saveLayout();drawWindows()});
 // Handle window controls in capture phase so nested window interactions cannot swallow clicks.
 host.removeEventListener("click",host._windowControlHandler,true);
 host._windowControlHandler=e=>{
  const maximize=e.target.closest("[data-max]");
  const close=e.target.closest("[data-close]");
  if(!maximize&&!close)return;
  e.preventDefault();e.stopPropagation();
  if(maximize){const w=find(maximize.dataset.max);if(!w)return;const shouldMaximize=!w.maximized;windows.forEach(item=>{item.maximized=false;});w.maximized=shouldMaximize;if(w.maximized){w.minimized=false;active=w.id;w.z=++z;}}
  else if(close){windows=windows.filter(w=>w.id!==close.dataset.close);active=windows.filter(w=>!w.minimized).at(-1)?.id||null;}
  saveLayout();drawWindows();
 };
 host.addEventListener("click",host._windowControlHandler,true);
 const taskbar=$("#taskbar-windows");
 if(taskbar){
  taskbar.removeEventListener("click",taskbar._taskbarClickHandler,true);
  taskbar._taskbarClickHandler=e=>{
   const target=e.target instanceof Element?e.target:null;
   const closeAll=target?.closest("[data-close-all]");
   const restore=target?.closest("[data-restore]");
   if(closeAll&&taskbar.contains(closeAll)){
    e.preventDefault();e.stopPropagation();
    windows=[];active=null;saveLayout();drawWindows();
    return;
   }
   if(restore&&taskbar.contains(restore)){
    e.preventDefault();e.stopPropagation();
    const windowId=restore.dataset.restore;
    if(find(windowId))openWindow(windowId);
   }
  };
  taskbar.addEventListener("click",taskbar._taskbarClickHandler,true);
 }
 $$("[data-open]",host).forEach(b=>b.onclick=()=>openWindow(b.dataset.open));
 $$("[data-add]",host).forEach(b=>b.onclick=()=>addForm(b.dataset.add));
 $$("[data-tx-del]",host).forEach(b=>b.onclick=()=>{const id=b.dataset.txDel,name=db.transactions.find(t=>String(t.id)===String(id))?.description||"รายการนี้";confirmAction("ยืนยันการลบธุรกรรม",`ต้องการลบ “${name}” ใช่หรือไม่?`,()=>{db.transactions=db.transactions.filter(t=>String(t.id)!==String(id));persist();drawWindows()},"ลบธุรกรรมเรียบร้อยแล้ว",true)});
 $$("[data-tx-edit]",host).forEach(b=>b.onclick=()=>editForm("transaction",b.dataset.txEdit));
 $$("[data-account-edit]",host).forEach(b=>b.onclick=()=>editForm("account",b.dataset.accountEdit));
 $$("[data-account-delete]",host).forEach(b=>b.onclick=()=>{const id=b.dataset.accountDelete,name=db.accounts.find(a=>String(a.id)===String(id))?.name||"บัญชีนี้";if(db.transactions.some(t=>String(t.accountId)===String(id)||String(t.toAccountId)===String(id))){toast("ลบบัญชีไม่ได้ เพราะยังมีธุรกรรมใช้งานอยู่");return}confirmAction("ยืนยันการลบบัญชี",`ต้องการลบบัญชี “${name}” ใช่หรือไม่?`,()=>{db.accounts=db.accounts.filter(a=>String(a.id)!==String(id));persist();drawWindows()},"ลบบัญชีเรียบร้อยแล้ว",true)});
 $$("[data-budget-delete]",host).forEach(b=>b.onclick=()=>{const id=b.dataset.budgetDelete,name=db.budgets.find(v=>String(v.id)===String(id))?.name||"งบนี้";confirmAction("ยืนยันการลบงบประมาณ",`ต้องการลบงบประมาณ “${name}” ใช่หรือไม่?`,()=>{db.budgets=db.budgets.filter(v=>String(v.id)!==String(id));persist();drawWindows()},"ลบงบประมาณเรียบร้อยแล้ว",true)});
 $$("[data-debt-delete]",host).forEach(b=>b.onclick=()=>{const id=b.dataset.debtDelete,name=db.debts.find(v=>String(v.id)===String(id))?.name||"รายการนี้";confirmAction("ยืนยันการลบหนี้สิน",`ต้องการลบรายการ “${name}” ใช่หรือไม่?`,()=>{const debt=db.debts.find(v=>String(v.id)===String(id));const child=debtChildFor(debt);db.debts=db.debts.filter(v=>String(v.id)!==String(id));if(child&&!(db.debts||[]).some(other=>debtChildFor(other)===child)&&!db.transactions.some(tx=>String(tx.subcategoryId)===String(child.id))){const group=debtCategory();if(group)group.children=(group.children||[]).filter(item=>String(item.id)!==String(child.id));}persist();drawWindows()},"ลบรายการหนี้เรียบร้อยแล้ว",true)});
 const filterTransactions=(win,page)=>{const q=$("[data-search]",win)?.value.toLowerCase()||"",sc=$("[data-scope-filter] input",win)?.value||"all",year=financialYear();const items=db.transactions.filter(t=>String(t.date||"").slice(0,4)===String(year)&&(t.description+" "+(t.scope==="stocks"?"Portfolio Stock purchase":subcategoryInfo(t.subcategoryId).group+" "+subcategoryInfo(t.subcategoryId).child)).toLowerCase().includes(q)&&(sc==="all"||t.scope===sc)).sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||String(b.time||"").localeCompare(String(a.time||"")));const table=$("[data-tx-table]",win);const current=page??Number(table.dataset.page||1);table.dataset.page=String(current);table.innerHTML=transactionPageMarkup(items,current);bindTransactionDeleteMenus(table)};$$("[data-search]",host).forEach(el=>el.oninput=()=>filterTransactions(el.closest("[data-window]"),1));$$("[data-scope-filter] input",host).forEach(el=>el.onchange=()=>filterTransactions(el.closest("[data-window]"),1));$$("[data-tx-table]",host).forEach(table=>{table.addEventListener("click",e=>{const button=e.target.closest("[data-tx-page]");if(!button||button.disabled)return;filterTransactions(table.closest("[data-window]"),Number(button.dataset.txPage));});table.addEventListener("change",e=>{if(e.target.matches("[data-tx-page-input]"))filterTransactions(table.closest("[data-window]"),Number(e.target.value)||1);});table.addEventListener("keydown",e=>{if(e.target.matches("[data-tx-page-input]")&&e.key==="Enter"){e.preventDefault();filterTransactions(table.closest("[data-window]"),Number(e.target.value)||1);}});filterTransactions(table.closest("[data-window]"),1)});
 $$("[data-category-add-group]",host).forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();showDialog("เพิ่มหมวดหมู่หลัก",[["name","ชื่อหมวดหมู่หลัก","text"]],v=>{const name=String(v.name||"").trim();if(!name){toast("กรุณาระบุชื่อหมวดหมู่หลัก");return}const duplicate=db.categories.some(group=>String(group.name||"").trim().toLowerCase()===name.toLowerCase());if(duplicate){toast("มีหมวดหมู่นี้อยู่แล้ว");return}const palette=["#0EA5E9","#F43F5E","#949494","#14B8A6","#FACC15","#F97316","#84CC16","#6366F1"];const used=new Set(db.categories.map(g=>String(g.color||"").toUpperCase()));const color=palette.find(c=>!used.has(c))||"#94A3B8";const keywords=buildCategoryKeywords(name);const words=splitCategoryWords(v.words??keywords.words.join(", "));db.categories.push({id:uid(),name,color,characters:keywords.characters,words:[...new Set(words)],children:[]});persist();drawWindows()})});
 $$("[data-category-edit-group]",host).forEach(b=>b.onclick=()=>{const group=db.categories.find(g=>String(g.id)===String(b.dataset.categoryEditGroup));if(!group)return;showDialog("แก้ไขหมวดหมู่หลัก",[["name","ชื่อหมวดหมู่หลัก","text"]],v=>{const name=String(v.name||"").trim();if(!name)return;if(String(group.name||"").trim()==="หนี้สิน"&&name!=="หนี้สิน"){toast("หมวดหมู่หลัก หนี้สิน เป็นหมวดหมู่พิเศษ ไม่สามารถเปลี่ยนชื่อได้");return}if(db.categories.some(g=>g!==group&&String(g.name||"").trim().toLowerCase()===name.toLowerCase())){toast("มีหมวดหมู่นี้อยู่แล้ว");return}group.name=name;persist();drawWindows()},group)});
 $$("[data-category-edit-child]",host).forEach(b=>b.onclick=()=>{const [groupId,childId]=b.dataset.categoryEditChild.split(":");const group=db.categories.find(g=>String(g.id)===groupId),child=group?.children?.find(c=>String(c.id)===childId);if(!child)return;showDialog("แก้ไขหมวดหมู่ย่อย",[["name","ชื่อหมวดหมู่ย่อย","text"]],v=>{const name=String(v.name||"").trim();if(!name)return;const duplicate=db.categories.some(g=>g.children?.some(c=>c!==child&&String(c.name||"").trim().toLowerCase()===name.toLowerCase()));if(duplicate){toast("มีหมวดหมู่ย่อยนี้อยู่แล้ว");return}const linkedDebts=(String(group.name||"").trim()==="หนี้สิน")?(db.debts||[]).filter(debt=>debtChildFor(debt)===child):[];child.name=name;linkedDebts.forEach(debt=>{debt.name=name;debt.subcategoryId=child.id});persist();drawWindows()},child)});
 $$("[data-category-group-color]",host).forEach(input=>input.onchange=()=>{const group=db.categories.find(g=>g.id===input.dataset.categoryGroupColor);if(group){group.color=input.value;persist();drawWindows()}});
  $$("[data-category-account]",host).forEach(input=>input.onchange=()=>{const group=db.categories.find(g=>String(g.id)===String(input.dataset.categoryAccount));if(!group)return;group.accountIds=Array.isArray(group.accountIds)?group.accountIds.map(String):[];const accountId=String(input.value);if(input.checked){if(!group.accountIds.includes(accountId))group.accountIds.push(accountId)}else{group.accountIds=group.accountIds.filter(id=>id!==accountId)}persist();drawWindows()});
 $$("[data-category-delete]",host).forEach(b=>b.onclick=()=>{const [groupId,childId]=b.dataset.categoryDelete.split(":");const group=db.categories.find(g=>String(g.id)===groupId),child=group?.children?.find(c=>String(c.id)===childId);if(!group||!child)return;confirmAction("ยืนยันการลบหมวดหมู่ย่อย",`ต้องการลบ “${child.name}” ใช่หรือไม่? ธุรกรรมย้อนหลังจะยังคงอยู่และแสดงชื่อหมวดหมู่เดิม`,()=>{(db.transactions||[]).filter(tx=>String(tx.subcategoryId)===String(childId)).forEach(tx=>{tx.categoryId=group.id;tx.categoryName=group.name;tx.subcategoryName=child.name;tx.categoryColor=group.color||"#64748b"});group.children=group.children.filter(c=>String(c.id)!==String(childId));persist();drawWindows()},"ลบหมวดหมู่ย่อยเรียบร้อยแล้ว",true)});
 $$("[data-category-delete-group]",host).forEach(b=>b.onclick=()=>{const group=db.categories.find(g=>String(g.id)===String(b.dataset.categoryDeleteGroup));if(!group)return;if((db.budgets||[]).some(budget=>String(budget.categoryId)===String(group.id))){toast("ลบไม่ได้ เพราะยังมีงบประมาณที่ผูกกับหมวดหมู่นี้อยู่");return}const childIds=new Set((group.children||[]).map(child=>String(child.id)));if(db.transactions.some(tx=>childIds.has(String(tx.subcategoryId)))){toast("ลบไม่ได้ เพราะหมวดหมู่นี้ยังมีธุรกรรมใช้งานอยู่");return}if(String(group.name||"").trim()==="หนี้สิน"&&(db.debts||[]).length){toast("ลบไม่ได้ เพราะยังมีรายการหนี้อยู่");return}confirmAction("ยืนยันการลบหมวดหมู่หลัก",`ต้องการลบ “${group.name}” พร้อมหมวดหมู่ย่อยทั้งหมดใช่หรือไม่?`,()=>{db.categories=db.categories.filter(g=>String(g.id)!==String(b.dataset.categoryDeleteGroup));persist();drawWindows()},"ลบหมวดหมู่เรียบร้อยแล้ว",true)});
 host.querySelectorAll("[data-priority-assign]").forEach(select=>select.onchange=()=>{
  const [groupId,childId]=select.dataset.priorityAssign.split(":");
  const child=db.categories.find(group=>String(group.id)===groupId)?.children?.find(item=>String(item.id)===childId);
  if(!child)return;
  if(select.value)child.priorityId=select.value;else delete child.priorityId;
  persist();
  drawWindows();
 });
 $$("[data-budget-edit]",host).forEach(b=>b.onclick=()=>editForm("budget",b.dataset.budgetEdit));
 $$("[data-debt-edit]",host).forEach(b=>b.onclick=()=>editForm("debt",b.dataset.debtEdit));
 $$("[data-chat-form]",host).forEach(f=>f.onsubmit=e=>{e.preventDefault();chatSend(f)});
}
function focus(id){active=id;const w=find(id);if(!w)return;w.z=++z;$$("[data-window]").forEach(el=>{el.classList.toggle("active",el.dataset.window===id);const item=find(el.dataset.window);el.style.zIndex=String(item?.z??1)});$$(".task-window").forEach(el=>el.classList.toggle("active",el.dataset.restore===id))}

function find(id){return windows.find(w=>w.id===id)}
function windowAtPoint(x,y,excludeId=""){
 const candidates=$$("[data-window]").filter(element=>{
  if(element.dataset.window===excludeId||element.classList.contains("minimized"))return false;
  const rect=element.getBoundingClientRect();
  return rect.width>0&&rect.height>0&&x>=rect.left&&x<=rect.right&&y>=rect.top&&y<=rect.bottom;
 });
 if(!candidates.length)return null;
 return candidates.sort((a,b)=>{
  const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
  const da=Math.hypot(x-(ra.left+ra.width/2),y-(ra.top+ra.height/2));
  const db=Math.hypot(x-(rb.left+rb.width/2),y-(rb.top+rb.height/2));
  return da-db;
 })[0];
}
let dragFrame=0,dragPointer=null;
document.addEventListener("pointermove",e=>{
 if(!drag)return;
 dragPointer={x:e.clientX,y:e.clientY};
 if(dragFrame)return;
 dragFrame=requestAnimationFrame(()=>{
  dragFrame=0;
  if(!drag||!dragPointer)return;
  const point=dragPointer;dragPointer=null;const x=point.x,y=point.y;
  const el=$(`[data-window="${drag.id}"]`);if(!el)return;
  if(drag.kind==="resize"){
   const workspace=$("#desktop-welcome"),w=find(drag.id);
   if(drag.edge==="bottom"){
    // The window stays in normal grid flow, so the next window is pushed down.
    const h=Math.max(240,Math.min(1200,drag.startHeight+y-drag.startY));
    el.style.height=h+"px";if(w)w.height=h;
   }else{
    const delta=x-drag.startX;
    const next=[...drag.startColumnWidths];
    const column=drag.column;
    const change=drag.edge==="left"?-delta:delta;
    next[column]=Math.max(310,Math.min(drag.availableColumns-310,drag.startColumnWidths[column]+change));
    next[1-column]=drag.availableColumns-next[column];
    columnWidths=next;
    workspace.style.gridTemplateColumns=next[0]+"px "+next[1]+"px";
    // Every window follows its column width; no individual width may overlap its neighbor.
    windows.forEach(item=>{item.resizedWidth=0;item.offsetX=0;});
    $$("[data-window]",host).forEach(item=>{item.style.removeProperty("--window-width");item.style.removeProperty("--window-offset-x");});
   }
   return;
  }
  if(Math.hypot(x-drag.startX,y-drag.startY)>5)drag.moved=true;
  if(drag.moved){
   $$(".window.drop-target").forEach(item=>item.classList.remove("drop-target"));
   const target=windowAtPoint(x,y,drag.id);
   if(target)target.classList.add("drop-target");
  }
 });
});
document.addEventListener("pointerup",e=>{
 if(!drag)return;
 const current=drag;drag=null;
 if(dragFrame){cancelAnimationFrame(dragFrame);dragFrame=0;}
 dragPointer=null;
 let swapped=false,previousRects=null;
 if(current.kind==="move"&&Math.hypot(e.clientX-current.startX,e.clientY-current.startY)>5){
  const source=find(current.id),targetEl=windowAtPoint(e.clientX,e.clientY,current.id);
  if(source&&targetEl){
   const target=find(targetEl.dataset.window);
   const from=windows.indexOf(source),to=windows.indexOf(target);
   if(from>=0&&to>=0&&from!==to){
    previousRects=new Map($$("[data-window]").map(element=>[element.dataset.window,element.getBoundingClientRect()]));
    // Swap layout slots and dimensions together so each destination inherits
    // the other window's width, height, and horizontal offset.
    const geometryA={height:source.height,resizedWidth:source.resizedWidth,offsetX:source.offsetX,maximized:source.maximized};
    const geometryB={height:target.height,resizedWidth:target.resizedWidth,offsetX:target.offsetX,maximized:target.maximized};
    [windows[from],windows[to]]=[windows[to],windows[from]];
    // A maximized window transfers its full-screen state to the window it swaps with.
    Object.assign(source,geometryB);
    Object.assign(target,geometryA);
    swapped=true;
   }
  }
 }
 $$("[data-window]").forEach(element=>{element.classList.remove("dragging","drop-target");element.style.transform="";});
 if(swapped){
  saveLayout();drawWindows();
  requestAnimationFrame(()=>{
   previousRects?.forEach((before,id)=>{
    const element=$('#windows [data-window="'+id+'"]');if(!element)return;
    const after=element.getBoundingClientRect(),dx=before.left-after.left,dy=before.top-after.top;
    if(Math.abs(dx)+Math.abs(dy)<2)return;
    element.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"translate(0,0)"}],{duration:280,easing:"cubic-bezier(.2,.75,.25,1)"});
   });
  });
 }else if(current.kind==="move"||current.kind==="resize"){
  saveLayout();
 }
});
document.addEventListener("pointercancel",()=>{
 if(!drag)return;
 drag=null;if(dragFrame){cancelAnimationFrame(dragFrame);dragFrame=0;}dragPointer=null;
 $$("[data-window]").forEach(element=>{element.classList.remove("dragging","drop-target");element.style.transform="";});
 saveLayout();
});

function addForm(kind){const schemas={
 transaction:["เพิ่มธุรกรรม",[["description","รายละเอียด","text"],["type","ประเภท","select:income,expense,transfer"],["amount","จำนวนเงิน","number"],["subcategoryId","หมวดหมู่ย่อย","subcategory"],["accountId","บัญชีที่ใช้ดำเนินธุรกรรม","account-select"],["fromAccountId","บัญชีต้นทาง","account-select-from"],["toAccountId","บัญชีปลายทาง","account-select-to"],["date","วันที่","date"],["time","เวลา","time"]]],
 budget:["เพิ่มงบประมาณ",[["name","ชื่องบ","text"],["scope","ขอบเขต","select:personal,business"],["categoryId","หมวดหมู่หลัก","budget-category"],["periodType","รูปแบบงบ","select:month,year"],["period","ช่วงเวลาของงบ","budget-period"],["limit","วงเงิน","number"]]],
 account:["เพิ่มบัญชี",[["name","ชื่อบัญชี","text"],["type","ประเภทบัญชี","select:ธนาคาร,เงินสด,Wallet,บัตร,Portfolio"],["creditLimit","วงเงินบัตรเครดิต","credit-limit"],["scope","ขอบเขตการใช้งาน","select:personal,business,stocks"],["owner","เจ้าของบัญชี","text"],["iconKey","สัญลักษณ์บัญชี","account-icon"]]],
 debt:["เพิ่มหนี้",[["name","ชื่อหนี้","text"],["person","ผู้รับผิดชอบ","text"],["principal","ยอดเริ่มต้น","number"],["remaining","ยอดคงเหลือ","number"],["payment","ค่างวด","number"],["due","วันครบกำหนด","date"]]],
 };const [title,fields]=schemas[kind];const defaults=kind==="transaction"?{date:date(),time:time()}:kind==="budget"?{periodType:"month",period:(()=>{const now=bangkokNow();return now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")})()}:kind==="debt"?{due:(()=>{const now=bangkokNow(),last=new Date(now.getFullYear(),now.getMonth()+1,0);return last.getFullYear()+"-"+String(last.getMonth()+1).padStart(2,"0")+"-"+String(last.getDate()).padStart(2,"0")})()}:{};showDialog(title,fields,values=>{const id=uid();{const target={transaction:"transactions",budget:"budgets",account:"accounts",debt:"debts"}[kind];const record={id,...values};for(const [k,,type] of fields)if(type==="number")record[k]=Number(record[k]||0);if(kind==="account"){if(record.type==="บัตร"){record.creditLimit=Number(record.creditLimit||0);if(!(record.creditLimit>0)){toast("กรุณาระบุวงเงินบัตรเครดิตให้มากกว่า 0");return}}else delete record.creditLimit;}if(kind==="transaction"){record.accountId=record.accountId||db.accounts[0]?.id||"";const selectedAccount=db.accounts.find(account=>String(account.id)===String(record.accountId));if(selectedAccount?.scope==="stocks"){toast("บัญชีหุ้นใช้สำหรับซื้อหุ้นเท่านั้น");return}record.scope=selectedAccount?.scope==="business"?"business":"personal";if(record.type==="transfer"){record.accountId=record.fromAccountId||record.accountId;record.scope=db.accounts.find(account=>String(account.id)===String(record.accountId))?.scope==="business"?"business":"personal";delete record.subcategoryId;if(!record.fromAccountId||!record.toAccountId||String(record.fromAccountId)===String(record.toAccountId)){toast("กรุณาเลือกบัญชีต้นทางและปลายทางให้แตกต่างกัน");return}}else{delete record.fromAccountId;delete record.toAccountId;}}if(kind==="budget"){record.periodType=record.periodType==="year"?"year":"month";record.period=String(record.period||"").trim();const category=(db.categories||[]).find(group=>String(group.id)===String(record.categoryId));if(!category){toast("กรุณาเลือกหมวดหมู่หลัก");return}if(budgetCategoryScope(category)!==record.scope){toast("หมวดหมู่หลักไม่ตรงกับขอบเขตของงบประมาณ");return}if(record.periodType==="month"?!/^\d{4}-\d{2}$/.test(record.period):!/^\d{4}$/.test(record.period)){toast("กรุณาระบุเดือนเป็น YYYY-MM หรือปีเป็น YYYY ให้ถูกต้อง");return}delete record.used;}if(kind==="debt"){const group=debtCategory();if(!group){toast("ไม่พบหมวดหมู่หลัก หนี้สิน กรุณาตรวจสอบหมวดหมู่ก่อน");return}group.children=Array.isArray(group.children)?group.children:[];let child=group.children.find(item=>String(item.name||"").trim().toLowerCase()===String(record.name||"").trim().toLowerCase());const keywords=buildCategoryKeywords(record.name);const words=splitCategoryWords(values.words??keywords.words.join(", "));if(!child){child={id:uid(),name:String(record.name||"").trim(),characters:keywords.characters,words:[...new Set(words)]};group.children.push(child)}else{child.characters=keywords.characters;child.words=[...new Set(words)]}record.name=child.name;record.subcategoryId=child.id;}db[target].push(record)}persist();drawWindows()},defaults)}
function editForm(kind,id){const maps={transaction:["transactions",[["description","รายละเอียด","text"],["type","ประเภท","select:income,expense,transfer"],["amount","จำนวนเงิน","number"],["subcategoryId","หมวดหมู่ย่อย","subcategory"],["accountId","บัญชีที่ใช้ดำเนินธุรกรรม","account-select"],["fromAccountId","บัญชีต้นทาง","account-select-from"],["toAccountId","บัญชีปลายทาง","account-select-to"],["date","วันที่","date"],["time","เวลา","time"]]],priority:["priorities",[["rank","ระดับ","text"],["name","ชื่อ","text"],["description","รายละเอียด","text"],["budget","งบประมาณ","number"],["spent","ใช้ไป","number"]]],budget:["budgets",[["name","ชื่องบ","text"],["scope","ขอบเขต","select:personal,business"],["categoryId","หมวดหมู่หลัก","budget-category"],["periodType","รูปแบบงบ","select:month,year"],["period","เดือน/ปีที่ใช้งบ","budget-period"],["limit","วงเงิน","number"]]],account:["accounts",[["name","ชื่อบัญชี","text"],["type","ประเภทบัญชี","select:ธนาคาร,เงินสด,Wallet,บัตร,Portfolio"],["creditLimit","วงเงินบัตรเครดิต","credit-limit"],["scope","ขอบเขต","select:personal,business,stocks"],["owner","เจ้าของบัญชี","text"]]],debt:["debts",[["name","ชื่อหนี้","text"],["person","ผู้รับผิดชอบ","text"],["remaining","ยอดคงเหลือ","number"],["payment","ค่างวด","number"],["due","วันครบกำหนด","date"]]]};const [target,fields]=maps[kind],item=db[target].find(x=>x.id===id);showDialog("แก้ไขข้อมูล",fields,values=>{if(kind==="transaction"&&values.type==="transfer"&&(!values.fromAccountId||!values.toAccountId||String(values.fromAccountId)===String(values.toAccountId))){toast("กรุณาเลือกบัญชีต้นทางและปลายทางให้แตกต่างกัน");return}if(kind==="budget"){const periodType=values.periodType==="year"?"year":"month",period=String(values.period||"").trim(),category=(db.categories||[]).find(group=>String(group.id)===String(values.categoryId));if(!category){toast("กรุณาเลือกหมวดหมู่หลัก");return}if(budgetCategoryScope(category)!==values.scope){toast("หมวดหมู่หลักไม่ตรงกับขอบเขตของงบประมาณ");return}if(periodType==="month"?!/^\d{4}-\d{2}$/.test(period):!/^\d{4}$/.test(period)){toast("กรุณาระบุเดือนเป็น YYYY-MM หรือปีเป็น YYYY ให้ถูกต้อง");return}}const previousDebtChild=kind==="debt"?debtChildFor(item):null;for(const [k,,type] of fields)item[k]=type==="number"?Number(values[k]||0):values[k];if(kind==="account"){if(item.type==="บัตร"){item.creditLimit=Number(values.creditLimit||0);if(!(item.creditLimit>0)){toast("กรุณาระบุวงเงินบัตรเครดิตให้มากกว่า 0");return}}else delete item.creditLimit;}if(kind==="transaction"){const selectedAccount=db.accounts.find(account=>String(account.id)===String(item.accountId));if(selectedAccount?.scope==="stocks"){toast("บัญชีหุ้นใช้สำหรับซื้อหุ้นเท่านั้น");return}item.scope=selectedAccount?.scope==="business"?"business":"personal";if(item.type==="transfer"){item.accountId=item.fromAccountId||item.accountId;item.scope=db.accounts.find(account=>String(account.id)===String(item.accountId))?.scope==="business"?"business":"personal";delete item.subcategoryId;if(!item.fromAccountId||!item.toAccountId||String(item.fromAccountId)===String(item.toAccountId)){toast("กรุณาเลือกบัญชีต้นทางและปลายทางให้แตกต่างกัน");return}}else{delete item.fromAccountId;delete item.toAccountId;}delete item.categoryId;}if(kind==="budget"){item.periodType=item.periodType==="year"?"year":"month";item.period=String(item.period||"").trim();delete item.used;}if(kind==="debt"){const group=debtCategory(),child=debtChildFor(item),name=String(item.name||"").trim();if(!group||!name){toast("ไม่พบหมวดหมู่หนี้สิน หรือชื่อหนี้ไม่ถูกต้อง");return}group.children=Array.isArray(group.children)?group.children:[];let linked=previousDebtChild||child;if(!linked){linked=group.children.find(entry=>String(entry.name||"").trim().toLowerCase()===name.toLowerCase());if(!linked){linked={id:uid(),name};group.children.push(linked)}}linked.name=name;item.name=name;item.subcategoryId=linked.id;}persist();drawWindows()},item)}
function formSelect(name,choices,selected){
 const current=choices.find(option=>String(option.value)===String(selected))||choices[0];
 return '<div class="form-select" data-form-select><input type="hidden" name="'+name+'" value="'+esc(current?.value??"")+'"><button type="button" class="form-select-trigger" aria-haspopup="listbox" aria-expanded="false"><span>'+esc(translateText(current?.label??"เลือกข้อมูล"))+'</span><i aria-hidden="true"></i></button><div class="form-select-menu" role="listbox" hidden>'+choices.map(option=>'<button type="button" role="option" aria-selected="'+(String(option.value)===String(current?.value))+'" class="form-select-option '+(String(option.value)===String(current?.value)?"is-selected":"")+'" data-value="'+esc(option.value)+'">'+esc(translateText(option.label))+'</button>').join("")+'</div></div>';
}
function splitCategoryWords(value){
 const input=String(value||"").normalize("NFC").trim();
 if(!input)return [];
 const words=[];
 const segmenter=typeof Intl!=="undefined"&&Intl.Segmenter?new Intl.Segmenter("th",{granularity:"word"}):null;
 input.split(/[,，;；\n]+/).forEach(part=>{
  if(segmenter){
   for(const item of segmenter.segment(part))if(item.isWordLike)words.push(item.segment.trim());
  }else{
   words.push(...part.trim().split(/[\s/|]+/).filter(Boolean));
  }
 });
 return [...new Set(words.filter(Boolean))];
}
function buildCategoryKeywords(value){
 const name=String(value||"").normalize("NFC").trim();
 const characters=[...new Set(Array.from(name).filter(char=>!/[\s\u200B-\u200D\uFEFF]/.test(char)))];
 return {characters,words:splitCategoryWords(name)};
}
function showDialog(title,fields,onSave,item={}){
 const overlay=document.createElement("div"),isAccount=title==="เพิ่มบัญชี"||fields.some(([key])=>key==="creditLimit"),isEdit=title==="แก้ไขข้อมูล";
 overlay.className="dialog-backdrop";
 const isTransactionForm=fields.some(([key])=>key==="accountId");
 const accountHelp={name:["ตั้งชื่อให้จำได้ง่าย","เช่น บัญชีธนาคารหลัก หรือ เงินสด"],owner:["ระบุชื่อบุคคลเจ้าของเงินจริงของบัญชี","เช่น คุณ A หรือ คุณ B (ใช้ชื่อเดียวกันเพื่อรวมภาษี)"],type:["ระบุชนิดของบัญชี","เช่น ธนาคาร เงินสด หรือกระเป๋าเงินอิเล็กทรอนิกส์"],scope:["เลือกว่าบัญชีนี้ใช้กับส่วนไหน","ส่วนตัว หรือ ใช้สำหรับร้านค้า"]};
 const fieldHelp={owner:"ระบุชื่อเจ้าของบัญชี หากเป็นคนเดียวกันให้ใช้ชื่อเดียวกันทุกบัญชี",description:"ตั้งชื่อรายการให้สังเกตได้ง่าย",amount:"ระบุจำนวนเงินเป็นบาท",type:"เลือกประเภทรายการที่ต้องการบันทึก",subcategoryId:"เลือกหมวดหมู่ย่อยที่ตรงกับรายการ",date:"วันที่เกิดรายการ",time:"เวลาที่ทำรายการ",accountId:"เลือกบัญชีที่รับเงินหรือจ่ายเงิน",name:"ตั้งชื่อให้เข้าใจได้ทันที",scope:"เลือกว่าใช้กับการเงินส่วนตัวหรือร้านค้า",limit:"วงเงินสูงสุดที่ต้องการกำหนด",period:"รายเดือนใช้รูปแบบ YYYY-MM เช่น 2026-12 · รายปีใช้รูปแบบ YYYY เช่น 2026",used:"ยอดที่ใช้ไปแล้วในปัจจุบัน",person:"ชื่อผู้รับผิดชอบหรือเจ้าของหนี้",principal:"ยอดหนี้ตั้งต้นก่อนชำระ",remaining:"ยอดหนี้ที่ยังต้องชำระ",payment:"จำนวนเงินที่ต้องจ่ายในแต่ละงวด",due:"วันที่ครบกำหนดชำระ"};
 const isNewTransactionForm=isTransactionForm&&!isEdit;
 const markup=fields.filter(([k])=>!(isNewTransactionForm&&k==="type")).map(([k,label,type])=>{
  const parts=type.split(":"),kind=parts[0];
  if(kind==="credit-limit"){
   return '<section class="account-credit-panel" data-credit-limit-panel><div class="account-credit-3d-stage" data-credit-stage><div class="account-credit-3d-card" data-credit-card aria-label="ตัวอย่างบัตรเครดิตสามมิติ"><div class="fm-account-credit-face fm-account-credit-front"><div class="fm-account-credit-top"><b>Credit</b><span>XXXX XXXX</span></div><div class="fm-account-credit-chip"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="fm-account-credit-number">XXXX &nbsp; XXXX &nbsp; XXXX &nbsp; XXXX</div><div class="fm-account-credit-bottom"><span><small>XXXXXXXXXXX</small><b data-credit-holder>XXXXXXXX</b></span><span><small>XXXXXX</small><b>XX/XX</b></span><strong>VISA</strong></div></div></div></div><div class="account-credit-details"><div class="account-credit-panel-head"><div><strong>กำหนดวงเงินบัตร</strong><small>ระบุวงเงินสูงสุดที่ธนาคารอนุมัติให้บัตรใบนี้</small></div></div><label class="account-credit-limit-field"><span>วงเงินที่ได้รับอนุมัติ</span><div class="credit-limit-input-wrap"><input name="creditLimit" type="text" inputmode="decimal" value="'+esc(item.creditLimit==null?"":Number(item.creditLimit).toFixed(2))+'" placeholder="00.00" autocomplete="off" required><span>บาท</span></div><small>ระบบจะคำนวณวงเงินคงเหลือจากยอดใช้จ่ายสุทธิของบัตร</small></label><div class="account-credit-note"><span>วงเงินคงเหลือ</span><strong>วงเงินที่ได้รับอนุมัติ − ยอดใช้จ่ายสุทธิ</strong></div></div></section>';
  }
  if(kind==="account-icon"){
   const selected=item[k]||"landmark";
   return '<div class="field account-icon-field"><div class="account-icon-heading"><span>'+label+'</span><small>เลือกสัญลักษณ์ที่สื่อถึงบัญชีนี้</small></div><input type="hidden" name="'+k+'" value="'+selected+'"><div class="account-icon-options">'+accountIconChoices.map(([key,name])=>'<button type="button" class="account-icon-option '+(selected===key?"is-selected":"")+'" data-icon-choice="'+key+'" aria-label="'+name+'">'+accountIconSvg(key)+'<i aria-hidden="true">✓</i></button>').join("")+'</div></div>';
  }
  if(kind==="account-select"||kind==="account-select-from"||kind==="account-select-to"){const choices=db.accounts.filter(account=>account.scope!=="stocks").map(account=>({value:account.id,label:account.name}));const selected=item[k]||(k==="fromAccountId"?item.accountId:"")||choices[0]?.value||"";return '<label class="field dialog-form-field" data-transaction-field="'+k+'"><span>'+label+'</span>'+formSelect(k,choices,selected)+'<small>เลือกบัญชีที่เกี่ยวข้องกับรายการนี้</small></label>'}
  if(kind==="subcategory"){
   const selected=item[k]||defaultSubcategoryId(item.scope),options=subcategoryOptions(),choices=options.map(option=>({value:option.id,label:option.label}));
   return '<label class="field dialog-form-field" data-transaction-field="subcategoryId"><span>'+label+'</span>'+formSelect(k,choices,selected)+'<small>'+fieldHelp[k]+'</small></label>';
  }
  if(kind==="select"){
   const opts=parts[1].split(",").map(o=>({value:o,label:o==="personal"?"ส่วนตัว":o==="business"?"ร้านค้า":o==="stocks"?"บัญชีหุ้น":o==="income"?"รายรับ":o==="expense"?"รายจ่าย":o==="transfer"?"โอนเงิน":o==="month"?"รายเดือน":o==="year"?"รายปี":o}));
   if(isTransactionForm&&k==="type")opts.unshift({value:"",label:"เลือกประเภท"});
   const selectedValue=isAccount&&k==="type"&&["หุ้น USD","USD"].includes(item[k])?"Portfolio":isAccount&&k==="type"&&item[k]==="หุ้น THB"?"THB":item[k];const control=formSelect(k,opts,selectedValue||(isTransactionForm&&k==="type"?"":opts[0]?.value));
   return isAccount?'<label class="field account-form-field"><span>'+label+'</span>'+control+'<small>'+accountHelp[k][1]+'</small></label>':'<label class="field dialog-form-field"'+(k==="scope"?' data-transaction-field="scope"':"")+'><span>'+label+'</span>'+control+'<small>'+fieldHelp[k]+'</small></label>';
  }
  if(kind==="budget-category"){
   const choices=[{value:"",label:uiLanguage==="en"?"Select main category":"เลือกหมวดหมู่หลัก"},...(db.categories||[]).map(group=>({value:group.id,label:group.name}))];
   return '<label class="field dialog-form-field budget-category-field"><span>'+label+'</span>'+formSelect(k,choices,item[k]||"")+'<small>'+(uiLanguage==="en"?"Budget spending is calculated from this main category only.":"คำนวณยอดใช้จ่ายจากหมวดหมู่หลักนี้เท่านั้น")+'</small></label>';
  }
  if(kind==="budget-period"){
   const now=bangkokNow(),currentYear=now.getFullYear(),stored=String(item.period||""),initialType=item.periodType==="year"?"year":"month",parts=stored.split("-"),selectedYear=Number(initialType==="year"?stored:parts[0])||currentYear,selectedMonth=Number(parts[1])||now.getMonth()+1;
   const years=Array.from({length:11},(_,i)=>currentYear+2-i),known=(db.transactions||[]).map(t=>Number(String(t.date||"").slice(0,4))).filter(y=>y>0);years.push(...known);const uniqueYears=[...new Set(years)].sort((a,b)=>b-a);
   const monthChoices=Array.from({length:12},(_,i)=>({value:String(i+1).padStart(2,"0"),label:new Date(2020,i,1).toLocaleDateString(dateLocale(),{month:"short"})}));
   const yearChoices=uniqueYears.map(y=>({value:String(y),label:String(uiLanguage==="th"?y+543:y)}));
   const monthValue=String(selectedMonth).padStart(2,"0");
   return '<div class="field dialog-form-field budget-period-field" data-budget-period><span>'+label+'</span><div class="budget-period-controls"><div data-budget-month>'+formSelect("budgetMonth",monthChoices,monthValue)+'</div><div data-budget-year>'+formSelect("budgetYear",yearChoices,String(selectedYear))+'</div><input type="hidden" name="period" value="'+(initialType==="year"?selectedYear:selectedYear+"-"+monthValue)+'"></div><small>เลือกเดือนหรือปีตามรูปแบบงบประมาณด้านบน</small></div>';
  }
  if(kind==="date"){
   const selected=String(item[k]||"");
   return '<label class="field dialog-form-field date-picker-field"><span>'+label+'</span><div class="fm-date-picker" data-date-picker><input class="fm-date-value" name="'+k+'" type="date" value="'+esc(selected)+'" required aria-label="'+label+'"><button type="button" class="fm-date-trigger" aria-haspopup="dialog" aria-expanded="false"><span class="fm-date-label">'+(selected?new Date(selected+"T00:00:00").toLocaleDateString(dateLocale(),{day:"numeric",month:"short",year:"numeric"}):"เลือกวันที่")+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg></button><div class="fm-date-panel" role="dialog" aria-label="เลือกวันที่" hidden><div class="fm-calendar-head"><button type="button" data-date-month="-1" aria-label="เดือนก่อนหน้า">‹</button><strong data-date-title></strong><button type="button" data-date-month="1" aria-label="เดือนถัดไป">›</button></div><div class="fm-calendar-grid fm-calendar-week"><span>อา</span><span>จ</span><span>อ</span><span>พ</span><span>พฤ</span><span>ศ</span><span>ส</span></div><div class="fm-calendar-grid" data-date-days></div><button type="button" class="fm-calendar-today" data-date-today>วันนี้</button></div></div><small>'+fieldHelp[k]+'</small></label>';
  }
  const placeholder=isAccount?({name:"เช่น บัญชีธนาคารหลัก",type:"เช่น ธนาคาร / เงินสด / กระเป๋าเงินอิเล็กทรอนิกส์",}[k]||""):({description:"เช่น ซื้อวัตถุดิบ, รับเงินจากลูกค้า",amount:"0",name:"ระบุชื่อ",person:"ระบุชื่อผู้รับผิดชอบ",period:"YYYY-MM หรือ YYYY"}[k]||"");
  const control='<input name="'+k+'" type="'+kind+'" value="'+esc(item[k]??"")+'" '+(placeholder?'placeholder="'+placeholder+'"':"")+(kind==="number"?' min="0" step="0.01"':"")+' required>';
  return isAccount?'<label class="field account-form-field"><span>'+label+'</span>'+control+'<small>'+accountHelp[k][1]+'</small></label>':'<label class="field dialog-form-field"><span>'+label+'</span>'+control+(fieldHelp[k]?'<small>'+fieldHelp[k]+'</small>':"")+'</label>';
 }).join("");
 const heading=isAccount?'<div class="account-dialog-intro"><div><h3>'+title+'</h3><p>เพิ่มบัญชีที่คุณใช้เก็บหรือรับจ่ายเงิน กรอกข้อมูลพื้นฐานแล้วเลือกสัญลักษณ์</p></div></div>':'<div class="dialog-form-heading"><h3>'+title+'</h3><p>'+(isEdit?"ปรับปรุงรายละเอียดให้เป็นข้อมูลล่าสุด":isNewTransactionForm?"เลือกประเภทก่อน แล้วกรอกรายละเอียด":"กรอกข้อมูลด้านล่างให้ครบถ้วน")+'</p></div>';
 const categoryPreviewMarkup=["เพิ่มหมวดหมู่หลัก","เพิ่มหมวดหมู่ย่อย","เพิ่มหนี้"].includes(title)?'<section class="category-keyword-preview" data-category-keyword-preview><div class="category-keyword-preview-head"><strong>คำเชื่อมโยงหมวดหมู่</strong><small>กำหนดคำหรือข้อความที่เกี่ยวข้อง เพื่อช่วยให้ AI เข้าใจและจับคู่รายการกับหมวดหมู่นี้ได้ถูกต้อง</small></div><div class="category-keyword-preview-row"><span>characters</span><p data-preview-characters>—</p></div><div class="category-keyword-preview-row"><label for="category-words-input">words</label><input id="category-words-input" name="words" type="text" data-preview-words-input placeholder="พิมพ์คำเพิ่มเติม คั่นด้วย ,"></div></section>':"";
 const typeStep=isNewTransactionForm?'<section class="transaction-step transaction-step-type" data-transaction-step="type"><div class="transaction-step-intro"><h4>เลือกประเภทธุรกรรม</h4><p>เริ่มต้นด้วยการเลือกว่าคุณกำลังบันทึกเงินแบบไหน</p></div><input type="hidden" name="type" value=""><div class="transaction-type-options"><button type="button" class="transaction-type-option transaction-income" data-transaction-type="income"><span class="transaction-type-topline"><span>01</span><span class="transaction-type-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></span></span><span class="transaction-type-copy"><strong>รายรับ</strong><small>เงินเข้าบัญชีของคุณ</small></span></button><button type="button" class="transaction-type-option transaction-expense" data-transaction-type="expense"><span class="transaction-type-topline"><span>02</span><span class="transaction-type-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m-6-6 6 6 6-6"/></svg></span></span><span class="transaction-type-copy"><strong>รายจ่าย</strong><small>เงินออกจากบัญชีของคุณ</small></span></button><button type="button" class="transaction-type-option transaction-transfer" data-transaction-type="transfer"><span class="transaction-type-topline"><span>03</span><span class="transaction-type-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/></svg></span></span><span class="transaction-type-copy"><strong>โอนเงิน</strong><small>ย้ายเงินระหว่างบัญชี</small></span></button></div><div class="transaction-step-footer"><span>คุณสามารถเปลี่ยนประเภทได้ในขั้นตอนถัดไป</span><button type="button" class="btn" data-cancel>ยกเลิก</button></div></section>':'';
 const detailStep=isNewTransactionForm?'<section class="transaction-step transaction-step-details" data-transaction-step="details" hidden><div class="transaction-step-detail-head"><div><h4>รายละเอียดธุรกรรม</h4><p>กรอกข้อมูลให้ครบถ้วนก่อนบันทึก</p></div><button type="button" class="transaction-change-type" data-transaction-back>เปลี่ยนประเภท</button></div><div class="field-grid">'+markup+'</div></section>':'<div class="field-grid '+(isAccount?"account-form-grid":"")+'">'+markup+'</div>';
 overlay.innerHTML='<form class="dialog '+(isEdit?"dialog-edit ":"")+(isAccount?"dialog-account":"dialog-form")+'">'+heading+(isNewTransactionForm?typeStep+detailStep:detailStep)+categoryPreviewMarkup+'<div class="dialog-actions" '+(isNewTransactionForm?'hidden':'')+'><button type="button" class="btn" data-cancel>ยกเลิก</button><button class="btn primary">'+(isAccount?"เพิ่มบัญชี":isEdit?"บันทึกการแก้ไข":"เพิ่มข้อมูล")+'</button></div></form>';
 document.body.append(overlay);
 applyLanguage(overlay);
 if(isAccount){
  const accountType=overlay.querySelector('select[name="type"]');
 }
 const categoryNameInput=overlay.querySelector('input[name="name"]');
 const categoryPreviewElement=overlay.querySelector("[data-category-keyword-preview]");
 const updateCategoryPreview=()=>{
  if(!categoryPreviewElement)return;
  const generated=buildCategoryKeywords(categoryNameInput?.value||"");
  categoryPreviewElement.querySelector("[data-preview-characters]").textContent=generated.characters.length?generated.characters.join(" · "):"พิมพ์ชื่อเพื่อดูตัวอย่าง";
  const wordsInput=categoryPreviewElement.querySelector("[data-preview-words-input]");if(wordsInput&&!wordsInput.dataset.userEdited)wordsInput.value=generated.words.join(", ");
 };
 if(categoryPreviewElement){const wordsInput=categoryPreviewElement.querySelector("[data-preview-words-input]");wordsInput?.addEventListener("input",()=>{wordsInput.dataset.userEdited="true"});categoryNameInput?.addEventListener("input",updateCategoryPreview);updateCategoryPreview();}
 if(title==="เพิ่มหนี้"){
  const principal=overlay.querySelector('input[name="principal"]'),remaining=overlay.querySelector('input[name="remaining"]'),payment=overlay.querySelector('input[name="payment"]');
  let remainingAuto=true,paymentAuto=true;
  remaining?.addEventListener("input",()=>{remainingAuto=false});
  payment?.addEventListener("input",()=>{paymentAuto=false});
  principal?.addEventListener("input",()=>{if(remainingAuto&&remaining)remaining.value=principal.value;if(paymentAuto&&payment)payment.value=principal.value});
 }
 overlay.querySelectorAll("[data-cancel]").forEach(button=>{button.onclick=event=>{event.preventDefault();event.stopPropagation();overlay.remove();};});
 const budgetPeriod=overlay.querySelector("[data-budget-period]");
 if(budgetPeriod){
  const typeInput=overlay.querySelector('input[name="periodType"]'),periodInput=budgetPeriod.querySelector('input[name="period"]');
  const monthWrap=budgetPeriod.querySelector("[data-budget-month]"),yearWrap=budgetPeriod.querySelector("[data-budget-year]");
  const monthValue=monthWrap.querySelector('input[type="hidden"]'),yearValue=yearWrap.querySelector('input[type="hidden"]');
  const syncBudgetPeriod=()=>{
   const yearly=typeInput?.value==="year";
   monthWrap.hidden=yearly;
   periodInput.value=yearly?yearValue.value:yearValue.value+"-"+monthValue.value;
  };
  syncBudgetPeriod();
  const typeSelect=typeInput?.closest("[data-form-select]");
  typeSelect?.querySelectorAll(".form-select-option").forEach(option=>option.addEventListener("click",()=>setTimeout(syncBudgetPeriod,0)));
  [monthWrap,yearWrap].forEach(wrap=>wrap.querySelectorAll(".form-select-option").forEach(option=>option.addEventListener("click",()=>setTimeout(syncBudgetPeriod,0))));
 }
 overlay.querySelectorAll("[data-form-select]").forEach(select=>{
  const trigger=select.querySelector(".form-select-trigger"),menu=select.querySelector(".form-select-menu"),value=select.querySelector('input[type="hidden"]');
  trigger.onclick=()=>{
   const opening=menu.hidden;
   overlay.querySelectorAll(".form-select-menu").forEach(other=>{other.hidden=true;other.previousElementSibling?.setAttribute("aria-expanded","false")});
   menu.hidden=!opening;trigger.setAttribute("aria-expanded",String(opening));
  };
  select.querySelectorAll(".form-select-option").forEach(option=>option.onclick=()=>{
   value.value=option.dataset.value;
   trigger.querySelector("span").textContent=option.textContent;
   select.querySelectorAll(".form-select-option").forEach(choice=>{const active=choice===option;choice.classList.toggle("is-selected",active);choice.setAttribute("aria-selected",String(active))});
   menu.hidden=true;trigger.setAttribute("aria-expanded","false");
  });
 });
 const transactionType=overlay.querySelector('input[name="type"]');
 if(isNewTransactionForm&&transactionType){
  const typeStep=overlay.querySelector('[data-transaction-step="type"]'),detailStep=overlay.querySelector('[data-transaction-step="details"]'),actions=overlay.querySelector(".dialog-actions"),typeButtons=overlay.querySelectorAll("[data-transaction-type]");
  const chooseType=type=>{
   transactionType.value=type;
   typeButtons.forEach(button=>button.classList.toggle("is-selected",button.dataset.transactionType===type));
   typeStep.hidden=true;detailStep.hidden=false;actions.hidden=false;
   const transfer=type==="transfer";
   ["subcategoryId","accountId","fromAccountId","toAccountId"].forEach(key=>{
    const field=overlay.querySelector('[data-transaction-field="'+key+'"]');
    if(field)field.hidden=(key==="subcategoryId"||key==="accountId")?transfer:!transfer;
   });
  };
  typeButtons.forEach(button=>button.addEventListener("click",()=>chooseType(button.dataset.transactionType)));
  overlay.querySelector("[data-transaction-back]").onclick=()=>{detailStep.hidden=true;actions.hidden=true;typeStep.hidden=false;};
 }
 if(isTransactionForm&&!isEdit){
  const descriptionInput=overlay.querySelector('input[name="description"]');
  const subcategorySelect=overlay.querySelector('[data-transaction-field="subcategoryId"] [data-form-select]');
  const sortSubcategoryOptions=()=>{
   if(!descriptionInput||!subcategorySelect)return;
   const query=descriptionInput.value.trim();
   const matches=query?chatCategoryMatches(query):[];
   const rank=new Map(matches.map((match,index)=>[String(match.subcategoryId),{score:match.score,rank:index}]));
   const menu=subcategorySelect.querySelector(".form-select-menu");
   if(!menu)return;
   const options=[...menu.querySelectorAll(".form-select-option")];
   options.sort((a,b)=>{
    const left=rank.get(String(a.dataset.value)),right=rank.get(String(b.dataset.value));
    if(left&&right)return right.score-left.score||left.rank-right.rank;
    if(left)return -1;
    if(right)return 1;
    return 0;
   }).forEach(option=>menu.append(option));
  };
  descriptionInput?.addEventListener("input",sortSubcategoryOptions);
  sortSubcategoryOptions();
 }

  overlay.querySelectorAll("[data-date-picker]").forEach(picker=>{
  const input=picker.querySelector(".fm-date-value"),trigger=picker.querySelector(".fm-date-trigger"),label=picker.querySelector(".fm-date-label"),panel=picker.querySelector(".fm-date-panel"),title=picker.querySelector("[data-date-title]"),days=picker.querySelector("[data-date-days]");
  const today=bangkokNow(),parse=value=>{if(!value)return new Date(today.getFullYear(),today.getMonth(),1);const [y,m]=value.split("-").map(Number);return new Date(y,m-1,1)};
  let month=parse(input.value);
  const pad=value=>String(value).padStart(2,"0"),key=date=>date.getFullYear()+"-"+pad(date.getMonth()+1)+"-"+pad(date.getDate());
  const render=()=>{
   const year=month.getFullYear(),m=month.getMonth(),first=new Date(year,m,1).getDay(),count=new Date(year,m+1,0).getDate();
   title.textContent=month.toLocaleDateString(dateLocale(),{month:"long",year:"numeric"});
   days.replaceChildren();
   for(let i=0;i<first;i++)days.append(document.createElement("span"));
   for(let n=1;n<=count;n++){
    const date=new Date(year,m,n),button=document.createElement("button"),value=key(date);
    button.type="button";button.textContent=String(n);button.dataset.dateValue=value;
    if(value===key(today))button.classList.add("is-today");
    if(value===input.value)button.classList.add("is-selected");
    button.setAttribute("aria-pressed",String(value===input.value));
    days.append(button);
   }
  };
  const close=()=>{panel.hidden=true;trigger.setAttribute("aria-expanded","false")};
  trigger.onclick=()=>{const opening=panel.hidden;overlay.querySelectorAll(".fm-date-panel").forEach(other=>{other.hidden=true;other.previousElementSibling?.setAttribute("aria-expanded","false")});panel.hidden=!opening;trigger.setAttribute("aria-expanded",String(opening));if(opening)render()};
  panel.querySelectorAll("[data-date-month]").forEach(button=>button.onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()+Number(button.dataset.dateMonth),1);render()});
  days.onclick=event=>{const button=event.target.closest("[data-date-value]");if(!button)return;input.value=button.dataset.dateValue;input.dispatchEvent(new Event("change",{bubbles:true}));label.textContent=new Date(input.value+"T00:00:00").toLocaleDateString(dateLocale(),{day:"numeric",month:"short",year:"numeric"});month=parse(input.value);close();render()};
  picker.querySelector("[data-date-today]").onclick=()=>{input.value=key(today);input.dispatchEvent(new Event("change",{bubbles:true}));label.textContent=today.toLocaleDateString(dateLocale(),{day:"numeric",month:"short",year:"numeric"});month=parse(input.value);close();render()};
  input.addEventListener("change",()=>{label.textContent=input.value?new Date(input.value+"T00:00:00").toLocaleDateString(dateLocale(),{day:"numeric",month:"short",year:"numeric"}):translateText("เลือกวันที่");month=parse(input.value);render()});
 });
 if(isAccount){
  const typeInput=overlay.querySelector('input[name="type"]'),cardPanel=overlay.querySelector("[data-credit-limit-panel]");
  const syncCardPanel=()=>{const isCard=typeInput?.value==="บัตร";overlay.querySelector(".dialog")?.classList.toggle("is-credit-card",isCard);if(!cardPanel)return;cardPanel.hidden=!isCard;const limitInput=cardPanel.querySelector('input[name="creditLimit"]');if(limitInput)limitInput.required=isCard;};
  overlay.querySelectorAll('[data-form-select] .form-select-option').forEach(option=>{if(option.closest('[data-form-select]')?.querySelector('input[name="type"]'))option.addEventListener("click",syncCardPanel)});
  syncCardPanel();
  const updateCreditHolder=()=>{
   overlay.querySelectorAll("[data-credit-holder]").forEach(node=>{node.textContent="XXXXXXXX"});
  };
  ["name","owner"].forEach(name=>overlay.querySelector('input[name="'+name+'"]')?.addEventListener("input",updateCreditHolder));
  updateCreditHolder();
  const creditLimitInput=overlay.querySelector('input[name="creditLimit"]');
  if(creditLimitInput){
   creditLimitInput.addEventListener("input",()=>{
    const cleaned=creditLimitInput.value.replace(/[^0-9.]/g,"");
    const dot=cleaned.indexOf(".");
    creditLimitInput.value=dot<0?cleaned:cleaned.slice(0,dot+1)+cleaned.slice(dot+1).replace(/\./g,"").slice(0,2);
   });
   creditLimitInput.addEventListener("blur",()=>{
    const raw=creditLimitInput.value.trim();
    if(raw==="")return;
    const amount=Number(raw);
    if(Number.isFinite(amount)&&amount>=0)creditLimitInput.value=amount.toFixed(2);
   });
  }
 }
 overlay.querySelectorAll("[data-icon-choice]").forEach(button=>button.onclick=()=>{
  overlay.querySelector('input[name="iconKey"]').value=button.dataset.iconChoice;
  overlay.querySelectorAll("[data-icon-choice]").forEach(option=>option.classList.toggle("is-selected",option===button));
 });
 overlay.onclick=e=>{if(e.target===overlay)overlay.remove()};
 overlay.querySelector("form").onsubmit=e=>{e.preventDefault();if(isTransactionForm&&!transactionType?.value){toast("กรุณาเลือกประเภทก่อนบันทึก");return}const dateInput=e.currentTarget.querySelector(".fm-date-value");if(dateInput&&!dateInput.value){toast("กรุณาเลือกวันที่");dateInput.focus();return}const values=Object.fromEntries(new FormData(e.currentTarget));overlay.remove();if(isEdit){onSave(values);toast("แก้ไขข้อมูลเรียบร้อยแล้ว")}else confirmAction("ยืนยันการเพิ่มข้อมูล",`ต้องการ${title}ใช่หรือไม่?`,()=>onSave(values),title+"เรียบร้อยแล้ว")};
}
let pendingReceipt=null;
function receiptDraft(data){
 const suggestedScope=data.scope==="business"?"business":"personal";const account=db.accounts.find(a=>a.scope===suggestedScope)||db.accounts[0];const scope=account?.scope==="business"?"business":"personal";const match=subcategoryOptions().find(option=>option.name===data.category||option.label===data.category);const info=subcategoryInfo(match?.id||defaultSubcategoryId(scope));const item={id:uid(),description:data.description||data.merchant||"รายการจากสลิป",amount:Number(data.amount||0),type:data.type==="income"?"income":"expense",subcategoryId:info.subcategoryId,date:data.date||localDate(),time:data.time||time(),scope,accountId:account?.id||""};
 return item;
}
function showReceiptDraft(data,log){
 const item=receiptDraft(data),box=document.createElement("div");box.className="confirm-box";
 const fields=[["description","รายการ",item.description],["amount","จำนวนเงิน",item.amount],["date","วันที่",item.date],["time","เวลา",item.time]];
 box.innerHTML='<b>ตรวจสอบข้อมูลจากสลิป</b><div class="receipt-fields">'+fields.map(([key,label,value])=>'<label>'+label+'<input data-field="'+key+'" value="'+esc(value)+'" '+(key==="amount"?'type="number" step="0.01" min="0"':'')+'></label>').join("")+'</div><div class="receipt-actions"><button class="btn primary" type="button" data-receipt-confirm>ยืนยันบันทึก</button><button class="btn" type="button" data-receipt-cancel>ยกเลิก</button></div>';
 applyLanguage(box);box.querySelector("[data-receipt-confirm]").onclick=()=>{for(const [key] of fields){const input=box.querySelector('[data-field="'+key+'"]');item[key]=key==="amount"?Number(input.value):input.value}if(!item.description||!(item.amount>0)){toast("กรุณาตรวจสอบรายการและจำนวนเงิน");return}confirmAction("ยืนยันการเพิ่มธุรกรรม",`ต้องการบันทึก “${item.description}” ใช่หรือไม่?`,()=>{db.transactions.push(item);persist();drawWindows();box.innerHTML="<b>บันทึกรายการเรียบร้อยแล้ว</b>";applyLanguage(box)},"เพิ่มธุรกรรมเรียบร้อยแล้ว")};
 box.querySelector("[data-receipt-cancel]").onclick=()=>box.remove();log.append(box);applyLanguage(box);log.scrollTop=log.scrollHeight;
}
async function processReceipt(file){
 const log=$("[data-chat-log]"),bubble=(s,cls="bot")=>{const el=document.createElement("div");el.className="bubble "+cls;el.textContent=s;applyLanguage(el);log.append(el);return el};
 if(!file||!file.type.startsWith("image/")){toast("กรุณาเลือกไฟล์ภาพสลิป");return}
 const preview=$("[data-receipt-preview]"),url=URL.createObjectURL(file);
 preview.hidden=false;preview.innerHTML='<img alt="ตัวอย่างสลิป" src="'+url+'"><button type="button" class="btn" data-remove-receipt>เอาไฟล์ออก</button>';applyLanguage(preview);
 $("[data-receipt-name]").textContent=file.name;
 preview.querySelector("[data-remove-receipt]").onclick=()=>{pendingReceipt=null;preview.hidden=true;preview.replaceChildren();$("#receipt-file").value="";$("[data-receipt-name]").textContent="รองรับ JPG, PNG, WEBP";applyLanguage($("[data-receipt-name]"));URL.revokeObjectURL(url)};
 bubble("แนบไฟล์แล้ว: "+file.name,"user");
 const status=bubble("กำลังส่งภาพให้ระบบอ่านข้อมูล…");
 try{
  const formData=new FormData();formData.append("file",file);
  const response=await fetch("/api/receipts/parse",{method:"POST",body:formData});
  if(!response.ok)throw new Error(response.status===404?"ยังไม่ได้ติดตั้งบริการ OCR ที่ /api/receipts/parse":"ระบบอ่านสลิปไม่สำเร็จ ("+response.status+")");
  const result=await response.json();status.remove();
  if(!result||typeof result!=="object")throw new Error("รูปแบบผลลัพธ์ไม่ถูกต้อง");
  showReceiptDraft(result,log);bubble("อ่านข้อมูลเสร็จแล้ว กรุณาตรวจสอบก่อนยืนยันบันทึก");
 }catch(error){status.textContent=error.message+" · ภาพยังไม่ถูกบันทึก กรุณาลองใหม่เมื่อเชื่อมต่อบริการ OCR";applyLanguage(status);status.classList.add("error")}
}
function normalizeChatMatchText(value){
 return String(value||"").toLocaleLowerCase("th").normalize("NFC").replace(/[0-9][0-9,]*(?:\.[0-9]{1,2})?/g,"").replace(/บาท|บันทึกรายการ|บันทึก|รายการ|จำนวน|ซื้อ|จ่าย|ชำระ/g,"").replace(/[\s.,!?、，。:;'"“”‘’()[\]{}<>_\-\/\\]+/g,"").trim();
}
function chatCharacterScore(query,candidate){
 const source=Array.from(query),target=Array.from(candidate);
 if(!source.length||!target.length)return 0;
 const counts=new Map();
 target.forEach(char=>counts.set(char,(counts.get(char)||0)+1));
 let matched=0;
 source.forEach(char=>{const count=counts.get(char)||0;if(count>0){matched++;counts.set(char,count-1)}});
 return matched/source.length;
}
function chatLearningKey(message){
 return normalizeChatMatchText(message).slice(0,80);
}
function chatCategoryMatches(message){
 const query=normalizeChatMatchText(message),learningKey=chatLearningKey(message);
 if(!query)return [];
 const learned=db.chatMatches&&learningKey?db.chatMatches[learningKey]:null;
 return (db.categories||[]).flatMap(group=>(group.children||[]).map(child=>{
  const name=String(child.name||"");
  const words=Array.isArray(child.words)?child.words.filter(Boolean).map(String):[name];
  const chars=Array.isArray(child.characters)&&child.characters.length?Array.from(child.characters.join("")):Array.from(name);
  const matchedWords=words.filter(word=>query.includes(normalizeChatMatchText(word)));
  const totalWeight=words.reduce((sum,word)=>sum+Math.max(1,Array.from(normalizeChatMatchText(word)).length),0);
  const matchedWeight=matchedWords.reduce((sum,word)=>sum+Math.max(1,Array.from(normalizeChatMatchText(word)).length),0);
  const wordScore=totalWeight?matchedWeight/totalWeight:0;
  const charScore=chatCharacterScore(query,chars.join(""));
  const exactName=normalizeChatMatchText(name)===query;
  const score=Math.min(100,(wordScore*.7+charScore*.3)*100+(exactName?5:0));
  const isLearned=!!(learned&&String(learned.subcategoryId)===String(child.id));
  return {categoryId:group.id,categoryName:group.name,subcategoryId:child.id,subcategoryName:name,scope:group.id==="cg3"||group.name==="ค่าใช้จ่ายร้านค้า"?"business":"personal",score,rankScore:score+(isLearned?100:0),wordScore:wordScore*100,charScore:charScore*100,matchedWords,isLearned};
 })).filter(item=>item.score>0||item.isLearned).sort((a,b)=>b.rankScore-a.rankScore||b.score-a.score||b.wordScore-a.wordScore||a.subcategoryName.length-b.subcategoryName.length);
}
function chatTransactionType(message,categoryMatch=null){
 const text=String(message||"").toLocaleLowerCase("th").normalize("NFC");
 if(/โอน|ย้ายเงิน/.test(text))return "transfer";
 const incomePattern=/รายได้|รายรับ|รับเงิน|ได้รับ|ได้เงิน|เงินเข้า|ขาย|รับชำระ|(?<!ไม่)ได้/g;
 const expensePattern=/รายจ่าย|จ่าย|ซื้อ|ชำระ|เสียเงิน|เงินออก|ค่า/g;
 const incomeMatches=[...text.matchAll(incomePattern)];
 const expenseMatches=[...text.matchAll(expensePattern)];
 if(incomeMatches.length&&!expenseMatches.length)return "income";
 if(expenseMatches.length&&!incomeMatches.length)return "expense";
 if(incomeMatches.length&&expenseMatches.length){
  const incomeIndex=incomeMatches[incomeMatches.length-1].index;
  const expenseIndex=expenseMatches[expenseMatches.length-1].index;
  return incomeIndex>expenseIndex?"income":"expense";
 }
 const categoryText=String(categoryMatch?.categoryName||"")+" "+String(categoryMatch?.subcategoryName||"");
 if(/รายได้|รายรับ|เงินเดือน|รายได้จาก|รายรับจาก|ขายสินค้า|ยอดขาย|กำไร/.test(categoryText))return "income";
 if(/รายจ่าย|ค่าใช้จ่าย|ค่าใช้|ค่าอาหาร|ค่าบ้าน|ค่าเดินทาง|ค่าไฟ|ค่าน้ำ|ค่าจ้าง|ต้นทุน|หนี้|ชำระหนี้/.test(categoryText))return "expense";
 return "expense";
}

const chatMenuCatalog=[
 {id:"dashboard",name:"ภาพรวมการเงิน",description:"ดูรายรับ รายจ่าย ยอดคงเหลือ และสถานะการเงินโดยรวม",keywords:["ภาพรวมการเงิน","สรุปการเงิน","สถานะการเงิน","ดูเงินทั้งหมด","รายรับรายจ่ายรวม","เงินเหลือเท่าไหร่","ฐานะการเงิน"]},
 {id:"transactions",name:"ธุรกรรม",description:"เพิ่มและตรวจสอบรายการรายรับ รายจ่าย และโอนเงิน",keywords:["บันทึกรายรับ","บันทึกรายจ่าย","เพิ่มรายการ","ประวัติรายการ","ประวัติธุรกรรม","รายการเงินเข้า","รายการเงินออก","ซื้อของ","บันทึกค่าใช้จ่าย"]},
 {id:"accounts",name:"บัญชี",description:"จัดการบัญชีเงินสด ธนาคาร และดูยอดคงเหลือแต่ละบัญชี",keywords:["บัญชีธนาคาร","เพิ่มบัญชี","จัดการบัญชี","ยอดเงินในบัญชี","เงินในธนาคาร","บัญชีที่มี","ยอดบัญชี"]},
 {id:"financialplanning",name:"วางแผนการเงิน",description:"ดูงบประมาณ ภาระชำระ กระแสเงินสด และแนวโน้มเงินในหน้าเดียว",keywords:["ตั้งงบประมาณ","งบรายเดือน","งบรายปี","กำหนดงบ","จำกัดค่าใช้จ่าย","คุมงบ","แผนค่าใช้จ่าย","วางแผนค่าใช้จ่าย","ต้องจ่ายอะไร","จ่ายวันไหน","วันครบกำหนด","ค่าใช้จ่ายประจำ","กระแสเงินสด","เงินเข้าออก","เงินสดคงเหลือ","เงินจะพอไหม","เงินเหลือปลายเดือน","คาดการณ์การเงิน","คาดการณ์เงิน","เดือนหน้าจะเหลือ"]},
 {id:"financialhealth",name:"สุขภาพทางการเงิน",description:"ประเมินสินทรัพย์ หนี้สิน และความพร้อมของเงินสำรองฉุกเฉิน",keywords:["สุขภาพการเงิน","สุขภาพทางการเงิน","การเงินดีไหม","ฐานะมั่นคงไหม","เงินสำรองฉุกเฉิน","เงินฉุกเฉิน","ยอดหนี้","หนี้คงเหลือ","วางแผนชำระหนี้","แผนปลดหนี้","ความมั่นคงทางการเงิน"]},
 {id:"goals",name:"เป้าหมายการเงิน",description:"ตั้งเป้าหมายออมเงินและติดตามความคืบหน้า",keywords:["เป้าหมายการเงิน","กำหนดเป้าหมาย","ตั้งเป้าหมาย","เป้าหมายออมเงิน","อยากเก็บเงิน","วางแผนออม","เก็บเงินซื้อ","ออมเงินให้ได้"]},
 {id:"categories",name:"จัดการหมวดหมู่",description:"จัดกลุ่มรายรับรายจ่ายและผูกบัญชีกับหมวดหมู่",keywords:["จัดหมวดหมู่","เพิ่มหมวดหมู่","หมวดรายจ่าย","หมวดหมู่ย่อย","แก้หมวดหมู่"]},
 {id:"priority",name:"จัดลำดับความสำคัญ",description:"กำหนดลำดับความสำคัญของค่าใช้จ่าย",keywords:["ลำดับความสำคัญ","จัดลำดับค่าใช้จ่าย","จัดสรรเงิน","ค่าใช้จ่ายจำเป็น"]},
 {id:"assets",name:"สินทรัพย์",description:"บันทึกและติดตามมูลค่าสินทรัพย์",keywords:["สินทรัพย์","ทรัพย์สิน","มูลค่าทรัพย์สิน","บันทึกทรัพย์สิน"]},
 {id:"stocks",name:"หุ้น",description:"ติดตามหุ้นและมูลค่าพอร์ต",keywords:["หุ้น","ซื้อหุ้น","ขายหุ้น","พอร์ตหุ้น","ราคาหุ้น"]},
 {id:"tax",name:"ภาษีส่วนบุคคล",description:"ประเมินภาษีเงินได้บุคคลธรรมดาแยกตามบัญชี",keywords:["ภาษีบุคคล","ภาษีเงินได้บุคคลธรรมดา","คำนวณภาษี","ลดหย่อนภาษี","ภาษีเงินได้"]},
 {id:"business",name:"ผลประกอบการธุรกิจ",description:"ดูยอดขาย ต้นทุน ค่าใช้จ่าย และกำไรของธุรกิจ",keywords:["การเงินร้านค้า","บัญชีร้านค้า","ยอดขาย","ต้นทุนร้าน","กำไรร้าน","รายรับร้าน","ค่าใช้จ่ายร้าน","ธุรกิจ"]},
 {id:"calendar",name:"ปฏิทินนัดหมาย",description:"วางแผนและติดตามกำหนดการ",keywords:["ปฏิทิน","นัดหมาย","กำหนดการ","ตารางเวลา","เตือนความจำ"]}
];
function chatMenuMatches(message){
 const query=normalizeChatMatchText(message);
 if(!query)return [];
 const results=chatMenuCatalog.map(item=>{
  let score=0,matched=[];
  item.keywords.forEach(keyword=>{
   const key=normalizeChatMatchText(keyword);
   if(key&&query.includes(key)){
    const weight=Math.min(1.8,0.65+Array.from(key).length/12);
    score+=weight;matched.push(keyword);
   }
  });
  const title=normalizeChatMatchText(item.name);
  if(title&&query.includes(title)){score+=1.4;matched.push(item.name);}
  const unique=[...new Set(matched)];
  return {...item,score,matched:unique};
 }).filter(item=>item.score>=0.9)
 .sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name,"th"));
 return results.slice(0,3);
}
function chatMenuIntent(message){
 const text=String(message||"").toLocaleLowerCase("th");
 return /เมนู|หน้าไหน|ไปหน้า|อยาก|ช่วย|แนะนำ|วางแผน|กำหนด|ตั้งเป้า|ต้องการ|ดู|เปิด|เช็ค|ตรวจสอบ|จัดการ|คำนวณ|มีเงินเหลือ|ต้องจ่าย/.test(text);
}
function chatFinancialAdviceIntent(message){
 const text=String(message||"").replace(/\\s+/g,"");
 return /วางแผนการเงิน/.test(text)&&/(อย่างไร|ยังไง|อย่างไง|ทำอย่างไร|เริ่มต้น|ควรทำ)/.test(text);
}
function showChatFinancialAdvice(log){
 const advice=document.createElement("div");advice.className="bubble bot";
 advice.textContent="การวางแผนการเงินควรเริ่มจากการรู้สถานะการเงินของตัวเอง แล้วค่อยจัดสรรเงินให้สอดคล้องกับเป้าหมาย โดยทำตามขั้นตอนนี้:\\n\\n1. ตรวจสอบรายรับ รายจ่าย และเงินคงเหลือในแต่ละเดือน\\n2. แยกค่าใช้จ่ายจำเป็นออกจากค่าใช้จ่ายที่ลดได้\\n3. กำหนดงบประมาณให้แต่ละหมวด และกันเงินสำหรับภาระที่ต้องจ่าย\\n4. วางแผนชำระหนี้ โดยให้ความสำคัญกับหนี้ดอกเบี้ยสูง\\n5. สร้างเงินสำรองฉุกเฉินให้เพียงพอกับค่าใช้จ่ายหลายเดือน\\n6. ตั้งเป้าหมายการออมที่ชัดเจน พร้อมกำหนดจำนวนเงินและระยะเวลา\\n7. ทบทวนแผนทุกเดือน แล้วปรับตามรายรับและสถานการณ์จริง";
 log.append(advice);
 const relatedIds=["cashflow","budgets","debtplan","emergency","goals"];
 const related=chatMenuCatalog.filter(item=>relatedIds.includes(item.id)).map(item=>({...item,matched:["เกี่ยวข้องกับการวางแผนการเงิน"]}));
 showChatMenuRecommendations(related,log);
}
function showChatMenuRecommendations(matches,log){
 const box=document.createElement("div");box.className="chat-menu-recommendations";
 const heading=document.createElement("strong");heading.className="chat-menu-heading";heading.textContent="เมนูที่แนะนำสำหรับเรื่องนี้";
 const intro=document.createElement("p");intro.className="chat-menu-intro";intro.textContent="ผมจับคู่จากคำสำคัญและความหมายของสิ่งที่คุณต้องการ แล้วเลือกหน้าที่เกี่ยวข้องที่สุด";
 const list=document.createElement("div");list.className="chat-menu-list";
 matches.forEach((item,index)=>{
  const card=document.createElement("article");card.className="chat-menu-card";
  const copy=document.createElement("div");copy.className="chat-menu-card-copy";
  const title=document.createElement("strong");title.textContent=(index+1)+". "+item.name;
  const description=document.createElement("small");description.textContent=item.description;
  const matched=document.createElement("small");matched.className="chat-menu-match-terms";matched.textContent="คำที่ตรงกัน: "+item.matched.slice(0,3).join(" · ");
  const button=document.createElement("button");button.type="button";button.className="btn primary chat-menu-open";button.textContent="เปิดเมนู";
  button.onclick=()=>{openWindow(item.id);$("#ai-chat-panel").hidden=true;};
  copy.append(title,description,matched);card.append(copy,button);list.append(card);
 });
 box.append(heading,intro,list);log.append(box);applyLanguage(box);
}

function chatSend(form){
 const input=form.elements.message,text=input.value.trim();if(!text&&!pendingReceipt)return;
 const log=$("[data-chat-log]"),bubble=(s,cls)=>{const el=document.createElement("div");el.className="bubble "+cls;el.textContent=s;if(cls!=="user")applyLanguage(el);log.append(el);return el};
 const sentBubble=text?bubble(text,"user"):null;
 if(text)input.value="";
 if(pendingReceipt){const file=pendingReceipt;pendingReceipt=null;processReceipt(file);return}
 const match=text.match(/([0-9][0-9,]*(?:\.[0-9]{1,2})?)/);
 const menuRecommendations=chatMenuMatches(text);
 if(!match&&chatFinancialAdviceIntent(text)){
  showChatFinancialAdvice(log);
 }else if(chatMenuIntent(text)&&menuRecommendations.length&&(!match||/เมนู|หน้าไหน|ไปหน้า|อยาก|ช่วย|แนะนำ|วางแผน|กำหนด|ตั้งเป้า|ต้องการ|ดู|เปิด|เช็ค|ตรวจสอบ|จัดการ|คำนวณ|มีเงินเหลือ|ต้องจ่าย/.test(text))){
  showChatMenuRecommendations(menuRecommendations,log);
 }else if(match&&/โอน|ย้ายเงิน/.test(text)){
  bubble("ตรวจพบคำสั่งโอนเงิน แต่ยังต้องระบุบัญชีต้นทางและบัญชีปลายทางก่อนบันทึก กรุณาใช้หน้าธุรกรรมสำหรับการโอนเงิน","bot");
 }else if(match&&(chatCategoryMatches(text).length||/บันทึก|จ่าย|ซื้อ|ค่า|ออม|ลงทุน|เก็บเงิน|รับเงิน|รายรับ|ได้เงิน|เงินเข้า|ขายได้|รับชำระ/.test(text))){
  const ranked=chatCategoryMatches(text),top=ranked.slice(0,3),amount=Number(match[0].replace(/,/g,""));
  if(!top.length){
   bubble("ยังไม่พบหมวดหมู่ที่ตรงกับข้อความนี้ กรุณาพิมพ์ชื่อรายการหรือหมวดหมู่ให้ชัดเจนขึ้น","bot");
  }else{
   const description=text.replace(match[0],"").replace(/บันทึก|บาท/g,"").trim()||top[0].subcategoryName;
   let type=chatTransactionType(text,top[0]);const phraseKey=chatLearningKey(text);
   const box=document.createElement("div");box.className="confirm-box";
   const allAccountOptions=Array.isArray(db.accounts)?db.accounts:[];
   const heading=document.createElement("div");heading.className="chat-match-heading";
   heading.textContent="เลือกหมวดหมู่ที่ตรงกับรายการนี้ · "+money(amount);
   const list=document.createElement("div");list.className="chat-match-options";
   let optionOffset=0;
   let selectedCandidate=null;
   let selectedAccountId="";
   const accountPrompt=document.createElement("div");accountPrompt.className="chat-account-prompt";accountPrompt.hidden=true;
   let pendingTransaction=null;
   let detail=null;
   let actions=null;
   const confirmCategoryAccount=(account)=>{
    if(!selectedCandidate)return;
    if(!account){toast("กรุณาเลือกบัญชี");return;}
    const info=subcategoryInfo(selectedCandidate.subcategoryId);
    const selectedMainCategory=(db.categories||[]).find(group=>String(group.id)===String(info.categoryId));
    const selectedLinkedIds=Array.isArray(selectedMainCategory?.accountIds)?selectedMainCategory.accountIds.map(String):[];
    if((selectedLinkedIds.length&&!selectedLinkedIds.includes(String(account.id)))||(account.scope&&info.scope&&account.scope!==info.scope)){
     const warning=document.createElement("div");warning.className="chat-account-warning";warning.textContent="บัญชีนี้ไม่ตรงกับขอบเขตของหมวดหมู่ กรุณาเลือกบัญชีใหม่";
     accountPrompt.querySelector(".chat-account-warning")?.remove();accountPrompt.append(warning);return;
    }
    accountPrompt.querySelector(".chat-account-warning")?.remove();
    pendingTransaction={id:uid(),description,amount,type,subcategoryId:info.subcategoryId,date:localDate(),time:time(),scope:account.scope||info.scope,accountId:account.id};
    if(!detail){
     detail=document.createElement("div");detail.className="chat-match-details";
     actions=document.createElement("div");actions.className="chat-match-actions";
     const yes=document.createElement("button");yes.type="button";yes.className="btn primary";yes.textContent="ยืนยันบันทึก";
     const no=document.createElement("button");no.type="button";no.className="btn";no.textContent="ยกเลิก";
     yes.onclick=()=>{
      if(!pendingTransaction)return;
      const transaction=pendingTransaction;
      if(phraseKey){
       const previous=db.chatMatches&&db.chatMatches[phraseKey];
       db.chatMatches=db.chatMatches||{};
       db.chatMatches[phraseKey]={subcategoryId:selectedCandidate.subcategoryId,categoryId:selectedCandidate.categoryId,count:Number(previous?.count||0)+1,updatedAt:new Date().toISOString()};
      }
      db.transactions.push(transaction);persist();drawWindows();box.classList.add("is-completed");actions.remove();accountPrompt.remove();heading.remove();list.remove();otherOptions.remove();
      detail.replaceChildren();detail.className="chat-match-details chat-receipt";
      const receiptHead=document.createElement("div");receiptHead.className="chat-receipt-head";
      const receiptMark=document.createElement("span");receiptMark.className="chat-receipt-mark";receiptMark.textContent="✓";
      const receiptTitle=document.createElement("div");receiptTitle.className="chat-receipt-title";
      const receiptTitleStrong=document.createElement("strong");receiptTitleStrong.textContent="บันทึกสำเร็จ";
      const receiptTitleSmall=document.createElement("small");receiptTitleSmall.textContent="บันทึกธุรกรรมลงบัญชีแล้ว";
      receiptTitle.append(receiptTitleStrong,receiptTitleSmall);receiptHead.append(receiptMark,receiptTitle);
      const receiptAmount=document.createElement("div");receiptAmount.className="chat-receipt-amount "+(type==="income"?"is-income":"is-expense");
      const receiptAmountLabel=document.createElement("small");receiptAmountLabel.textContent=type==="income"?"รายรับ":"รายจ่าย";
      const receiptAmountValue=document.createElement("strong");receiptAmountValue.textContent=(type==="income"?"+":"−")+money(transaction.amount);
      receiptAmount.append(receiptAmountLabel,receiptAmountValue);
      const receiptRows=document.createElement("div");receiptRows.className="chat-receipt-rows";
      const addReceiptRow=(label,value)=>{const row=document.createElement("div");row.className="chat-receipt-row";const key=document.createElement("span");key.textContent=label;const val=document.createElement("strong");val.textContent=value||"—";row.append(key,val);receiptRows.append(row)};
      addReceiptRow("รายการ",transaction.description);
      addReceiptRow("หมวดหมู่",selectedCandidate.categoryName+" / "+selectedCandidate.subcategoryName);
      const savedAccount=allAccountOptions.find(item=>String(item.id)===String(transaction.accountId));
      addReceiptRow("บัญชี",savedAccount?.name||savedAccount?.accountName||"ไม่ระบุบัญชี");
      addReceiptRow("วันที่",transaction.date);
      addReceiptRow("เวลา",transaction.time);
      if(phraseKey)addReceiptRow("การเรียนรู้","จดจำหมวดหมู่นี้ไว้แล้ว");
      detail.append(receiptHead,receiptAmount,receiptRows);applyLanguage(detail);
      if(sentBubble){const status=document.createElement("small");status.className="chat-save-status";status.setAttribute("aria-label","บันทึกรายการแล้ว");const check=document.createElement("span");check.className="chat-save-check";check.setAttribute("aria-hidden","true");check.textContent="✓";const label=document.createElement("span");label.textContent="บันทึกรายการแล้ว";status.append(check,label);sentBubble.append(status)}
     };
     no.onclick=()=>{detail.textContent="ยกเลิกการบันทึกธุรกรรมแล้ว แต่ระบบยังจดจำหมวดหมู่ที่คุณเลือกไว้สำหรับครั้งต่อไป";actions.remove();applyLanguage(detail)};
     actions.append(yes,no);box.append(detail,actions);
    }
    detail.textContent="รายการ: "+pendingTransaction.description+"\nจำนวนเงิน: "+money(pendingTransaction.amount)+"\nประเภท: "+(type==="income"?"รายรับ":"รายจ่าย")+"\nหมวดหมู่: "+selectedCandidate.categoryName+" / "+selectedCandidate.subcategoryName+"\nบัญชี: "+(account.name||account.accountName||"บัญชี")+"\n"+(phraseKey?"จดจำการเลือกนี้ไว้ใช้ครั้งต่อไป":"");
    applyLanguage(detail);
   };
   const renderAccountPrompt=(candidate)=>{
    selectedCandidate=candidate;
    type=chatTransactionType(text,candidate);
    list.hidden=true;otherOptions.hidden=true;
    const info=subcategoryInfo(candidate.subcategoryId);
    const mainCategory=(db.categories||[]).find(group=>String(group.id)===String(info.categoryId));
    const linkedIds=Array.isArray(mainCategory?.accountIds)?mainCategory.accountIds.map(String):[];
    const linkedOptions=linkedIds.length?allAccountOptions.filter(account=>linkedIds.includes(String(account.id))):[];
    const accountOptions=linkedOptions.length?linkedOptions:allAccountOptions;
    const recent=[...(db.transactions||[])].reverse().find(item=>item.accountId&&accountOptions.some(account=>String(account.id)===String(item.accountId)));
    selectedAccountId=String(accountOptions.length===1?accountOptions[0].id:(recent?.accountId||""));
    accountPrompt.replaceChildren();
    const accountHeading=document.createElement("div");accountHeading.className="chat-match-heading";
    accountHeading.textContent="หมวดหมู่: "+candidate.categoryName+" / "+candidate.subcategoryName;
    const accountInstruction=document.createElement("div");accountInstruction.className="chat-account-instruction";
    accountInstruction.textContent=linkedOptions.length?"เลือกบัญชีที่ผูกกับหมวดหมู่นี้":"หมวดหมู่นี้ยังไม่ได้ผูกบัญชี · เลือกบัญชีที่ต้องการใช้";
    const accountCards=document.createElement("div");accountCards.className="chat-account-cards";accountCards.setAttribute("role","group");accountCards.setAttribute("aria-label","เลือกบัญชีที่ใช้");
    const updateAccountCards=()=>accountCards.querySelectorAll(".chat-account-card").forEach(card=>{
     const selected=card.dataset.accountId===selectedAccountId;
     card.classList.toggle("is-selected",selected);card.setAttribute("aria-pressed",String(selected));
    });
    accountOptions.forEach(account=>{
     const card=document.createElement("button");card.type="button";card.className="chat-account-card";card.dataset.accountId=String(account.id);
     const name=document.createElement("strong");name.className="chat-account-card-name";name.textContent=account.name||account.accountName||"บัญชี";
     const scope=document.createElement("small");scope.className="chat-account-card-scope";scope.textContent=account.scope==="business"?"ร้านค้า":account.scope==="personal"?"ส่วนตัว":account.scope||"บัญชี";
     const mark=document.createElement("span");mark.className="chat-account-card-check";mark.textContent="✓";
     card.append(name,scope,mark);card.onclick=()=>{selectedAccountId=String(account.id);updateAccountCards();accountPrompt.querySelector(".chat-account-warning")?.remove();confirmCategoryAccount(account)};accountCards.append(card);
    });
    updateAccountCards();
    const accountEmpty=document.createElement("div");accountEmpty.className="chat-account-empty";accountEmpty.textContent="ยังไม่มีบัญชี กรุณาสร้างบัญชีก่อนทำรายการ";accountEmpty.hidden=accountOptions.length>0;
    accountPrompt.append(accountHeading,accountInstruction,accountCards,accountEmpty);accountPrompt.hidden=false;
    if(accountOptions.length)confirmCategoryAccount(accountOptions.find(account=>String(account.id)===selectedAccountId));
   };
   const renderOptions=()=>{
    list.replaceChildren();
    ranked.slice(optionOffset,optionOffset+3).forEach((candidate,index)=>{
     const option=document.createElement("button");option.type="button";option.className="chat-match-option"+(index===0?" is-top":"");
     const title=document.createElement("span");title.className="chat-match-option-title";title.textContent=candidate.categoryName+" / "+candidate.subcategoryName;
     const score=document.createElement("strong");score.className="chat-match-option-score";score.textContent=Math.round(candidate.score)+"%";
     const hint=document.createElement("small");hint.textContent=candidate.isLearned?"เคยเลือกหมวดนี้":"ตัวเลือก "+(optionOffset+index+1);
     option.append(title,score,hint);option.onclick=()=>renderAccountPrompt(candidate);list.append(option);
    });
   };
   const otherOptions=document.createElement("button");otherOptions.type="button";otherOptions.className="chat-match-more";otherOptions.textContent="ดูตัวเลือกอื่น";otherOptions.hidden=ranked.length<=3;
   renderOptions();
   if(top[0]&&Math.round(top[0].score)===100){
    heading.textContent="พบหมวดหมู่ตรงกัน 100% · เลือกให้อัตโนมัติ";
    renderAccountPrompt(top[0]);
   }
   box.append(heading,accountPrompt,list,otherOptions);
   if(detail)box.append(detail);
   if(actions)box.append(actions);
   applyLanguage(box);log.append(box);
   otherOptions.onclick=()=>{
    optionOffset=optionOffset+3>=ranked.length?0:optionOffset+3;
    renderOptions();
   };
  }
 }else if(/สรุป|รายรับ|รายจ่าย|เหลือ/.test(text))bubble("รายรับ "+money(total("income"))+" · รายจ่าย "+money(total("expense"))+" · คงเหลือ "+money(total("income")-total("expense")),"bot");
 else bubble("ลองพิมพ์คำสั่งพร้อมจำนวนเงิน เช่น “ออมเงิน 50”, “ซื้ออาหาร 120” หรือ “รับเงิน 500” ระบบจะแสดง 3 หมวดที่ตรงที่สุดให้เลือก","bot");
 log.scrollTop=log.scrollHeight;
}
function authMessage(message,isError=false){const el=$("#auth-message");if(el){el.textContent=message;applyLanguage(el);el.classList.toggle("error",isError)}}
function showAuthCheck(title="กำลังตรวจสอบสถานะบัญชี",detail="กำลังเชื่อมต่ออย่างปลอดภัย โปรดรอสักครู่"){
 const screen=$("#auth-check-screen");
 if(!screen)return;
 const heading=screen.querySelector("[data-auth-check-title]");
 const description=screen.querySelector("[data-auth-check-detail]");
 if(heading){heading.textContent=title;applyLanguage(heading)}
 if(description){description.textContent=detail;applyLanguage(description)}
 screen.hidden=false;
}
function hideAuthCheck(){const screen=$("#auth-check-screen");if(screen)screen.hidden=true;}
function openAuth(){hideAuthCheck();const panel=$("#auth-panel");if(panel)panel.hidden=false;authMessage("");}
function closeAuth(){const panel=$("#auth-panel");if(!currentUser||!rootDataReady)return;if(panel)panel.hidden=true}
function setAuthMode(){const form=$("#auth-form");if(form)form.dataset.mode="login";}
function emptyWorkspace(){
 return {accounts:[],appointments:[],calendarHolidays:[],assets:[],budgets:[],paymentPlans:[],moneyPlans:[],moneyPlanGoalNameExclusions:[],customTables:[],debts:[],debtPlans:[],emergencyFund:{months:6,savedAmount:0,monthlyContribution:0},financialGoals:[],priorities:[],transactions:[],categories:[],chatMatches:{},taxSettings:{},taxSettingsByAccount:{},taxClassifications:{},stockWatchlist:["MSFT","GOOGL","AMZN","NVDA","JPM","V","LLY"],stockQuotes:{},stockPositions:{},stockUsage:{date:localDate(),credits:0}};
}
function workspaceList(value){
 if(Array.isArray(value))return value;
 if(value&&typeof value==="object")return Object.entries(value).map(([key,item])=>{
  if(!item||typeof item!=="object"||Array.isArray(item))return item;
  return item.id===undefined?{...item,id:key}:item;
 });
 return [];
}
function normalizeCloudWorkspace(value){
 const remote=value&&typeof value==="object"?value:{};
 const normalized={...emptyWorkspace(),...remote};
 normalized.categories=workspaceList(remote.categories??remote.catalog);
 normalized.stockWatchlist=Array.isArray(remote.stockWatchlist)?remote.stockWatchlist:[];
 normalized.stockQuotes=remote.stockQuotes&&typeof remote.stockQuotes==="object"?remote.stockQuotes:{};
 normalized.stockPositions=remote.stockPositions&&typeof remote.stockPositions==="object"?remote.stockPositions:{};
 normalized.stockTrades=remote.stockTrades&&typeof remote.stockTrades==="object"?remote.stockTrades:{};
 normalized.stockUsage=remote.stockUsage&&typeof remote.stockUsage==="object"?remote.stockUsage:{date:localDate(),credits:0};
 normalized.chatMatches=remote.chatMatches&&typeof remote.chatMatches==="object"?remote.chatMatches:{};
 for(const key of ["accounts","appointments","assets","budgets","paymentPlans","moneyPlans","customTables","debts","debtPlans","financialGoals","priorities","transactions"])normalized[key]=workspaceList(remote[key]);
 normalized.calendarHolidays=Array.isArray(remote.calendarHolidays)?[...new Set(remote.calendarHolidays.map(String).filter(value=>/^\d{4}-\d{2}-\d{2}$/.test(value)))]:[];
 normalized.debtPlans=workspaceList(remote.debtPlans);normalized.emergencyFund=remote.emergencyFund&&typeof remote.emergencyFund==="object"?remote.emergencyFund:{months:6,savedAmount:0,monthlyContribution:0};
 normalized.transactions.forEach(item=>{if(item.currency==="USD"||item.stockTradeId){item.scope="stocks";return}const account=normalized.accounts.find(entry=>String(entry.id)===String(item.accountId));if(account)item.scope=account.scope==="stocks"?"stocks":account.scope==="business"?"business":"personal";});
 normalized.taxSettings=remote.taxSettings&&typeof remote.taxSettings==="object"?remote.taxSettings:{};
 normalized.taxSettingsByAccount=remote.taxSettingsByAccount&&typeof remote.taxSettingsByAccount==="object"?remote.taxSettingsByAccount:{};
 normalized.taxClassifications=remote.taxClassifications&&typeof remote.taxClassifications==="object"?remote.taxClassifications:{};
 delete normalized.catalog;
 return normalized;
}
function serializeRootData(value){
 const output={};
 for(const key of ["accounts","appointments","assets","budgets","paymentPlans","moneyPlans","customTables","debts","financialGoals","priorities","transactions"])output[key]=Array.isArray(value[key])?value[key]:[];
 output.calendarHolidays=Array.isArray(value.calendarHolidays)?[...new Set(value.calendarHolidays.map(String).filter(item=>/^\d{4}-\d{2}-\d{2}$/.test(item)))]:[];
 output.moneyPlanGoalNameExclusions=Array.isArray(value.moneyPlanGoalNameExclusions)?value.moneyPlanGoalNameExclusions:[];
 output.categories=Array.isArray(value.categories)?value.categories:[];
 output.debtPlans=Array.isArray(value.debtPlans)?value.debtPlans:[];
 output.emergencyFund=value.emergencyFund&&typeof value.emergencyFund==="object"?value.emergencyFund:{months:6,savedAmount:0,monthlyContribution:0};
 output.stockWatchlist=Array.isArray(value.stockWatchlist)?value.stockWatchlist:[];
 output.stockQuotes=value.stockQuotes&&typeof value.stockQuotes==="object"?value.stockQuotes:{};
 output.stockPositions=value.stockPositions&&typeof value.stockPositions==="object"?value.stockPositions:{};
 output.stockTrades=value.stockTrades&&typeof value.stockTrades==="object"?value.stockTrades:{};
 output.stockUsage=value.stockUsage&&typeof value.stockUsage==="object"?value.stockUsage:{date:localDate(),credits:0};
 output.chatMatches=value.chatMatches&&typeof value.chatMatches==="object"?value.chatMatches:{};
 for(const key of ["taxSettings","taxSettingsByAccount","taxClassifications","taxSelectedYear","taxSelectedAccount","financialSelectedYear"])if(value[key]!==undefined)output[key]=value[key];
 return output;
}
function updateFirebaseConnectionStatus(){
 const el=$("#status-connect");if(!el)return;
 let status="connecting",label="กำลังเชื่อมต่อ";
 if(!firebaseServices){status="disconnected";label="Firebase ไม่พร้อม";}
 else if(firebaseSocketConnected===false){status="disconnected";label="ไม่ได้เชื่อมต่อ";}
 else if(firebaseSocketConnected===true){
  if(!currentUser){status="connected";label="เชื่อมต่อแล้ว · ยังไม่ได้เข้าสู่ระบบ";}
  else if(!rootDataReady){status="connecting";label="เชื่อมต่อแล้ว · กำลังตรวจสอบข้อมูล";}
  else{status="connected";label="เชื่อมต่อแล้ว";}
 }
 el.dataset.status=status;el.textContent=label;applyLanguage(el);
}
async function refreshCloudWorkspace({startup=false,silent=false}={}){
 if(!currentUser||!firebaseServices?.db||(!cloudReady&&!startup)){if(!silent)toast("ยังไม่พร้อมเชื่อมต่อ Firebase");return false;}
 const refreshUser=currentUser,refreshDb=firebaseServices.db;
 try{
  await withWorkspaceTimeout(persistQueue.catch(()=>false),8000,"คิวบันทึกข้อมูลค้างเกิน 8 วินาที");
  if(!await waitForWorkspaceWrites())throw new Error("มีรายการบันทึกข้อมูลค้างอยู่เกิน 8 วินาที");
  if(!currentUser||currentUser.uid!==refreshUser.uid||firebaseServices?.db!==refreshDb)return false;
  const remote=await withWorkspaceTimeout(firebaseApi.readRootData(refreshDb),15000,"Firebase อ่านข้อมูลเกิน 15 วินาที");
  if(!currentUser||currentUser.uid!==refreshUser.uid||firebaseServices?.db!==refreshDb)return false;
  const incoming=remote&&typeof remote==="object"?normalizeCloudWorkspace(remote):emptyWorkspace();
  const previous=persistedDataSnapshot?JSON.parse(persistedDataSnapshot):null;
  db=incoming;
  const serialized=serializeRootData(db);
  const changed=Object.keys(serialized).filter(key=>!previous||JSON.stringify(serialized[key])!==JSON.stringify(previous[key]));
  persistedDataSnapshot=JSON.stringify(serialized);
  lastLocalWriteFingerprint=null;
  refreshDataWindows([...new Set([...changed,"moneyPlans"])]);
  updateFirebaseConnectionStatus();
  if(!silent)toast("รีเฟรชข้อมูลจาก Firebase แล้ว");
  return true;
 }catch(error){
  console.error("Firebase workspace refresh failed:",{code:error?.code,message:error?.message,error});
  if(startup)throw error;
  const detail=[error?.code,error?.message].filter(Boolean).join(": ");
  toast("รีเฟรชข้อมูลไม่สำเร็จ"+(detail?" · "+detail:""));
  return false;
 }
}
function watchCloudWorkspace(){
 if(stopWorkspace)stopWorkspace();
 stopWorkspace=firebaseApi.watchRootData(firebaseServices.db,value=>{
  const incoming=value&&typeof value==="object"?normalizeCloudWorkspace(value):emptyWorkspace();
  const fingerprint=JSON.stringify(serializeRootData(incoming));
   if(workspaceWrites>0)return;
  if(fingerprint===lastLocalWriteFingerprint){persistedDataSnapshot=fingerprint;lastLocalWriteFingerprint=null;return;}
  const previous=persistedDataSnapshot?JSON.parse(persistedDataSnapshot):null;
  db=incoming;
  const serialized=serializeRootData(db);
  const changed=Object.keys(serialized).filter(key=>!previous||JSON.stringify(serialized[key])!==JSON.stringify(previous[key]));
  persistedDataSnapshot=JSON.stringify(serialized);
  cloudReady=!!currentUser;rootDataReady=true;
  if(previous)refreshDataWindows(changed);else drawWindows();
  updateFirebaseConnectionStatus();
 },error=>{
  console.error("Firebase root listener failed:",error);
  rootDataReady=false;cloudReady=false;updateFirebaseConnectionStatus();
 });
}
async function handleFirebaseUser(user){
 if(user&&firebaseWorkspaceLoading&&currentUser?.uid===user.uid)return;
 if(stopWorkspace){stopWorkspace();stopWorkspace=null}
 currentUser=user||null;cloudReady=false;rootDataReady=false;
 const status=$("#cloud-status"),authButton=$("#auth-open");
 if(!user){
  await waitAuthCheckMinimum();
  if(currentUser)return;
  hideAuthCheck();db=emptyWorkspace();persistedDataSnapshot=null;lastLocalWriteFingerprint=null;pendingDataKeys.clear();$("#app").hidden=true;if(status){status.textContent="● ยังไม่ได้เข้าสู่ระบบ";applyLanguage(status)}if(authButton){authButton.innerHTML=`<svg class="auth-action-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 17l5-5-5-5M15 12H3m9-8h6a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-6"/></svg><span>เข้าสู่ระบบ</span>`;applyLanguage(authButton)}
  setAuthMode("login");openAuth();updateFirebaseConnectionStatus();return;
 }
 showAuthCheck("ยืนยันบัญชีแล้ว","กำลังโหลดข้อมูลพื้นที่ทำงานจาก Firebase…");
 $("#app").hidden=true;
 if(status)status.textContent="● "+user.email+" · กำลังโหลดข้อมูล";

 if(authButton){authButton.innerHTML=`<svg class="auth-action-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 17l5-5-5-5M15 12H3m9-8h6a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-6"/></svg><span>ออกจากระบบ</span>`;applyLanguage(authButton)}
 updateFirebaseConnectionStatus();
 firebaseWorkspaceLoading=true;
 try{
  const refreshed=await refreshCloudWorkspace({startup:true,silent:true});
  if(!currentUser||currentUser.uid!==user.uid)return;
  if(!refreshed)throw new Error("Automatic Firebase refresh failed");
  if(!currentUser||currentUser.uid!==user.uid)return;
  cloudReady=true;rootDataReady=true;
 $("#app").hidden=false;
 if(!windows.length){openWindow("dashboard");openWindow("transactions");}
 else{drawWindows();saveLayout();}
 watchCloudWorkspace();hideAuthCheck();updateFirebaseConnectionStatus();closeAuth();
  toast("โหลดข้อมูลจาก Firebase แล้ว");
 }catch(error){
  console.error("Firebase root read failed:",error);
  rootDataReady=false;cloudReady=false;updateFirebaseConnectionStatus();
  const detail=[error?.code,error?.message].filter(Boolean).join(": ");
  $("#app").hidden=true;
  showAuthCheck("โหลดข้อมูลไม่สำเร็จ",detail?"ไม่สามารถอ่านข้อมูลจาก Firebase ได้ ("+detail+") กรุณาตรวจสอบสิทธิ์ฐานข้อมูลและการเชื่อมต่อ":"ไม่สามารถอ่านข้อมูลจาก Firebase ได้ กรุณาตรวจสอบสิทธิ์ฐานข้อมูลและการเชื่อมต่อ");
  if(status)status.textContent="● "+user.email+" · โหลดข้อมูลไม่สำเร็จ";
 }finally{
  firebaseWorkspaceLoading=false;
 }
}
async function setupFirebase(){
 // Do not show Login until Firebase has finished restoring its persisted auth state.
 const status=$("#cloud-status");
 authCheckStartedAt=Date.now();
 if(status){status.textContent="● กำลังตรวจสอบสถานะการเข้าสู่ระบบ…";applyLanguage(status)}
 try{
  firebaseApi=await import("./firebase.js?v=20261211-005");
  firebaseServices=await firebaseApi.initFirebase();
  await firebaseServices.auth.authStateReady();
  updateFirebaseConnectionStatus();
  stopConnection=firebaseApi.watchConnection(firebaseServices.db,connected=>{
   firebaseSocketConnected=connected;
   if(!connected){rootDataReady=false;cloudReady=false;}
   else if(currentUser&&!rootDataReady&&!firebaseWorkspaceLoading){handleFirebaseUser(currentUser);}
   updateFirebaseConnectionStatus();
  },error=>{
   console.error("Firebase connection monitor failed:",error);
   firebaseSocketConnected=false;rootDataReady=false;cloudReady=false;updateFirebaseConnectionStatus();
  });
  // Auth state is now resolved: only a confirmed null user may see Login.
  firebaseApi.watchAuth(firebaseServices.auth,handleFirebaseUser);
  $("#auth-open").onclick=()=>{
   if(currentUser){if(confirm("ต้องการออกจากระบบหรือไม่?"))firebaseApi.signOutUser(firebaseServices.auth).catch(e=>toast(e.message))}
   else{setAuthMode("login");$("#auth-form").hidden=false;openAuth()}
  };
  $("#auth-form").onsubmit=async event=>{
   event.preventDefault();const form=event.currentTarget,email=form.elements.email.value.trim(),password=form.elements.password.value;
   try{
    $("#auth-submit").disabled=true;authMessage("กำลังเข้าสู่ระบบ…");
    await firebaseApi.signIn(firebaseServices.auth,email,password);
    form.reset();
   }catch(error){authMessage(firebaseAuthError(error),true)}
   finally{$("#auth-submit").disabled=false}
  };
 }catch(error){
  console.error("Firebase initialization failed:",error);
  if(status){status.textContent="● Firebase ไม่พร้อม";applyLanguage(status)}
  const connect=$("#status-connect");if(connect){connect.dataset.status="disconnected";connect.textContent="เกิดข้อผิดพลาด Firebase: "+(error?.message||"Initialization failed");applyLanguage(connect);}
  firebaseSocketConnected=false;rootDataReady=false;
  // Initialization failure is not proof that the user is signed out.
  showAuthCheck("ตรวจสอบสถานะไม่สำเร็จ","ยังไม่สามารถยืนยันสถานะบัญชีได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วรีเฟรชอีกครั้ง");
 }
}
function firebaseAuthError(error){
 const code=error?.code||"";
 const messages={"auth/email-already-in-use":"อีเมลนี้มีบัญชีอยู่แล้ว","auth/invalid-email":"รูปแบบอีเมลไม่ถูกต้อง","auth/weak-password":"รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร","auth/invalid-credential":"อีเมลหรือรหัสผ่านไม่ถูกต้อง","auth/operation-not-allowed":"กรุณาเปิดการเข้าสู่ระบบด้วยอีเมลและรหัสผ่านใน Firebase Authentication","auth/network-request-failed":"เชื่อมต่ออินเทอร์เน็ตไม่ได้"};
 return messages[code]||error?.message||"เกิดข้อผิดพลาด";
}

function saveLayout(){
 const layout={
  windows:windows.map(w=>({id:w.id,x:w.x,y:w.y,width:w.width,height:w.height,resizedWidth:w.resizedWidth||0,offsetX:w.offsetX||0,maximized:!!w.maximized})),
  columnWidths:columnWidths.map(value=>Number.isFinite(value)?value:null)
 };
 try{localStorage.setItem("flowmoney.layout",JSON.stringify(layout));}catch(error){console.error("Window layout cache failed:",error);}
}
function restoreLocalCache(){
 // Remove the previous financial-data cache; only window layout and theme remain local.
 localStorage.removeItem("flowmoney.workspace");
 try{
  const layout=JSON.parse(localStorage.getItem("flowmoney.layout")||"null");
  if(layout&&Array.isArray(layout.windows)){
   windows=layout.windows.filter(w=>w&&definitions[w.id]).map(w=>({id:w.id,x:Number(w.x)||0,y:Number(w.y)||0,width:Number(w.width)||definitions[w.id][2],height:Number(w.height)||definitions[w.id][3],resizedWidth:Number(w.resizedWidth)||0,offsetX:Number(w.offsetX)||0,z:++z,minimized:false,maximized:!!w.maximized,restore:null}));
   active=null;
   columnWidths=Array.isArray(layout.columnWidths)&&layout.columnWidths.length===2
    ?layout.columnWidths.map(value=>value!==null&&Number.isFinite(Number(value))?Number(value):null)
    :[null,null];
  }
 }catch(error){console.warn("Window layout cache could not be restored:",error);}
}
function applyTheme(theme){const selected=theme==="light"?"light":"dark";document.body.dataset.theme=selected;document.querySelectorAll('input[name="theme"]').forEach(input=>{input.checked=input.value===selected});localStorage.setItem("flowmoney.theme",selected)}

function helpTargetTitle(target){
 const selectors=[":scope > .section-title h2",":scope > .section-title h3",":scope > h2",":scope > h3",":scope > h4",":scope .financial-goal-card-head h4",":scope .budget-card-title b",":scope .debt-card-title b",":scope .asset-item-head b",":scope .allocation-item-head strong",":scope .stock-mini-card-head b",":scope .stock-symbol",":scope .account-name",":scope > .metric-title",":scope > small",":scope > span"];
 for(const selector of selectors){const node=target.querySelector(selector);const value=node?.textContent?.trim();if(value)return value.slice(0,90);}
 if(target.classList.contains("metric"))return target.querySelector("small")?.textContent?.trim()||"ข้อมูลสรุป";
 const heading=target.querySelector("h2,h3,h4");if(heading?.textContent?.trim())return heading.textContent.trim().slice(0,90);
 const fallback=target.querySelector("b,strong")?.textContent?.trim();
 return fallback?fallback.slice(0,90):"รายละเอียดส่วนนี้";
}
function helpTargetDescription(target,title){
 const cls=target.className||"",key=String(title||"").toLocaleLowerCase();
 const known=[
  ["สรุปรายวัน","สรุปรายรับและรายจ่ายของเดือนปัจจุบัน พร้อมวันที่มีรายการสูงสุดและค่าเฉลี่ยต่อวันที่มีรายการจริง โดยไม่รวมเงินเดือน การโอน และการถอน"],
  ["รายรับสะสมเดือนนี้","รวมรายรับที่เข้าเงื่อนไขของเดือนปัจจุบัน โดยไม่นับเงินเดือน รายการโอน และการถอน"],
  ["รายจ่ายสะสมเดือนนี้","รวมรายจ่ายที่เข้าเงื่อนไขของเดือนปัจจุบัน โดยไม่นับรายการโอน ถอน และรายการที่ไม่ใช่ค่าใช้จ่ายจริง"],
  ["ยอดสุทธิเดือนนี้","คำนวณจากรายรับสะสมเดือนนี้หักรายจ่ายสะสมเดือนนี้ ภายใต้เงื่อนไขของสรุปรายวัน"],
  ["รายรับเฉลี่ย","นำรายรับรวมมาหารด้วยจำนวนวันที่มีรายรับจริง วันหนึ่งนับเพียงครั้งเดียวแม้มีหลายรายการ"],
  ["รายจ่ายเฉลี่ย","นำรายจ่ายรวมมาหารด้วยจำนวนวันที่มีรายจ่ายจริง วันหนึ่งนับเพียงครั้งเดียวแม้มีหลายรายการ"],
  ["วันที่รายรับสูงสุด","แสดงวันที่มียอดรายรับรวมสูงที่สุดในเดือนปัจจุบัน จากรายการที่ผ่านเงื่อนไขสรุปรายวัน"],
  ["วันที่รายจ่ายสูงสุด","แสดงวันที่มียอดรายจ่ายรวมสูงที่สุดในเดือนปัจจุบัน จากรายการที่ผ่านเงื่อนไขสรุปรายวัน"],
  ["รายการล่าสุด","แสดงธุรกรรมล่าสุดที่บันทึกไว้ เพื่อให้ตรวจสอบความเคลื่อนไหวได้รวดเร็ว"],
  ["บัญชีของฉัน","แสดงบัญชีและยอดคงเหลือที่คำนวณจากธุรกรรมที่ผูกกับแต่ละบัญชี บัญชีบัตรเครดิตแยกการคำนวณจากเงินสด"],
  ["รายการหนี้","แสดงยอดหนี้ตั้งต้น ยอดที่ชำระแล้ว ยอดคงเหลือ และความคืบหน้าการชำระ"],
  ["เป้าหมายของฉัน","ติดตามยอดเงินสะสมเทียบกับยอดเป้าหมาย พร้อมเปอร์เซ็นต์ความคืบหน้าและวันที่ต้องการ"],
  ["สินทรัพย์ที่บันทึก","แสดงมูลค่าปัจจุบันเทียบกับราคาที่ซื้อ และส่วนต่างกำไรหรือขาดทุนของสินทรัพย์แต่ละรายการ"],
  ["กระเป๋าเงิน","เลือกจำนวนเงินจากชิปหรือพิมพ์ยอด แล้วนำไปกำหนดให้เป้าหมายด้านล่าง"],
  ["ช่องเป้าหมาย","แต่ละช่องแสดงยอดเป้าหมาย จำนวนเงินที่จัดสรร และสถานะการดำเนินการ สามารถลากเงินจากกระเป๋ามาวางได้"],
  ["รายการลงทุนในหุ้น","แสดงหุ้นที่ถือครอง จำนวนหุ้น มูลค่าตลาด ต้นทุน และกำไรหรือขาดทุนตามข้อมูลราคาที่มี"],
  ["พอร์ตลงทุน","สรุปหลักทรัพย์ที่ถือครองและมูลค่าตามราคาล่าสุดที่ระบบได้รับ"],
  ["รายการนัดหมาย","แสดงนัดหมายตามวันที่เลือก สามารถเปลี่ยนวันและจัดการรายการได้"],
  ["คำนวณภาษี","สรุปรายได้ที่จัดประเภทแล้ว ค่าลดหย่อน ภาษีประมาณการ และภาษีหัก ณ ที่จ่ายของปีและบัญชีที่เลือก"]
 ];
 const match=known.find(([phrase])=>key.includes(phrase.toLocaleLowerCase()));
 if(match)return match[1];
 if(cls.includes("account-mini-card"))return "บัตรข้อมูลบัญชี แสดงยอดเงินหรือวงเงินบัตรเครดิต พร้อมข้อมูลเจ้าของและประเภทบัญชี ยอดคงเหลืออ้างอิงจากธุรกรรมที่ผูกกับบัญชีนั้น";
 if(cls.includes("budget-card"))return "แสดงวงเงินงบประมาณ ยอดใช้ไป เปอร์เซ็นต์การใช้ และยอดคงเหลือของงบตามช่วงเวลาที่กำหนด";
 if(cls.includes("debt-card"))return "แสดงรายละเอียดหนี้ ยอดตั้งต้น ยอดชำระแล้ว ยอดคงเหลือ ค่างวด และความคืบหน้าการชำระ";
 if(cls.includes("financial-goal-card"))return "ติดตามยอดสะสมเทียบกับยอดเป้าหมาย แสดงเปอร์เซ็นต์ความสำเร็จและวันที่ต้องการ พร้อมช่องอัปเดตยอด";
 if(cls.includes("asset-item-card"))return "แสดงมูลค่าปัจจุบัน ราคาที่ซื้อ และส่วนต่างของสินทรัพย์ พร้อมให้แก้ไขมูลค่าปัจจุบัน";
 if(cls.includes("allocation-item"))return "แสดงยอดเป้าหมายและยอดที่จัดสรร สามารถรับเงินจากกระเป๋าด้วยการลากวาง และทำเครื่องหมายสถานะได้";
 if(cls.includes("stock-mini-card"))return "แสดงข้อมูลราคาหุ้นและสถานะการถือครองของสัญลักษณ์นี้ ราคาขึ้นอยู่กับข้อมูลที่ระบบได้รับจากแหล่งราคา";
 if(cls.includes("metric"))return "ตัวเลขสรุปของหัวข้อนี้คำนวณจากข้อมูลที่บันทึกและตัวกรองที่ใช้อยู่ โปรดดูช่วงเวลาและเงื่อนไขประกอบก่อนนำไปเปรียบเทียบ";
 const subtitle=target.querySelector(":scope > .section-title small,:scope > .section-title .subline,:scope > .subline,:scope > p,:scope > header small,:scope > .section-head small")?.textContent?.trim();
 if(subtitle)return "ส่วนนี้ใช้สำหรับ "+title+" โดยมีรายละเอียดประกอบว่า "+subtitle;
 return "ส่วนนี้รวบรวมข้อมูลและเครื่องมือเกี่ยวกับ "+title+" ใช้หัวข้อและรายละเอียดที่แสดงในการอ่านค่า ตรวจสอบสถานะ หรือดำเนินการกับรายการในส่วนนี้";
}
function enhanceHelpHints(root){
 if(!root)return;
 const selector=".window-body section:not(.window),.window-body .section-title,.window-body .allocation-section-head,.window-body .metric,.window-body [class*='-card'],.window-body [class*='-panel'],.window-body .allocation-item,.window-body .allocation-wallet,.window-body .allocation-play-area,.window-body .stock-queue-batch";
 root.querySelectorAll(selector).forEach(target=>{
  if(target.dataset.fmHelpReady==="true"||target.classList.contains("fm-help-popover"))return;
  if((target.classList.contains("section-title")||target.classList.contains("allocation-section-head"))&&target.closest(".window-body section"))return;
  const title=helpTargetTitle(target);
  if(!title)return;
  target.dataset.fmHelpReady="true";
  target.classList.add("fm-help-target");
  const trigger=document.createElement("button");
  trigger.type="button";trigger.className="fm-help-trigger";trigger.textContent="?";
  trigger.setAttribute("aria-label","คำอธิบาย: "+title);
  trigger.setAttribute("aria-expanded","false");
  trigger.dataset.fmHelpTitle=title;
  trigger.dataset.fmHelpText=helpTargetDescription(target,title);
  const reservedRow=target.matches(".section-title,.allocation-section-head")?target:
   target.querySelector(":scope > .section-title,:scope > .allocation-section-head,:scope > header,:scope > [class*='-head'],:scope > h2,:scope > h3,:scope > h4")||target.firstElementChild;
  reservedRow?.classList.add("fm-help-reserved");
  target.append(trigger);
 });
}
function initHelpHints(){
 const app=$("#app"),windowsRoot=$("#windows");
 if(!app||!windowsRoot||app.dataset.fmHelpInit==="true")return;
 app.dataset.fmHelpInit="true";
 const popover=document.createElement("aside");
 popover.id="fm-help-popover";popover.className="fm-help-popover";popover.hidden=true;
 popover.setAttribute("role","dialog");popover.setAttribute("aria-live","polite");
 popover.innerHTML='<div class="fm-help-popover-head"><strong></strong><button type="button" aria-label="ปิดคำอธิบาย">×</button></div><p></p>';
 document.body.append(popover);
 const close=()=>{
  popover.hidden=true;
  app.querySelectorAll(".fm-help-trigger[aria-expanded='true']").forEach(button=>button.setAttribute("aria-expanded","false"));
 };
 const open=(button)=>{
  const title=button.dataset.fmHelpTitle||"คำอธิบาย",description=button.dataset.fmHelpText||"";
  popover.querySelector("strong").textContent=title;
  popover.querySelector("p").textContent=description;
  popover.hidden=false;
  app.querySelectorAll(".fm-help-trigger[aria-expanded='true']").forEach(item=>item.setAttribute("aria-expanded","false"));
  button.setAttribute("aria-expanded","true");
  const rect=button.getBoundingClientRect(),width=Math.min(310,window.innerWidth-24);
  const left=Math.max(12,Math.min(window.innerWidth-width-12,rect.right-width));
  const estimatedHeight=popover.offsetHeight||130;
  const top=rect.bottom+8+estimatedHeight<window.innerHeight?rect.bottom+8:Math.max(12,rect.top-estimatedHeight-8);
  popover.style.left=left+"px";popover.style.top=top+"px";popover.style.width=width+"px";
 };
 app.addEventListener("click",event=>{
  const trigger=event.target.closest(".fm-help-trigger");
  if(trigger){event.preventDefault();event.stopPropagation();if(!popover.hidden&&trigger.getAttribute("aria-expanded")==="true")close();else open(trigger);return;}
  if(event.target.closest("#fm-help-popover button")){close();return;}
  if(!event.target.closest("#fm-help-popover"))close();
 });
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!popover.hidden)close();});
 window.addEventListener("resize",close,{passive:true});
 window.addEventListener("scroll",close,true);
 enhanceHelpHints(windowsRoot);
 const observer=new MutationObserver(records=>{
  if(records.some(record=>record.addedNodes.length||record.removedNodes.length))enhanceHelpHints(windowsRoot);
 });
 observer.observe(windowsRoot,{childList:true,subtree:true});
}

function start(){
 db=emptyWorkspace();
 const languageGroup=$("#language-toggle");
 languageGroup?.querySelectorAll('input[name="language"]').forEach(input=>input.onchange=()=>{if(!input.checked)return;uiLanguage=input.value;localStorage.setItem("flowmoney.language",uiLanguage);drawWindows();applyLanguage(document);updateClockLanguage();});
 restoreLocalCache();
 uiLanguage=localStorage.getItem("flowmoney.language")==="en"?"en":"th";
  applyTheme(localStorage.getItem("flowmoney.theme")||"dark");
 languageGroup?.querySelectorAll('input[name="language"]').forEach(input=>{input.checked=input.value===uiLanguage});
 applyLanguage(document);
 observeLanguageContent();
 initHelpHints();
 // Initialize page controls without rendering or revealing workspace elements before auth is verified.
 document.querySelectorAll('input[name="theme"]').forEach(input=>input.addEventListener("change",()=>{if(input.checked)applyTheme(input.value)}));
 $("#boot").remove();
 $("#app").hidden=true;
 showAuthCheck();
  updateClockLanguage();
 const dock=$("#app .dock"),topMenu=$("#app .mobile-top-menu"),topActions=$("#app .top-actions"),dockToggle=$("#app .dock-menu-toggle"),authButton=$("#auth-open"),topbar=$("#app .topbar");
 dock?.querySelectorAll(".dock-item[data-open]").forEach(item=>{const id=item.dataset.open,definition=definitions[id],icon=item.querySelector("span");if(definition&&icon){icon.innerHTML=semanticIcon(definition[0]);icon.setAttribute("aria-hidden","true");}});
 if(dock&&authButton&&!dock.contains(authButton))dock.append(authButton);
 topMenu?.addEventListener("click",e=>{
  e.preventDefault();
  e.stopPropagation();
  const opened=topbar.classList.toggle("top-actions-open");
  topMenu.setAttribute("aria-expanded",String(opened));
 });
 $("#app").addEventListener("click",e=>{
  if(e.target.closest(".dock-menu-toggle")){const opened=dock.classList.toggle("is-open");dockToggle.setAttribute("aria-expanded",String(opened));return;}
  const groupToggle=e.target.closest("[data-dock-group]");
  if(groupToggle){
   const group=groupToggle.closest(".dock-group"),opening=!group.classList.contains("is-open");
   dock?.querySelectorAll(".dock-group").forEach(item=>{item.classList.remove("is-open");item.querySelector("[data-dock-group]")?.setAttribute("aria-expanded","false");});
   if(opening){group.classList.add("is-open");groupToggle.setAttribute("aria-expanded","true");}
   return;
  }
  if(e.target.closest(".mobile-top-menu"))return;
  if(e.target.matches('input[type="radio"]')){
   topbar?.classList.remove("top-actions-open");
   topMenu?.setAttribute("aria-expanded","false");
  }
  if(e.target.closest(".dock-item")){
   dock?.querySelectorAll(".dock-group").forEach(group=>{group.classList.remove("is-open");group.querySelector("[data-dock-group]")?.setAttribute("aria-expanded","false");});
   dock?.classList.remove("is-open");
   dockToggle?.setAttribute("aria-expanded","false");
   topbar?.classList.remove("top-actions-open");
   topMenu?.setAttribute("aria-expanded","false");
  }else{
   if(!e.target.closest(".dock")){dock?.classList.remove("is-open");dockToggle?.setAttribute("aria-expanded","false");dock?.querySelectorAll(".dock-group").forEach(group=>{group.classList.remove("is-open");group.querySelector("[data-dock-group]")?.setAttribute("aria-expanded","false");});}
   if(!e.target.closest(".topbar")){topbar?.classList.remove("top-actions-open");topMenu?.setAttribute("aria-expanded","false");}
  }
  if(e.target.closest("[data-demo-import]")){importTwoMonthDemoData();return;}
  if(e.target.closest("[data-demo-remove]")){removeTwoMonthDemoData();return;}
  const b=e.target.closest("[data-open]");
  if(b){
   if(b.dataset.open==="assistant"){
    const panel=$("#ai-chat-panel");panel.hidden=!panel.hidden;
    if(!panel.hidden)panel.querySelector("input[name=message]").focus();
   }else openWindow(b.dataset.open);
  }
  if(e.target.closest("[data-chat-close]"))$("#ai-chat-panel").hidden=true;
 });
 $("#ai-chat-panel").hidden=true;
 const chatPanel=$("#ai-chat-panel"),chatLog=chatPanel.querySelector("[data-chat-log]");
 const syncChatKeyboard=()=>{
  const viewport=window.visualViewport;
  const focused=chatPanel.contains(document.activeElement)&&document.activeElement.matches("input,textarea");
  const keyboardHeight=viewport?Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop):0;
  const keyboardOpen=focused&&keyboardHeight>100;
  chatPanel.classList.toggle("keyboard-open",keyboardOpen);
  if(keyboardOpen){
   chatPanel.style.setProperty("--chat-keyboard-height",keyboardHeight+"px");
   chatPanel.style.setProperty("--chat-viewport-top",Math.max(0,viewport.offsetTop)+"px");
   chatPanel.style.setProperty("--chat-viewport-height",viewport.height+"px");
  }else{
   chatPanel.style.removeProperty("--chat-keyboard-height");
   chatPanel.style.removeProperty("--chat-viewport-top");
   chatPanel.style.removeProperty("--chat-viewport-height");
  }
 };
 window.visualViewport?.addEventListener("resize",syncChatKeyboard);
 window.visualViewport?.addEventListener("scroll",syncChatKeyboard);
 chatPanel.addEventListener("focusin",syncChatKeyboard);
 chatPanel.addEventListener("focusout",()=>requestAnimationFrame(syncChatKeyboard));
 window.addEventListener("resize",syncChatKeyboard);

 if(chatLog&&!chatLog.dataset.autoScroll){chatLog.dataset.autoScroll="true";let scrollFrame=0;const scrollToBottom=()=>{cancelAnimationFrame(scrollFrame);scrollFrame=requestAnimationFrame(()=>{chatLog.scrollTop=chatLog.scrollHeight;requestAnimationFrame(()=>{chatLog.scrollTop=chatLog.scrollHeight;const last=chatLog.lastElementChild;if(last)last.scrollIntoView({block:"end",behavior:"auto"})})})};const observer=new MutationObserver(records=>{if(records.some(record=>record.addedNodes.length||record.type==="characterData"))scrollToBottom()});observer.observe(chatLog,{childList:true,subtree:true,characterData:true});const panelObserver=new MutationObserver(()=>{if(!chatPanel.hidden)scrollToBottom()});panelObserver.observe(chatPanel,{attributes:true,attributeFilter:["hidden"]});chatLog.addEventListener("load",scrollToBottom,true);scrollToBottom();}
 $("#ai-chat-panel").querySelector("[data-chat-form]").onsubmit=e=>{e.preventDefault();chatSend(e.currentTarget)};
 $("#ai-chat-panel").querySelector("[data-receipt-pick]").onclick=()=>$("#receipt-file").click();
 $("#receipt-file").onchange=e=>{const file=e.target.files?.[0];if(file)processReceipt(file)};
 // Authenticate first; workspace windows are created only after the Firebase read succeeds.
 setupFirebase();
}

function initAuthDotField(){
 const canvas=$("#auth-dot-canvas");
 const panel=$("#auth-panel");
 if(!canvas||!panel)return;
 const ctx=canvas.getContext("2d");
 if(!ctx)return;
 const spacing=18;
 const base=[21,26,36],purple=[64,45,82],cyan=[32,65,78],green=[28,62,54];
 const mouse={x:-1000,y:-1000};
 const smoothMouse={x:-1000,y:-1000,radius:280};
 const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 let width=0,height=0,cols=0,rows=0,dots=[],time=0,raf=0,visible=true;
 const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
 const resize=()=>{
  const rect=panel.getBoundingClientRect();
  width=rect.width;height=rect.height;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  cols=Math.ceil(width/spacing)+2;rows=Math.ceil(height/spacing)+2;
  dots=Array.from({length:cols},()=>Array.from({length:rows},()=>({
   offsetX:0,offsetY:0,currentSize:1.2,opacity:1
  })));
 };
 const draw=()=>{
  if(!visible||panel.hidden)return;
  ctx.fillStyle="#000000";ctx.fillRect(0,0,width,height);
  if(!reduceMotion)time+=.015;
  smoothMouse.x=mouse.x;smoothMouse.y=mouse.y;
  for(let i=0;i<cols;i++){
   for(let j=0;j<rows;j++){
    const baseX=i*spacing,baseY=j*spacing,dot=dots[i][j];
    const dx=baseX-smoothMouse.x,dy=baseY-smoothMouse.y;
    const dist=Math.hypot(dx,dy);
    let targetX=0,targetY=0,targetSize=1.2,targetOpacity=1,activeColor=base;
    if(dist<smoothMouse.radius){
     const norm=dist/smoothMouse.radius;
     const factor=Math.pow(1-norm,1.8);
     const angle=Math.atan2(dy,dx);
     const pushX=Math.cos(angle)*factor*35,pushY=Math.sin(angle)*factor*35;
     const jitterX=reduceMotion?0:Math.sin(time*1.8+i*.4+j*.6)*2.4*factor;
     const jitterY=reduceMotion?0:Math.cos(time*1.5+i*.6+j*.4)*2.4*factor;
     targetX=pushX+jitterX;targetY=pushY+jitterY;
     targetSize=.75+(.45)*Math.pow(norm,1.2);
     targetOpacity=.6+.4*Math.pow(norm,1.5);
     if(norm<.25)activeColor=mix(purple,cyan,norm/.25);
     else if(norm<.5)activeColor=mix(cyan,green,(norm-.25)/.25);
     else activeColor=mix(green,base,Math.pow((norm-.5)/.5,1.2));
    }
    const ease=dist < smoothMouse.radius ? 0.08 : 0.01;
    dot.offsetX+=(targetX-dot.offsetX)*ease;
    dot.offsetY+=(targetY-dot.offsetY)*ease;
    dot.currentSize+=(targetSize-dot.currentSize)*ease;
    dot.opacity+=(targetOpacity-dot.opacity)*ease;
    ctx.beginPath();
    ctx.arc(baseX+dot.offsetX,baseY+dot.offsetY,Math.max(.4,dot.currentSize),0,Math.PI*2);
    ctx.fillStyle="rgba("+activeColor.join(",")+", "+dot.opacity+")";
    ctx.fill();
   }
  }
  if(!reduceMotion)raf=requestAnimationFrame(draw);
 };
 panel.addEventListener("pointermove",e=>{
  const r=panel.getBoundingClientRect();
  mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;
  if(reduceMotion){cancelAnimationFrame(raf);draw()}
 });
 panel.addEventListener("pointerleave",()=>{mouse.x=-1000;mouse.y=-1000;if(reduceMotion)draw()});
 window.addEventListener("resize",()=>{resize();if(reduceMotion)draw()});
 new MutationObserver(()=>{
  visible=!panel.hidden;
  if(visible){resize();cancelAnimationFrame(raf);draw()}
  else cancelAnimationFrame(raf);
 }).observe(panel,{attributes:true,attributeFilter:["hidden"]});
 resize();draw();
}

initAuthDotField();
try{start()}catch(error){
 console.error("FlowMoney startup failed:",error);
 const boot=$("#boot"),app=$("#app");
 if(boot){boot.textContent="เปิดพื้นที่ทำงานไม่สำเร็จ: "+(error?.message||"เกิดข้อผิดพลาด")+" · เปิดคอนโซลสำหรับนักพัฒนาเพื่อดูรายละเอียด";applyLanguage(boot)}
 if(app)app.hidden=true;
}
window.addEventListener("beforeunload",saveLayout);