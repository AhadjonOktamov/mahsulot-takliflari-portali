 # P23 — Mahsulot takliflari va yangilanishlar portali

- **Talaba:** O‘ktamov Ahadjon
- **Guruh:** SWE25-102A
- **Loyiha kodi:** P23
- **Jonli sayt (Prototip):** https://ahadjonoktamov.github.io/mahsulot-takliflari-portali/

## Buyurtmachi vaziyati
Ilova jamoasi bir xil g‘oyani turli kanallardan qayta-qayta oladi. Foydalanuvchi taklifi ko‘rib chiqildimi va so‘ralgan funksiya qachon chiqishini bilmaydi.

## Birinchi reliz
Bitta mahsulot uchun takliflar doskasi va yangilanishlar sahifasi yaratiladi. Foydalanuvchi taklif yozadi, o‘xshash g‘oyani qidiradi yoki mavjudiga ovoz beradi. Jamoa takrorlarni birlashtiradi va holatni yangilaydi. Ochiq sahifada rejalashtirilgan, ishlab chiqilayotgan va chiqarilgan funksiyalar ko‘rinadi.

## Namoyish ssenariysi
Jamoa qorong‘i rejim haqidagi ikkita taklifni birlashtiradi. Ikkalasiga ovoz bergan foydalanuvchining ovozi bir marta sanaladi. Funksiya chiqarilgach, taklif tegishli relizga bog‘lanadi.

## Asosiy biznes qoidalari
- **B01 (Yagona ovoz):** Har bir foydalanuvchi bitta taklifga faqat 1 marta ovoz bera oladi.
- **B02 (Aqlli birlashtirish / Deduplikatsiya):** Takroriy takliflar birlashtirilganda ikkalasiga ham ovoz bergan foydalanuvchining ovozi faqat 1 marta sanaladi; taklifni o‘ziga birlashtirish rad etiladi.
- **B03 (Relizga bog‘lash):** «Chiqarilgan» holatiga o‘tgan taklif albatta reliz versiyasiga (masalan, `v1.2.0`) bog‘lanishi shart.

## Ishga tushirish va Avtomatik testlar
1. **Veb-ilovaning ishlashi:** `frontend/index.html` faylini brauzerda oching yoki yuqoridagi GitHub Pages havolasiga kiring.
2. **Avtomatik testlarni ishga tushirish:**
   ```bash
   python tests/test_merge.py
