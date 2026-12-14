# My Agent Skills Course

รวม Agent Skills ที่สร้างระหว่างเรียน ใช้กับโปรเจกต์ Next.js (Prisma + MariaDB)

| Skill | ใช้เมื่อ |
|---|---|
| [deploy-docker-production](skills/deploy-docker-production/SKILL.md) | build, run, อัปเดต หรือ rollback Docker container ของ production |
| [git-commit-guide](skills/git-commit-guide/SKILL.md) | commit code หรือเขียน commit message |
| [project-onboarding](skills/project-onboarding/SKILL.md) | ตั้งค่า รัน หรือทำความเข้าใจโปรเจกต์ครั้งแรก |

## วิธีใช้

คัดลอกโฟลเดอร์ของ skill ที่ต้องการไปไว้ในโปรเจกต์:

- Claude Code: `.claude/skills/<skill-name>/`
- Agent อื่นที่รองรับ `.agents`: `.agents/skills/<skill-name>/`

เนื้อหาบางส่วนอ้างอิงโครงสร้างของโปรเจกต์ตัวอย่าง เช่น scope ของ commit และ path ของไฟล์ ควรปรับให้ตรงกับโปรเจกต์ก่อนใช้
