# Database Setup

สร้างฐานข้อมูลใหม่ หรือใช้ฐานข้อมูลเดิมในไฟล์ .env.development ถ้ามีอยู่แล้ว และเพิ่มข้อมูลตัวอย่างไปที่ตาราง

## Setup Step

```bash
npm install
cp .env.example .env.development
npx prisma db push
npx prisma generate
```

ถ้าผ่านแล้วให้รันคำสั่ง sql นี้ เพื่อเพิ่มข้อมูลเริ่มต้น `assets/insert_data_example.sql`
