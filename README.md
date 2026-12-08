# FlowMoney

ระบบจัดการการเงินส่วนตัวและร้านค้าออนไลน์ พัฒนาด้วย HTML, CSS และ Vanilla JavaScript

## Pages
- Dashboard — ภาพรวมรายรับ รายจ่าย และกำไรธุรกิจ
- Transactions — เพิ่ม แก้ไข ลบ ค้นหา และกรองธุรกรรม
- Accounts — จัดการบัญชีส่วนตัวและธุรกิจ
- Categories — จัดการหมวดหมู่
- Priority — จัดลำดับ P1–P4 และปรับงบ
- Budgets — ติดตามงบประมาณ
- Debts — ติดตามยอดหนี้และค่างวด
- Assets — จัดการสินทรัพย์
- Savings & Goals — ติดตามเป้าหมาย
- Business Finance — สรุปยอดขาย ต้นทุน และกำไร
- Custom Tables — สร้างตาราง เพิ่มคอลัมน์และแถว
- AI Assistant — ทดลองคำสั่งภาษาไทยพร้อมยืนยันก่อนเพิ่มธุรกรรม

## Run locally
```bash
git clone https://github.com/HiHiHMan/FlowMoney.git
cd FlowMoney
git switch main
python -m http.server 8000
```
Open http://localhost:8000

## Demo data
- Seed data: `assets/data/demo-data.json`
- Local persistence: browser localStorage
- Clear site data to restore original demo records.
- No Firebase cloud writes, real AI provider, OCR engine, or authentication is connected in this demo.
- Slip images are not uploaded or stored.

Open each page through the sidebar. Use a local server; opening HTML files directly with file:// will prevent JSON fetch from loading.
