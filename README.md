# Surgical Database — TEST copy (staging)

**ฉบับทดลองเท่านั้น — ห้ามใส่ข้อมูลผู้ป่วยจริง** · ใช้ Google account สำหรับทดสอบ (แยกจากของจริง)

- Live: https://chin1152537.github.io/surgdb-staging/
- แยกจากแอปจริงทั้งหมด: ฐานข้อมูลในเครื่อง (`surgical-db-staging`), key ใน browser (`surgdb-staging:`), cache ของ app และไฟล์ sync บน Drive (`surgdbtest-…`)
- ทุกครั้งที่ push: build → test บน Chrome และ WebKit (engine เดียวกับ Safari) → deploy เฉพาะเมื่อผ่านทั้งหมด
