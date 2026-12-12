This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## เริ่มต้นใช้งาน

ต้องมี Node.js 22+, npm และ MySQL หรือ MariaDB ที่รันอยู่

1. ติดตั้ง dependencies และสร้างไฟล์ `.env`

   ```bash
   npm install
   cp .env.example .env
   ```

2. แก้ค่าใน `.env`

   | ตัวแปร | ความหมาย |
   | --- | --- |
   | `DATABASE_URL` | การเชื่อมต่อฐานข้อมูล (ค่าตัวอย่างใช้ฐานข้อมูลชื่อ `ecommerce`) |
   | `BETTER_AUTH_SECRET` | คีย์ลับของ Better Auth ให้สุ่มใหม่ ห้ามใช้ค่าตัวอย่าง |
   | `BETTER_AUTH_URL` | Base URL ของแอป เช่น `http://localhost:3000` |

3. สร้าง Prisma client และตารางในฐานข้อมูล

   ```bash
   npx prisma generate
   npx prisma db push
   ```

   > `prisma db push` จะปรับโครงสร้างฐานข้อมูลที่ `DATABASE_URL` ชี้อยู่ ตรวจให้แน่ใจก่อนว่าเป็นฐานข้อมูลสำหรับพัฒนา

4. รัน dev server แล้วเปิด [http://localhost:3000](http://localhost:3000)

   ```bash
   npm run dev
   ```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
